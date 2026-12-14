// 会话预览的「等待审批」数据面（只读宿主公开快照，不自己插队瀑布）。
//
// 官方对照：`@deepseek-ai/dsh-client-ui-approval@0.2.2-rc.3`：
//  · lib/client.js:475-477 `ctx.remote.$on('approval/request', …)` —— 审批是**内存在线**请求：
//    宿主会往会话日志追加 `approval/asked` + `approval/decided` 审计事件
//    （`@deepseek-ai/dsh-user-approval` lib/index.js:155-171），但**没有投影出「未决」状态**
//    （同文件 :52-70 的投影只有 `{policy, turnOpen}`）⇒ 客户端唯一可读的待审批面是在线注册。
//  · :393-402 `answerApproval` 用 `ctx.sessions.scopeOf(owner)` 定位会话 —— 本客户端 retain 过的
//    会话才收得到那个 request。
//  · :458 注册 pending-interaction 域 → ui-session client.js:892-909 / :996-1007 汇总成
//    `uiSession.sessionStatus`：`Map<sessionId, { running, pendingInteraction, completionUnread }>`；
//    官方 composer 取的就是它（ui-conversation lib/client.js:20484 `useSessionStatus(...)`）。
// ⇒ 正道只有两条：**读** `sessionStatus`，**答**调该对象自己的 `answer()`（官方两个按钮同一调用）。
//   不要另注册 `$on('approval/request')` —— 那是在官方瀑布里抢答。
//
// 宿主契约核实（2026-12-10，npm pack `dsh-client-ui-session@0.2.2-rc.3` 与 `rc.5` 解包，两版一致）：
//  · src/client/index.ts:282 `class UiSession extends Service`、:317 `super(ctx, 'uiSession')` —— 宿主恒在的服务；
//  · :299-305 `sessionStatus: HostObservable<SessionStatusSnapshot>`，快照是 `Map<SessionId, SessionStatus>`；
//  · :545-558 `publishStatus()` 把 pending-interaction 汇总进 Map；:690-705 `provideRoot` 挂进 root hooks；
//  · `dsh-client-ui-approval/src/client/index.ts:27` 把 `uiSession` 列为**必需** inject。
// ⇒ `uiSession` 不是可选能力：本函数收必填服务，返回 Capability 区分「此刻没卡」与「契约漂移」。
import type {
  Capability,
  RuntimeIssueReporter,
  SnapshotFace,
} from './faces.js'
import {
  capabilityAbsent,
  capabilityInvalid,
  capabilityReady,
  createRuntimeDegradation,
} from './faces.js'

/** 官方 `ApprovalDecision`（ui-approval contract/slots.d.ts:62）只有两档；「始终允许」属权限预设。 */
export type ApprovalDecision = 'allowed-once' | 'rejected'

/** `PendingApproval` 的消费面（只复述渲染 / 作答要用的字段）。 */
export interface PendingApprovalFace {
  readonly key: string
  readonly kind: string
  readonly sessionId?: string
  readonly toolName: string
  readonly callId?: string
  readonly reason?: string
  /** 请求方给的本地化文案表（`{ en, zh, … }`），官方按当前 UI 语言挑。 */
  readonly displayReason?: Readonly<Record<string, string>>
  readonly answerable: boolean
  answer(outcome: ApprovalDecision): Promise<void>
}

/** `uiSession` 服务的消费面：sessionStatus 是宿主 root observable（见上）。 */
export interface UiSessionFace {
  readonly sessionStatus: SnapshotFace<ReadonlyMap<string, { readonly pendingInteraction?: unknown }>>
}

/** 只读观测到的形状，供 invalid 的诊断字段用（不猜、只报实测键名与类型）。 */
function shapeOf(value: unknown): Record<string, unknown> {
  if (typeof value !== 'object' || value === null) return { type: value === null ? 'null' : typeof value }
  const record = value as Record<string, unknown>
  return { type: Array.isArray(value) ? 'array' : typeof value, keys: Object.keys(record).slice(0, 12), hasGet: typeof record.get === 'function' }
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
  readonly onRuntimeIssue?: RuntimeIssueReporter
  readonly subscribe?: (listener: () => void) => () => void
}

/** 域值判定：none = 不是审批域 / 没卡；invalid = 已知域但形状漂移；value = 可用载体。 */
type FaceResult<T> =
  | { readonly kind: 'none' }
  | { readonly kind: 'invalid'; readonly observed: Readonly<Record<string, unknown>> }
  | { readonly kind: 'value'; readonly value: T }

export function openPendingApproval(
  uiSession: UiSessionFace,
  sessionId: string,
  options: OpenApprovalOptions = {},
): Capability<PendingApprovalFace | undefined> {
  let status: UiSessionFace['sessionStatus'] | undefined
  try { status = uiSession?.sessionStatus } catch (err) {
    // 0.3.0 的 sessionStatus 是 Cordis 子服务：调用方 inject 没声明全名时 getter 抛，
    // 这里收成 invalid（带实测错误），不让异常冒到 openSessionView / 槽位渲染。
    return capabilityInvalid('uiSession.sessionStatus getter threw (missing uiSession.sessionStatus in inject)', { error: errorText(err) })
  }
  if (status === undefined || typeof status.getSnapshot !== 'function' || typeof status.subscribe !== 'function') {
    return capabilityAbsent('uiSession.sessionStatus has no getSnapshot/subscribe surface')
  }
  // 形状闸门：先取一拍验证 Map-like 与域载体形状。官方是 Map（src/client/index.ts:299/543）。
  let initial: unknown
  try {
    initial = status.getSnapshot()
  } catch (err) {
    return capabilityInvalid('uiSession.sessionStatus.getSnapshot() threw', { error: err instanceof Error ? err.message : String(err) })
  }
  if (typeof (initial as { get?: unknown } | null)?.get !== 'function') {
    return capabilityInvalid('uiSession.sessionStatus.getSnapshot() is not Map-like (no .get)', shapeOf(initial))
  }
  const initialInteraction = interactionOf(initial, sessionId)
  if (initialInteraction.ok === false) {
    return capabilityInvalid('uiSession.sessionStatus.get(sessionId) threw', { error: errorText(initialInteraction.error) })
  }
  const initialFace = approvalFace(initialInteraction.value)
  if (initialFace.kind === 'invalid') {
    return capabilityInvalid('uiSession.sessionStatus pendingInteraction[approval] shape is invalid', initialFace.observed)
  }
  // 首拍之后宿主仍可能换形状 / 抛错：降级状态让 UI 不把异常吞成「此刻没卡」。
  const degradation = createRuntimeDegradation(options.onRuntimeIssue)
  const read = (): PendingApprovalFace | undefined => {
    let snap: unknown
    try {
      snap = status.getSnapshot()
    } catch (err) {
      degradation.mark('uiSession.sessionStatus.getSnapshot() threw after ready', { error: errorText(err) })
      return undefined
    }
    if (typeof (snap as { get?: unknown } | null)?.get !== 'function') {
      degradation.mark('uiSession.sessionStatus.getSnapshot() is not Map-like after ready', shapeOf(snap))
      return undefined
    }
    const interaction = interactionOf(snap, sessionId)
    if (interaction.ok === false) {
      degradation.mark('uiSession.sessionStatus.get(sessionId) threw after ready', { error: errorText(interaction.error) })
      return undefined
    }
    const result = approvalFace(interaction.value)
    if (result.kind === 'invalid') {
      degradation.mark('uiSession.sessionStatus pendingInteraction[approval] shape drifted after ready', result.observed)
      return undefined
    }
    return result.kind === 'value' ? result.value : undefined
  }
  const subscribe = options.subscribe ?? ((onChange: () => void) => status.subscribe(onChange))
  return capabilityReady({ getSnapshot: read, subscribe }, degradation)
}

/** 取该会话的 pendingInteraction；宿主 Map.get 抛错也走 invalid，不当「没卡」。 */
function interactionOf(snap: unknown, sessionId: string): { ok: true; value: unknown } | { ok: false; error: unknown } {
  try {
    const map = snap as ReadonlyMap<string, { readonly pendingInteraction?: unknown }>
    return { ok: true, value: map.get(sessionId)?.pendingInteraction }
  } catch (err) {
    return { ok: false, error: err }
  }
}

function errorText(err: unknown): string {
  return err instanceof Error ? err.message : String(err)
}

/** 只认 `kind === 'approval'` 且真能作答的域值（别的 pending-interaction 域一律当没有）。 */
function approvalFace(value: unknown): FaceResult<PendingApprovalFace> {
  if (value === undefined || value === null) return { kind: 'none' }
  if (typeof value !== 'object') return { kind: 'invalid', observed: { type: typeof value } }
  const record = value as Record<string, unknown>
  if (record.kind !== 'approval') return { kind: 'none' }
  const issues: Record<string, unknown> = {}
  if (typeof record.key !== 'string') issues.key = typeof record.key
  if (typeof record.toolName !== 'string') issues.toolName = typeof record.toolName
  if (typeof record.answer !== 'function') issues.answer = typeof record.answer
  if (Object.keys(issues).length > 0) {
    return { kind: 'invalid', observed: { type: 'object', keys: Object.keys(record).slice(0, 12), issues } }
  }
  return { kind: 'value', value: value as PendingApprovalFace }
}
