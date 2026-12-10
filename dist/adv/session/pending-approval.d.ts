import type { Capability, RuntimeIssueReporter, SnapshotFace } from './faces.js';
/** 官方 `ApprovalDecision`（ui-approval contract/slots.d.ts:62）只有两档；「始终允许」属权限预设。 */
export type ApprovalDecision = 'allowed-once' | 'rejected';
/** `PendingApproval` 的消费面（只复述渲染 / 作答要用的字段）。 */
export interface PendingApprovalFace {
    readonly key: string;
    readonly kind: string;
    readonly sessionId?: string;
    readonly toolName: string;
    readonly callId?: string;
    readonly reason?: string;
    /** 请求方给的本地化文案表（`{ en, zh, … }`），官方按当前 UI 语言挑。 */
    readonly displayReason?: Readonly<Record<string, string>>;
    readonly answerable: boolean;
    answer(outcome: ApprovalDecision): Promise<void>;
}
/** `uiSession` 服务的消费面：sessionStatus 是宿主 root observable（见上）。 */
export interface UiSessionFace {
    readonly sessionStatus: SnapshotFace<ReadonlyMap<string, {
        readonly pendingInteraction?: unknown;
    }>>;
}
/**
 * 订阅某个会话的待审批请求。
 *
 * 返回 `Capability`：
 *  · `ready` = sessionStatus 是 Map-like 可订阅面；`face.getSnapshot()` 才表达「此刻有无待审批」；
 *  · `absent` = 服务/快照面没接线（不该发生，宿主恒在；调用方传了空对象时如实报）；
 *  · `invalid` = 快照不是 Map（宿主升级改了契约），附实测形状，不吞错。
 *
 * @param uiSession - 宿主 client 服务 `uiSession`（必填）。
 * @param sessionId - 预览中的会话 id。
 */
/** 首拍之外的运行期选项：诊断上报口与可共享的 sessionStatus 订阅面。 */
export interface OpenApprovalOptions {
    readonly onRuntimeIssue?: RuntimeIssueReporter;
    readonly subscribe?: (listener: () => void) => () => void;
}
export declare function openPendingApproval(uiSession: UiSessionFace, sessionId: string, options?: OpenApprovalOptions): Capability<PendingApprovalFace | undefined>;
//# sourceMappingURL=pending-approval.d.ts.map