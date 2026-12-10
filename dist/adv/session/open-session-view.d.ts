import type { Capability, ChatViewFace, MessageImageLoader, SessionDiagnostic, SessionSnapshotFace, SessionsFace, SnapshotFace, UiConversationFace } from './faces.js';
import { type PendingApprovalFace, type UiSessionFace } from './pending-approval.js';
import { type PendingQuestionFace, type PendingQuestionSet, type UserQuestionPanelsFace } from './pending-questions.js';
/**
 * openSessionView 的入参（2026-12-10 契约重做）：对象形状，必填 `uiSession`。
 * 为什么改对象：旧签名把 `uiSession` 放在第 5 个位置参数、可选且不传静默不画卡，
 * 消费方普遍漏传。宿主 `uiSession` 是 Cordis 恒在服务（ui-session `super(ctx,'uiSession')`），
 * 官方 ui-approval / ui-user-questions 都把它列为必需 inject ⇒ 这里也必填，漏传编译不过。
 */
export interface OpenSessionViewRequest {
    readonly sessions: SessionsFace;
    readonly uiConversation: UiConversationFace;
    readonly sessionId: string;
    /** 宿主 `uiSession` 服务：审批与题卡活体的唯一数据源（见 pending-approval.ts）。 */
    readonly uiSession: UiSessionFace;
    /** 写进宿主 retainedBy 的键；默认 `dsh-plugin-core`。 */
    readonly retainSource?: string;
    /** 官方 `userQuestionPanels.reveal`（题卡收起后的召回口）；缺席 = 题卡只读。 */
    readonly questionPanels?: UserQuestionPanelsFace;
}
/** 弹窗数据源：已解析的 target 与向前翻页句柄；解析失败给 null。 */
export interface SessionViewTarget {
    readonly target: SnapshotFace<ChatViewFace | undefined>;
    /**
     * 宿主是否给了 `session.loadOlder`。hasMore=true 但这里为 false 时 UI 应禁用「加载更早」，
     * 否则点了只会空转（2026-12-10 契约重做：能力显式化）。
     */
    readonly canLoadOlder: boolean;
    /** 向前翻一页更早的历史（官方 loadOlder；未 open / 翻尽时官方自行空转）。 */
    loadOlder(): void;
    readonly session: SnapshotFace<SessionSnapshotFace>;
    /** 官方 `inbox` 投影面（faceOf('inbox')）：首轮等待期用户消息的 host 侧真源。 */
    readonly inbox: SnapshotFace<unknown>;
    /**
     * 图片 loader = 官方 `uiConversation.imageUrl` 绑本会话（图要授权，弹窗自己拿不到 URL）。
     * 缺席（老宿主没有该方法）= 图片块退回「[图片]」文本占位，不画空框。
     */
    readonly loadImage?: MessageImageLoader;
    /**
     * 「等待审批」在线请求能力（uiSession.sessionStatus 派生）。
     * ready + getSnapshot() === undefined = 此刻没在等审批；absent/invalid = 接线/契约问题，不画卡。
     */
    readonly pendingApproval: Capability<PendingApprovalFace | undefined>;
    /** 待答题卡的活体能力（kind='question'）；ready 且无值 ⇒ 退回下面的只读投影。 */
    readonly pendingQuestion: Capability<PendingQuestionFace | undefined>;
    /** 「选择题卡」的只读投影能力；只在活体缺席时按官方面板形态只读渲染。 */
    readonly pendingQuestions: Capability<PendingQuestionSet | null>;
    /**
     * 把官方题面板放回 composer（官方 `userQuestionPanels.reveal`）：题卡被收起后，载体会从
     * `pendingInteraction` 上消失，调它一次就能回来。null = 调用方没给该服务。
     */
    readonly revealPendingQuestion: ((callId: string) => boolean) | null;
    /** 结构化诊断：能力缺席/失效的实测原因，供调用方展示或上报（替代临时 console.log）。 */
    readonly diagnostics: readonly SessionDiagnostic[];
    /** 释放 sessions.retain 引用（弹窗关闭时必调；否则会话 scope 永不回收）。 */
    dispose(): void;
}
/** 默认 retain source（写进宿主 retainedBy；调用方可覆盖成自己的插件名）。 */
export declare const DEFAULT_RETAIN_SOURCE = "dsh-plugin-core";
/** 打开只读视图：物化 binding → 探测拉尾页 → 建 chat target。会话不可解析时返回 null。 */
export declare function openSessionView(request: OpenSessionViewRequest): SessionViewTarget | null;
//# sourceMappingURL=open-session-view.d.ts.map