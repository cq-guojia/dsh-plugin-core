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

/** 最小可观察快照（官方 ObservableSnapshot 的同构面）。 */
export interface SnapshotFace<T> {
  getSnapshot(): T
  subscribe(fn: () => void): () => void
}

/**
 * 官方 PendingSubmission 的附件（api-session-controller@0.2.0-rc.1
 * lib/types/client/contract/snapshot.d.ts:20-33）。弹窗没有 loadImage 通路 ⇒ 只用真实名字/大小。
 */
export interface PendingAttachmentFace {
  readonly type?: 'image' | 'file'
  readonly value?: {
    readonly name?: string
    readonly bytes?: number
    readonly previewUrl?: string
  } | null
}

/** 官方 PendingSubmission（同文件 :36-48）：首轮 durable 事件落盘前的本地提交回显。 */
export interface PendingSubmissionFace {
  readonly requestId: string
  readonly placement?: 'transcript' | 'queued' | 'steering'
  readonly time?: number
  readonly text?: string
  readonly attachments?: readonly PendingAttachmentFace[]
}

/** 会话生命周期快照（官方 SessionSnapshot 的消费面子集）。 */
export interface SessionSnapshotFace {
  openState?: 'cold' | 'loading' | 'open' | 'error'
  hasMore?: boolean
  loadingOlder?: boolean
  /** 官方 ChatView.tsx:136-140 的 useSession 历史分页状态。 */
  readonly historyWasPartial?: boolean
  readonly historyLoadStatus?: 'idle' | 'loading' | 'error' | 'pendingConsumption'
  /** 官方 ChatFlow 用它决定 RunningStatus 挂载（ui-chat lib/client.js:5645/5704）。 */
  readonly running?: boolean
  /** 等待 durable `user/message` 期间的本地提交回显。 */
  readonly pendingSubmissions?: readonly PendingSubmissionFace[]
}

/**
 * 会话绑定（官方 SessionBinding 的消费面子集）。
 * open 幂等拉尾页；loadOlder 向前翻页（公开，但要求已 open）。均运行时探测调用。
 */
export interface SessionBindingFace {
  readonly sessionId: string
  readonly session: SnapshotFace<SessionSnapshotFace> & {
    open?(): Promise<void>
    loadOlder?(): Promise<void>
  }
}

/** sessions 服务（官方 ISessions 的消费面）。retain 缺失时退化为「仅已物化会话可读」。 */
export interface SessionsFace {
  binding(id: string): SessionBindingFace | undefined
  retain?(target: string, options: { source: string; signal?: AbortSignal }): { release(): void }
}

/** chat target 快照（官方 ChatSnapshot 的消费面子集）。 */
export interface ChatViewFace {
  /** 渲染顺序（官方 order：immutable 的 node key 列表）。 */
  readonly order?: readonly string[]
  /** keyed 节点仓库（官方 ChatNodeStore：get + processSource）。 */
  readonly nodes?: ChatNodeStoreFace
  /** 时间线（官方 ConversationTimelineSnapshot：turnOrder / turns 供尾部行与分组收折判定）。 */
  readonly timeline?: {
    readonly turnOrder?: readonly number[]
    readonly turns?: TurnsFace
  }
  /** 官方兼容投影（老 kind 名；仅在 order 缺失时兜底）。 */
  readonly legacy?: {
    readonly nodes?: readonly ConversationNodeLike[]
    readonly turnTimings?: ReadonlyMap<number, { startTime: number; endTime?: number }>
  }
}

/** keyed 节点仓库（官方 ChatNodeStore 的消费面：get + processSource）。 */
export interface ChatNodeStoreFace {
  get(key: string): ChatNodeFace | undefined
  processSource(key: string): { getSnapshot(): TurnProcessPresentationFace | undefined }
}

/** 官方 ConversationTimelineSnapshot.turns 的消费面（键为 number，兼容字符串键）。 */
export type TurnsFace = ReadonlyMap<number | string, { status?: 'open' | 'closed' }>

/** keyed ChatNode（官方 ChatConversationViewNode + ChatNodeDataMap[kind] 的消费面）。 */
export interface ChatNodeFace {
  key: string
  kind: string
  anchorSeq: number
  data?: Record<string, unknown>
  location?: NodeLocationFace
}

/** 节点位置（官方 ConversationLocation 的消费面）。 */
export interface NodeLocationFace {
  kind?: string
  turn?: TurnLocationFace
}

/** Turn 位置（官方 TurnLocation 的消费面）。 */
export interface TurnLocationFace {
  turn: number
  status?: 'open' | 'closed'
  start?: { time: number }
  end?: { time: number; data?: { reason?: { kind?: string } } }
}

/** 官方 TurnProcessChatData（ui-chat contract/chat-nodes.d.ts:83）。 */
export interface TurnProcessSpecFace {
  turn: number
  controlAnchorSeq: number
  processStartSeq: number
  answerAnchorSeq: number | null
  answerStep: number | null
  inlineReasoning: boolean
  messageCount: number
  toolCallCount: number
  subagentCount: number
}

/** 官方 ChatTurnProcessPresentation 的消费面（processSource(key) 的快照）。 */
export interface TurnProcessPresentationFace {
  turn: number
  spec?: TurnProcessSpecFace | null
  turnStarted?: boolean
  turnClosed?: boolean
  hasExternalProcess?: boolean
  hasInterleavedInput?: boolean
  compactAnswer?: boolean
}

/**
 * 官方 `ImageAttachmentRef`（`@deepseek-ai/dsh-attachment`，经 records.d.ts:35 进内容块）：
 * 图片块的持久引用；`width` / `height` 是**原图**尺寸，官方 singleFit 用它算显示框。
 * 字段不全也能跑（官方缺席时按 240×240 方框）。
 */
export interface ImageAttachmentRefLike {
  attachmentId?: string
  name?: string
  bytes?: number
  width?: number
  height?: number
  mediaType?: string
  /** 原图尺寸（宿主把大图缩小后会有）：工具卡的「由 WxH 缩小」文案用它。 */
  originalDimensions?: { width: number; height: number }
}

/** 官方 `MessageImage` 的 loader（ui-attachment MessageImage.d.ts）：`peek` 命中时同步出图。 */
export type MessageImageLoader = ((attachment: ImageAttachmentRefLike) => Promise<string>) & {
  peek?(attachment: ImageAttachmentRefLike): string | undefined
}

/** uiConversation 服务（官方 UiConversation.binding 的消费面）。 */
export interface UiConversationFace {
  binding(source: SessionBindingFace): {
    target(target: 'chat'): SnapshotFace<ChatViewFace | undefined>
  }
  /** 官方 `UiConversation.imageUrl`（assembly.d.ts:72）：会话授权后的图片 URL，按会话缓存。 */
  imageUrl?(sessionId: string, attachment: ImageAttachmentRefLike): Promise<string>
  /** 官方 `UiConversation.peekImageUrl`（assembly.d.ts:79）：已缓存时同步取，不发请求。 */
  peekImageUrl?(sessionId: string, attachment: ImageAttachmentRefLike): string | undefined
}

// ── ConversationNode 联合（官方 records.d.ts 的渲染字段复述；legacy 兜底渲染用）──

/**
 * 内容块（官方 ContentBlock 是 merge-extensible map）。
 * `attachment` = 官方 `FileAttachmentRef` / `ImageAttachmentRef`（2026-10-03 核实：只有
 * attachmentId / name / bytes，**没有路径**）⇒ 文件附件只能显示「图标 + 名字 + 大小」，
 * 图片附件另走 uiConversation.imageUrl 取浏览器 URL。
 */
export interface ContentBlockLike {
  type: string
  text?: string
  attachment?: ImageAttachmentRefLike
}

/** assistant 内容块（官方 AssistantBlock，records.d.ts:26-43）。 */
export type AssistantBlockLike =
  | { kind: 'text'; text: string }
  | { kind: 'reasoning'; text: string }
  | { kind: 'image'; attachment: unknown }
  | { kind: 'tool-call'; callId: string; name: string; argsRaw: string }
  | { kind: 'other'; block: unknown }

/** 渲染需要的节点公共字段。 */
interface NodeBaseLike {
  kind: string
  seq: number
  time: number
}

/** 官方 ConversationNode 联合的渲染字段复述；kind 收窄靠 switch + fallback。 */
export type ConversationNodeLike = NodeBaseLike & {
  // user / steering / context（records.d.ts:45-110）
  content?: readonly ContentBlockLike[]
  // assistant（records.d.ts:63-84）
  blocks?: readonly AssistantBlockLike[]
  // tool-result（records.d.ts:151-175）
  call?: { name: string; argsRaw: string } | null
  isError?: boolean
  error?: { name: string; code: string }
  /** 官方 ToolResultNode.meta（tool-fs diffs / read 窗口；归档快照透传）。 */
  meta?: unknown
  // command（records.d.ts:225-247）
  name?: string | null
  args?: string | null
  outcome?: { kind: 'success' | 'error'; text?: string } | null
  // turn-error（records.d.ts:127-139）
  message?: string
  code?: string
  turn?: number
  // model-retry（records.d.ts:112-122，= LlmRetryEventData & { retryState }）
  retryState?: 'scheduled' | 'started' | 'cancelled'
  mode?: string
  retry?: number
  maxRetries?: number
  delayMs?: number
  failure?: { message?: string; code?: string } | null
  // compaction（records.d.ts:183-198）
  summary?: string | null
  // unknown（records.d.ts:208-215）
  type?: string
  data?: unknown
}

/**
 * 官方 `inbox` 投影里的一条消息（session-projection 的 next-turn / next-step 队列）。
 * content 块形态经 api-session-controller 0.2.0-rc.1 `attachmentRefsIn`（lib/client.js:2316-2325）
 * 核实：text = `{type:'text', text}`；附件 = `{type:'image'|'file', attachment:{name, bytes}}`。
 */
export interface InboxMessageFace {
  readonly id?: string
  readonly source?: { readonly kind?: string; readonly rpcId?: string }
  readonly content?: unknown
}

/** 官方 `inbox` 投影值（api-session-controller lib/client.js:2101 读 `inbox[target]`）。 */
export interface InboxProjectionFace {
  readonly 'next-turn'?: readonly InboxMessageFace[]
  readonly 'next-step'?: readonly InboxMessageFace[]
}

/** 官方 ProjectionValueStore 的公开面（projection-store.d.ts 的 `faceOf(key)`）。 */
export interface ProjectionStoreFace {
  faceOf(key: string): SnapshotFace<unknown>
}

// ── 能力状态（2026-12-10 契约重做）─────────────────────────────────────────
// 为什么要判别联合：旧契约把「调用方没给服务」「宿主快照形状变了」「此刻没有待办」
// 三件事压成同一个 `null` / `undefined`，UI 无从区分、断链零告警。这里把三态显式化，
// 调用方拿到的是「能力状态」而不是裸快照面；`ready` 才有 face，缺能力给得出原因。

/** 能力就绪：拿到可用的快照订阅面。face 内部 getSnapshot() 仍可能返回 undefined（此刻没卡）。 */
export interface CapabilityReady<T> {
  readonly status: 'ready'
  readonly face: SnapshotFace<T>
  /**
   * 首拍通过之后又在运行时看到契约漂移。UI 的 `getSnapshot` 必须继续返回稳定值，
   * 所以状态不翻成 `invalid`（那会破坏联合类型收窄），而是用这两个钩子让 UI 降级 + 上报。
   */
  readonly isDegraded?: () => boolean
  readonly onDegradedChange?: (listener: () => void) => () => void
}

/** 能力缺席：服务/投影根本没接线（如没给 userQuestionPanels、宿主没注册投影）。 */
export interface CapabilityAbsent {
  readonly status: 'absent'
  readonly reason: string
}

/** 能力失效：对象在、形状不符（宿主升级改了契约），带实测键名便于诊断，不猜。 */
export interface CapabilityInvalid {
  readonly status: 'invalid'
  readonly reason: string
  readonly observed: Readonly<Record<string, unknown>>
}

export type Capability<T> = CapabilityReady<T> | CapabilityAbsent | CapabilityInvalid

/** 构造 ready 能力；face 是运行时已验证的快照订阅面，degradation 可选（首拍后的漂移）。 */
export function capabilityReady<T>(face: SnapshotFace<T>, degradation?: RuntimeDegradation): Capability<T> {
  if (degradation === undefined) return { status: 'ready', face }
  return {
    status: 'ready',
    face,
    isDegraded: degradation.isDegraded,
    onDegradedChange: degradation.onDegradedChange,
  }
}

/** 构造 absent 能力：能力未接线，reason 说清缺什么。 */
export function capabilityAbsent<T>(reason: string): Capability<T> {
  return { status: 'absent', reason }
}

/**
 * 构造 invalid 能力：宿主给了对象但形状不符（契约漂移）。
 * observed 只放**实测**键名/类型，不放猜测值。
 */
export function capabilityInvalid<T>(reason: string, observed: Readonly<Record<string, unknown>>): Capability<T> {
  return { status: 'invalid', reason, observed }
}

/** 运行时形状漂移的报告口：只带实测 reason / 形状，不猜、不写界面文案。 */
export type RuntimeIssueReporter = (reason: string, observed: Readonly<Record<string, unknown>>) => void

/** ready 能力首拍之后的降级状态；通知走微任务，避免在 React 的 getSnapshot 里同步触发更新。 */
export interface RuntimeDegradation {
  readonly isDegraded: () => boolean
  readonly onDegradedChange: (listener: () => void) => () => void
  readonly mark: (reason: string, observed: Readonly<Record<string, unknown>>) => void
}

/** 创建一份运行时降级状态：同一 reason 只上报一次，重复订阅不会重复通知。 */
export function createRuntimeDegradation(onIssue?: RuntimeIssueReporter): RuntimeDegradation {
  const listeners = new Set<() => void>()
  let degraded = false
  let lastReason = ''
  return {
    isDegraded: () => degraded,
    onDegradedChange(listener) {
      listeners.add(listener)
      return () => { listeners.delete(listener) }
    },
    mark(reason, observed) {
      if (degraded && reason === lastReason) return
      degraded = true
      lastReason = reason
      onIssue?.(reason, observed)
      queueMicrotask(() => { for (const listener of [...listeners]) listener() })
    },
  }
}

/** 能力 ready 之后是否又发生了运行时契约漂移。 */
export function capabilityDegraded<T>(cap: Capability<T>): boolean {
  return cap.status === 'ready' && cap.isDegraded?.() === true
}

/**
 * 订阅能力变化：把宿主 observable 与运行时降级接到同一个 onChange。
 * 非 ready 能力没有可订阅面，返回 noop。
 */
export function capabilitySubscribe<T>(cap: Capability<T>, onChange: () => void): () => void {
  if (cap.status !== 'ready') return () => {}
  const offFace = cap.face.subscribe(onChange)
  const offDegraded = cap.onDegradedChange?.(onChange) ?? (() => {})
  return () => { offDegraded(); offFace() }
}

/** 一条结构化诊断（替代临时 console.log，可被调用方收集/上报）。 */
export interface SessionDiagnostic {
  readonly scope: 'uiSession' | 'approval' | 'liveQuestion' | 'questionProjection' | 'revealQuestion' | 'loadOlder'
  readonly level: 'warn' | 'info'
  readonly code: string
  readonly sessionId: string
  readonly detail?: Readonly<Record<string, unknown>>
}

/** 从 Capability 取快照面；非 ready 返回 undefined（UI 据此降级，不伪造卡）。 */
export function capabilityFace<T>(cap: Capability<T>): SnapshotFace<T> | undefined {
  return cap.status === 'ready' ? cap.face : undefined
}
