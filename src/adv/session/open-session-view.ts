// 只读会话视图的数据链（移植自兄弟项目 session-view.ts，决策 28 数据链）。
//
// 数据链（全部经源码核实，出处见 ./faces.ts 顶部注释）：
// 1. `sessions.retain(id, { source })` —— binding(id) 只查已物化 scope、从不创建
//    （0.1.7-rc.2 lib/client.js:3406）⇒ 归档 / 久未打开的会话返回 undefined。
//    正解 = retain → retainScope → materializeScope（3410/3472）物化 scope 并在内部触发
//    manager.get(id).open() 拉历史尾页；引用用完 release()（否则 scope 永不回收）。
//    **归档会话就在这条路上可读**（archiveSession 只藏显示面、不动存储，capabilities.md:26/32）。
// 2. `sessions.binding(id)` 取绑定；`uiConversation.binding(binding)` 校验归属
//    （非活跃会话抛 inactive session，ui-conversation lib/client.js:3083）⇒ retain 之后即通过。
// 3. `.target('chat')`：快照 = ChatSnapshot，**同时**带两份数据：
//      · `order` + `nodes`（keyed ChatNodeStore）= 官方 ChatView 真正渲染的那条流，
//        turn-trigger / turn-process / assistant-step / tool-call / turn-tail 都在这里；
//      · `legacy.nodes` = 官方兼容投影（老 kind 名，缺 turn-trigger / turn-process）。
//    渲染主路走 keyed 流；`legacy.nodes` 只作 order 为空时的兜底。
//
// ⛔ 已证伪、勿再尝试（兄弟项目真机实测）：
//    - 弹窗内渲染官方 ChatView：`ctx.slots.renderSlot` 只接受 key='root'（运行时强制）；
//    - `retain(source:'mainView')` 切官方视图：会锁死宿主会话导航（真机事故，已回退）；
//    - 冷读 RPC `$stream('session/follow')`：宿主 remote 只有 $stream/invoke，invoke 报
//      「无活动通道」⇒ 归档会话一律走上面的 retain 主路，不搞冷读。

import type {
  Capability,
  ChatViewFace,
  ImageAttachmentRefLike,
  MessageImageLoader,
  ProjectionStoreFace,
  SessionBindingFace,
  SessionDiagnostic,
  SessionSnapshotFace,
  SessionsFace,
  SnapshotFace,
  UiConversationFace,
} from './faces.js'
import { openPendingApproval, type PendingApprovalFace, type UiSessionFace } from './pending-approval.js'
import { openLiveQuestion, openPendingQuestions, type PendingQuestionFace, type PendingQuestionSet, type UserQuestionPanelsFace } from './pending-questions.js'

/**
 * openSessionView 的入参（2026-12-10 契约重做）：对象形状，必填 `uiSession`。
 * 为什么改对象：旧签名把 `uiSession` 放在第 5 个位置参数、可选且不传静默不画卡，
 * 消费方普遍漏传。宿主 `uiSession` 是 Cordis 恒在服务（ui-session `super(ctx,'uiSession')`），
 * 官方 ui-approval / ui-user-questions 都把它列为必需 inject ⇒ 这里也必填，漏传编译不过。
 */
export interface OpenSessionViewRequest {
  readonly sessions: SessionsFace
  readonly uiConversation: UiConversationFace
  readonly sessionId: string
  /** 宿主 `uiSession` 服务：审批与题卡活体的唯一数据源（见 pending-approval.ts）。 */
  readonly uiSession: UiSessionFace
  /** 写进宿主 retainedBy 的键；默认 `dsh-plugin-core`。 */
  readonly retainSource?: string
  /** 官方 `userQuestionPanels.reveal`（题卡收起后的召回口）；缺席 = 题卡只读。 */
  readonly questionPanels?: UserQuestionPanelsFace
}

/** 弹窗数据源：已解析的 target 与向前翻页句柄；解析失败给 null。 */
export interface SessionViewTarget {
  readonly target: SnapshotFace<ChatViewFace | undefined>
  /**
   * 宿主是否给了 `session.loadOlder`。hasMore=true 但这里为 false 时 UI 应禁用「加载更早」，
   * 否则点了只会空转（2026-12-10 契约重做：能力显式化）。
   */
  readonly canLoadOlder: boolean
  /** 向前翻一页更早的历史（官方 loadOlder；未 open / 翻尽时官方自行空转）。 */
  loadOlder(): void
  readonly session: SnapshotFace<SessionSnapshotFace>
  /** 官方 `inbox` 投影面（faceOf('inbox')）：首轮等待期用户消息的 host 侧真源。 */
  readonly inbox: SnapshotFace<unknown>
  /**
   * 图片 loader = 官方 `uiConversation.imageUrl` 绑本会话（图要授权，弹窗自己拿不到 URL）。
   * 缺席（老宿主没有该方法）= 图片块退回「[图片]」文本占位，不画空框。
   */
  readonly loadImage?: MessageImageLoader
  /**
   * 「等待审批」在线请求能力（uiSession.sessionStatus 派生）。
   * ready + getSnapshot() === undefined = 此刻没在等审批；absent/invalid = 接线/契约问题，不画卡。
   */
  readonly pendingApproval: Capability<PendingApprovalFace | undefined>
  /** 待答题卡的活体能力（kind='question'）；ready 且无值 ⇒ 退回下面的只读投影。 */
  readonly pendingQuestion: Capability<PendingQuestionFace | undefined>
  /** 「选择题卡」的只读投影能力；只在活体缺席时按官方面板形态只读渲染。 */
  readonly pendingQuestions: Capability<PendingQuestionSet | null>
  /**
   * 把官方题面板放回 composer（官方 `userQuestionPanels.reveal`）：题卡被收起后，载体会从
   * `pendingInteraction` 上消失，调它一次就能回来。null = 调用方没给该服务。
   */
  readonly revealPendingQuestion: ((callId: string) => boolean) | null
  /** 结构化诊断：能力缺席/失效的实测原因，供调用方展示或上报（替代临时 console.log）。 */
  readonly diagnostics: readonly SessionDiagnostic[]
  /** 释放 sessions.retain 引用（弹窗关闭时必调；否则会话 scope 永不回收）。 */
  dispose(): void
}

/** 默认 retain source（写进宿主 retainedBy；调用方可覆盖成自己的插件名）。 */
export const DEFAULT_RETAIN_SOURCE = 'dsh-plugin-core'

/** 投影面缺席时的稳定空快照：能力缺席按 undefined 呈现，不编造数据。 */
const NOOP_DISPOSE = (): void => {}
const EMPTY_INBOX_FACE: SnapshotFace<unknown> = {
  getSnapshot: () => undefined,
  subscribe: () => NOOP_DISPOSE,
}

/** 打开只读视图：物化 binding → 探测拉尾页 → 建 chat target。会话不可解析时返回 null。 */
export function openSessionView(request: OpenSessionViewRequest): SessionViewTarget | null {
  const { sessions, uiConversation, uiSession } = request
  const id = request.sessionId
  const retainSource = request.retainSource ?? DEFAULT_RETAIN_SOURCE
  const questionPanels = request.questionPanels
  const diagnostics: SessionDiagnostic[] = []
  const log = (level: 'warn' | 'info', msg: string, extra?: unknown): void => {
    if (level === 'warn') console.warn(`[dsh-plugin-core:session] ${msg}`, extra ?? '')
    else console.info(`[dsh-plugin-core:session] ${msg}`)
  }
  const diagnose = (d: SessionDiagnostic): void => {
    diagnostics.push(d)
    log(d.level, `[${d.scope}] ${d.code}（${id}）`, d.detail)
  }
  // retain 引用：用完必须 release（否则会话 scope 不会被回收）。
  let retainedRef: { release(): void } | null = null
  const releaseRef = (): void => {
    try { retainedRef?.release() } catch (err) { log('warn', `sessions.retain 引用释放失败（${id}）`, err) }
    retainedRef = null
  }
  let binding: SessionBindingFace
  try {
    const S0 = sessions as unknown as Record<string, unknown>
    const retainFn = S0.retain
    if (typeof retainFn === 'function') {
      try {
        // 0.3.0 起 ui-conversation 的 BoundConversation 只在「有 Session 引用持有 conversation facet」
        // 时才跟随 eventSource（官方 ui-conversation README：rendering owners request this facet）；
        // 0.2.x 忽略 facets 字段（retain 只解构 source/signal），故此处兼容两代：加 facet 不伤老宿主。
        // 缺它 ⇒ assembler 永不喂事件 ⇒ target('chat') 空流 ⇒ 弹窗显示「该会话暂无内容」（真机事故）。
        const retainOptions = { source: retainSource, facets: { conversation: true } }
        retainedRef = (retainFn as (t: string, o: typeof retainOptions) => { release(): void })
          .call(S0, id, retainOptions)
        log('info', `sessions.retain(${id}, { source: '${retainSource}', facets: { conversation: true } }) 成功：scope 已物化 + 会话流已订阅`)
      } catch (err) { log('warn', `sessions.retain(${id}) 抛错（未知会话？）`, err) }
    } else {
      log('warn', `sessions 无 retain 方法；归档 / 久未打开的会话将不可读。自身键=[${Object.keys(S0).join(',')}]`)
    }
    const found: SessionBindingFace | undefined = sessions.binding(id)
    if (found === undefined || found === null) {
      // 取证优先：把 sessions 服务真实方法面全打出来，下次不再猜。
      const S0d = sessions as unknown as Record<string, unknown>
      const allFn = ((): string[] => {
        const out = new Set<string>()
        let cur: unknown = S0d
        while (cur && (typeof cur === 'object' || typeof cur === 'function')) {
          for (const k of Object.getOwnPropertyNames(cur as object)) {
            const v = (cur as Record<string, unknown>)[k]
            if (typeof v === 'function' && k !== 'constructor') out.add(k)
          }
          cur = Object.getPrototypeOf(cur)
        }
        return [...out]
      })()
      log('warn', `sessions.binding(${id}) 为空（会话未就位，retain 也未物化）。sessions 方法全清单=[${allFn.join(',')}]；自身键=[${Object.keys(S0d).join(',')}]`)
      releaseRef()
      return null
    }
    binding = found
  } catch (err) {
    log('warn', `openSessionView 返回 null：sessions.binding(${id}) 抛错`, err)
    releaseRef()
    return null
  }
  const session = binding.session
  // 官方 ChatFlow 用 useProjection('inbox') 画等待期用户消息；其解析路径的公开面是
  // ProjectionValueStore.faceOf(key)（projection-store.d.ts）。运行时探测，缺席 = 能力缺席。
  const projections = (session as { projections?: ProjectionStoreFace }).projections
  const inbox: SnapshotFace<unknown> = projections?.faceOf?.('inbox') ?? EMPTY_INBOX_FACE
  // 数据闸门：官方 Session.open() 幂等拉历史尾页。类型未公开 ⇒ 探测调用；
  // 失败软着陆（界面显示空态与重试提示，不崩面板）。
  try {
    const opened = (session as { open?: () => Promise<void> }).open?.()
    if (opened !== undefined && typeof opened.catch === 'function') {
      opened.catch((err) => log('warn', `session.open(${id}) 失败（仅影响历史加载，不阻断弹窗）`, err))
    }
  } catch (err) { log('warn', `session.open(${id}) 抛错`, err) }
  let conversation: ReturnType<UiConversationFace['binding']>
  try {
    conversation = uiConversation.binding(binding)
  } catch (err) {
    log('warn', 'openSessionView 返回 null：uiConversation.binding 抛错（binding 已取得，断点在 uiConversation 装配）', err)
    // 2026-12-10 修：binding 已 retain 过，失败路径必须释放，否则 scope 永不回收。
    releaseRef()
    return null
  }
  let target: SnapshotFace<ChatViewFace | undefined>
  try {
    target = conversation.target('chat')
  } catch (err) {
    log('warn', "openSessionView 返回 null：conversation.target('chat') 抛错", err)
    releaseRef()
    return null
  }
  log('info', `openSessionView 成功建立 target（${id}）；首屏 nodes 待订阅回填`)
  // 官方 ChatView 的 loadImage（ui-chat lib/client.js:15506）= uiConversation.imageUrl 绑会话；
  // 方法用 this.images，必须经服务对象调用，不能先解构出来。
  const imageUrl = uiConversation.imageUrl
  const peekImageUrl = uiConversation.peekImageUrl
  const loadImage: MessageImageLoader | undefined = imageUrl === undefined
    ? undefined
    : Object.assign(
        (attachment: ImageAttachmentRefLike) => imageUrl.call(uiConversation, id, attachment),
        { peek: (attachment: ImageAttachmentRefLike) => peekImageUrl?.call(uiConversation, id, attachment) },
      )
  // 两类「等用户表态」的卡最后接：都是只读公开面，缺席不影响上面的预览主路。
  // 每项能力都把 absent/invalid 收进 diagnostics —— 不再静默（旧契约漏传 uiSession 时零告警，
  // 真机表现为「预览里没有审批卡」却查不到原因）。首拍之后漂移走 reportRuntime。
  const reportRuntime = (scope: SessionDiagnostic['scope']) =>
    (reason: string, observed: Readonly<Record<string, unknown>>): void => {
      diagnose({ scope, level: 'warn', code: 'runtime-invalid', sessionId: id, detail: { reason, observed } })
    }
  // 审批与活体题卡读同一个 sessionStatus observable：共享一个底层 listener，避免每次 publish 双通知。
  // 0.3.0 起 sessionStatus 是 Cordis 子服务（'uiSession.sessionStatus'）：调用方 inject 没声明全名时 getter
  // 会抛（cannot get property "uiSession.sessionStatus" without inject）。这里兜成诊断 + 能力缺席，
  // 不让整张预览槽崩掉；根因修在调用方 inject 声明（demo real-sessions.ts 已补两个名字）。
  // getter 只读一次：后面 openPendingApproval / openLiveQuestion 各自再读时已由本仓能力层兜住。
  let statusFace: UiSessionFace['sessionStatus'] | undefined
  try { statusFace = uiSession?.sessionStatus } catch (err) {
    diagnose({
      scope: 'approval', level: 'warn', code: 'capability-invalid', sessionId: id,
      detail: { reason: 'uiSession.sessionStatus getter threw (missing uiSession.sessionStatus in inject?)', error: err instanceof Error ? err.message : String(err) },
    })
  }
  let statusSubscribe: ((listener: () => void) => () => void) | undefined
  if (statusFace !== undefined && typeof statusFace.subscribe === 'function') {
    const face = statusFace
    const listeners = new Set<() => void>()
    let unsubscribe: (() => void) | null = null
    statusSubscribe = (listener) => {
      listeners.add(listener)
      if (listeners.size === 1) {
        unsubscribe = face.subscribe(() => {
          for (const fn of [...listeners]) fn()
        })
      }
      return () => {
        listeners.delete(listener)
        if (listeners.size === 0) { unsubscribe?.(); unsubscribe = null }
      }
    }
  }
  const statusOptions = (scope: 'approval' | 'liveQuestion') => ({
    ...(statusSubscribe === undefined ? {} : { subscribe: statusSubscribe }),
    onRuntimeIssue: reportRuntime(scope),
  })
  const pendingApproval = openPendingApproval(uiSession, id, statusOptions('approval'))
  const pendingQuestion = openLiveQuestion(uiSession, id, statusOptions('liveQuestion'))
  const pendingQuestions = openPendingQuestions(projections, { onRuntimeIssue: reportRuntime('questionProjection') })
  for (const [scope, cap] of [
    ['approval', pendingApproval],
    ['liveQuestion', pendingQuestion],
    ['questionProjection', pendingQuestions],
  ] as const) {
    if (cap.status !== 'ready') {
      diagnose({
        scope,
        level: 'warn',
        code: cap.status === 'absent' ? 'capability-absent' : 'capability-invalid',
        sessionId: id,
        detail: cap.status === 'absent' ? { reason: cap.reason } : { reason: cap.reason, observed: cap.observed },
      })
    }
  }
  // 官方题面板被收起后只是「离座」，卡本身还在外壳里（waterfall 也没断）；`reveal` 是官方给的唯一回去的路。
  let revealPendingQuestion: SessionViewTarget['revealPendingQuestion'] = null
  if (questionPanels === undefined || questionPanels === null) {
    diagnose({ scope: 'revealQuestion', level: 'info', code: 'capability-absent', sessionId: id, detail: { reason: 'no userQuestionPanels passed; question panel is read-only' } })
  } else if (typeof questionPanels.reveal !== 'function') {
    // 入参给了但形状错：不能接一个永远 false 的假能力，诊断里给实测形状。
    diagnose({
      scope: 'revealQuestion', level: 'warn', code: 'capability-invalid', sessionId: id,
      detail: {
        reason: 'userQuestionPanels.reveal is not a function',
        observed: { type: typeof questionPanels.reveal, keys: Object.keys(questionPanels as object).slice(0, 12) },
      },
    })
  } else {
    revealPendingQuestion = (callId: string): boolean => {
      try {
        return questionPanels.reveal(id, callId) === true
      } catch (err) {
        reportRuntime('revealQuestion')('userQuestionPanels.reveal threw', { error: err instanceof Error ? err.message : String(err) })
        return false
      }
    }
  }
  // loadOlder 缺席但 hasMore=true：按钮会画出来却点了空转 ⇒ 显式诊断 + canLoadOlder=false 供 UI 禁用。
  // hasMore 在 session 的**快照面**上，不在 session 服务本体上，必须按官方 getSnapshot 读。
  const canLoadOlder = typeof session.loadOlder === 'function'
  let hasMore = false
  try { hasMore = (session.getSnapshot?.() as SessionSnapshotFace | undefined)?.hasMore === true } catch { /* 快照未就绪时按无更多处理 */ }
  if (!canLoadOlder && hasMore) {
    diagnose({ scope: 'loadOlder', level: 'warn', code: 'capability-absent', sessionId: id, detail: { reason: 'hasMore=true but session.loadOlder is missing' } })
  }
  return {
    target,
    canLoadOlder,
    session,
    inbox,
    pendingApproval,
    pendingQuestion,
    pendingQuestions,
    revealPendingQuestion,
    diagnostics,
    ...(loadImage === undefined ? {} : { loadImage }),
    dispose: releaseRef,
    loadOlder(): void {
      try {
        const page = (session as { loadOlder?: () => Promise<void> }).loadOlder?.()
        if (page !== undefined && typeof page.catch === 'function') {
          page.catch((err) => log('warn', `session.loadOlder(${id}) 失败`, err))
        }
      } catch (err) { log('warn', `session.loadOlder(${id}) 抛错`, err) }
    },
  }
}
