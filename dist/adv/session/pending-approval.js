import { capabilityAbsent, capabilityInvalid, capabilityReady, createRuntimeDegradation, } from './faces.js';
/** 只读观测到的形状，供 invalid 的诊断字段用（不猜、只报实测键名与类型）。 */
function shapeOf(value) {
    if (typeof value !== 'object' || value === null)
        return { type: value === null ? 'null' : typeof value };
    const record = value;
    return { type: Array.isArray(value) ? 'array' : typeof value, keys: Object.keys(record).slice(0, 12), hasGet: typeof record.get === 'function' };
}
export function openPendingApproval(uiSession, sessionId, options = {}) {
    let status;
    try {
        status = uiSession?.sessionStatus;
    }
    catch (err) {
        // 0.3.0 的 sessionStatus 是 Cordis 子服务：调用方 inject 没声明全名时 getter 抛，
        // 这里收成 invalid（带实测错误），不让异常冒到 openSessionView / 槽位渲染。
        return capabilityInvalid('uiSession.sessionStatus getter threw (missing uiSession.sessionStatus in inject)', { error: errorText(err) });
    }
    if (status === undefined || typeof status.getSnapshot !== 'function' || typeof status.subscribe !== 'function') {
        return capabilityAbsent('uiSession.sessionStatus has no getSnapshot/subscribe surface');
    }
    // 形状闸门：先取一拍验证 Map-like 与域载体形状。官方是 Map（src/client/index.ts:299/543）。
    let initial;
    try {
        initial = status.getSnapshot();
    }
    catch (err) {
        return capabilityInvalid('uiSession.sessionStatus.getSnapshot() threw', { error: err instanceof Error ? err.message : String(err) });
    }
    if (typeof initial?.get !== 'function') {
        return capabilityInvalid('uiSession.sessionStatus.getSnapshot() is not Map-like (no .get)', shapeOf(initial));
    }
    const initialInteraction = interactionOf(initial, sessionId);
    if (initialInteraction.ok === false) {
        return capabilityInvalid('uiSession.sessionStatus.get(sessionId) threw', { error: errorText(initialInteraction.error) });
    }
    const initialFace = approvalFace(initialInteraction.value);
    if (initialFace.kind === 'invalid') {
        return capabilityInvalid('uiSession.sessionStatus pendingInteraction[approval] shape is invalid', initialFace.observed);
    }
    // 首拍之后宿主仍可能换形状 / 抛错：降级状态让 UI 不把异常吞成「此刻没卡」。
    const degradation = createRuntimeDegradation(options.onRuntimeIssue);
    const read = () => {
        let snap;
        try {
            snap = status.getSnapshot();
        }
        catch (err) {
            degradation.mark('uiSession.sessionStatus.getSnapshot() threw after ready', { error: errorText(err) });
            return undefined;
        }
        if (typeof snap?.get !== 'function') {
            degradation.mark('uiSession.sessionStatus.getSnapshot() is not Map-like after ready', shapeOf(snap));
            return undefined;
        }
        const interaction = interactionOf(snap, sessionId);
        if (interaction.ok === false) {
            degradation.mark('uiSession.sessionStatus.get(sessionId) threw after ready', { error: errorText(interaction.error) });
            return undefined;
        }
        const result = approvalFace(interaction.value);
        if (result.kind === 'invalid') {
            degradation.mark('uiSession.sessionStatus pendingInteraction[approval] shape drifted after ready', result.observed);
            return undefined;
        }
        return result.kind === 'value' ? result.value : undefined;
    };
    const subscribe = options.subscribe ?? ((onChange) => status.subscribe(onChange));
    return capabilityReady({ getSnapshot: read, subscribe }, degradation);
}
/** 取该会话的 pendingInteraction；宿主 Map.get 抛错也走 invalid，不当「没卡」。 */
function interactionOf(snap, sessionId) {
    try {
        const map = snap;
        return { ok: true, value: map.get(sessionId)?.pendingInteraction };
    }
    catch (err) {
        return { ok: false, error: err };
    }
}
function errorText(err) {
    return err instanceof Error ? err.message : String(err);
}
/** 只认 `kind === 'approval'` 且真能作答的域值（别的 pending-interaction 域一律当没有）。 */
function approvalFace(value) {
    if (value === undefined || value === null)
        return { kind: 'none' };
    if (typeof value !== 'object')
        return { kind: 'invalid', observed: { type: typeof value } };
    const record = value;
    if (record.kind !== 'approval')
        return { kind: 'none' };
    const issues = {};
    if (typeof record.key !== 'string')
        issues.key = typeof record.key;
    if (typeof record.toolName !== 'string')
        issues.toolName = typeof record.toolName;
    if (typeof record.answer !== 'function')
        issues.answer = typeof record.answer;
    if (Object.keys(issues).length > 0) {
        return { kind: 'invalid', observed: { type: 'object', keys: Object.keys(record).slice(0, 12), issues } };
    }
    return { kind: 'value', value: value };
}
//# sourceMappingURL=pending-approval.js.map