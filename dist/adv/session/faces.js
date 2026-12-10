// 会话预览的宿主服务消费面 —— **本地结构化声明**，不引官方包类型。
//
// 为什么本地声明：本包被各插件按子路径 npm 引用，引官方 `@deepseek-ai/dsh-*` 类型会把
// 本包和宿主版本焊死（兄弟项目同款惯例：src/client/primitives.d.ts）。这里只复述
// 我们用到的字段，宿主升级改契约时改这一处。
//
// 事实来源（源码核实，见 docs/dependencies/dsh-host.md）：
//  · sessions.binding(id) = scopes.get(id)?.binding —— 只查已物化 scope、从不创建
//    （api-session-controller 0.1.7-rc.2 lib/client.js:3406）⇒ 归档 / 久未打开的会话
//    返回 undefined；正解 = 先 retain(id, { source }) 物化 scope（3409/3472），
//    内部触发 manager.get(id).open() 拉历史尾页；引用用完必须 release()。
//  · uiConversation.binding(binding) 校验 binding 归属，非活跃会话抛 inactive session
//    （ui-conversation lib/client.js:3083）⇒ 必须先 retain 再 binding。
//  · .target('chat') 快照同时带 order + nodes（keyed 流，官方 ChatView 真正渲染的那条）
//    与 legacy.nodes（兼容投影，老 kind 名，仅作 order 为空时的兜底）。
/** 构造 ready 能力；face 是运行时已验证的快照订阅面，degradation 可选（首拍后的漂移）。 */
export function capabilityReady(face, degradation) {
    if (degradation === undefined)
        return { status: 'ready', face };
    return {
        status: 'ready',
        face,
        isDegraded: degradation.isDegraded,
        onDegradedChange: degradation.onDegradedChange,
    };
}
/** 构造 absent 能力：能力未接线，reason 说清缺什么。 */
export function capabilityAbsent(reason) {
    return { status: 'absent', reason };
}
/**
 * 构造 invalid 能力：宿主给了对象但形状不符（契约漂移）。
 * observed 只放**实测**键名/类型，不放猜测值。
 */
export function capabilityInvalid(reason, observed) {
    return { status: 'invalid', reason, observed };
}
/** 创建一份运行时降级状态：同一 reason 只上报一次，重复订阅不会重复通知。 */
export function createRuntimeDegradation(onIssue) {
    const listeners = new Set();
    let degraded = false;
    let lastReason = '';
    return {
        isDegraded: () => degraded,
        onDegradedChange(listener) {
            listeners.add(listener);
            return () => { listeners.delete(listener); };
        },
        mark(reason, observed) {
            if (degraded && reason === lastReason)
                return;
            degraded = true;
            lastReason = reason;
            onIssue?.(reason, observed);
            queueMicrotask(() => { for (const listener of [...listeners])
                listener(); });
        },
    };
}
/** 能力 ready 之后是否又发生了运行时契约漂移。 */
export function capabilityDegraded(cap) {
    return cap.status === 'ready' && cap.isDegraded?.() === true;
}
/**
 * 订阅能力变化：把宿主 observable 与运行时降级接到同一个 onChange。
 * 非 ready 能力没有可订阅面，返回 noop。
 */
export function capabilitySubscribe(cap, onChange) {
    if (cap.status !== 'ready')
        return () => { };
    const offFace = cap.face.subscribe(onChange);
    const offDegraded = cap.onDegradedChange?.(onChange) ?? (() => { });
    return () => { offDegraded(); offFace(); };
}
/** 从 Capability 取快照面；非 ready 返回 undefined（UI 据此降级，不伪造卡）。 */
export function capabilityFace(cap) {
    return cap.status === 'ready' ? cap.face : undefined;
}
//# sourceMappingURL=faces.js.map