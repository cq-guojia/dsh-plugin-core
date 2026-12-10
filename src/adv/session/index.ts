// session —— 会话预览（镜像官方会话 UI 的完整业务模块）。
//
// 定位（2026-10-22 重建，替换 18-0610 的占位骨架）：
// 把「看一眼某个会话、看完即关」封装成与官方会话页同构的只读弹窗——
// 数据链走宿主官方服务（sessions.retain → binding → uiConversation.target('chat')），
// 渲染按官方文件名一一对应镜像（./mirror/），**归档会话同样可读**
// （retain 物化 scope 与归档正交；archiveSession 只藏显示面）。
//
// 续聊正道（底层 keyed 数组是只读快照，官方无写面，框内不可打字续聊）：
// fork 开分支 → uiWorkspace.openSession 跳官方会话区；底部暂存输入框的「确定」
// 经 onContinue 由调用方完成 fork + host 侧 agent.send 起轮次 + 跳转。
//
// 使用：
//   const view = openSessionView({ sessions, uiConversation, sessionId, uiSession, retainSource: 'dsh-task-reminder' })
//   if (view !== null) {
//     h(SessionViewModal, {
//       sessionId, view, onClose: () => { view.dispose(); setOpen(false) },
//       forkSession, openHostSession,           // 官方 ISessions.fork / uiWorkspace.openSession
//       onContinue: async (message) => { … },  // 暂存输入框：fork + host send + 跳转
//       onOpenFile: (path) => { … },           // 文件打开出口（缺省 = 链接降级纯文本）
//     })
//   }
export { SessionViewModal, type SessionViewModalProps } from './SessionViewModal.js'
export {
  capabilityAbsent,
  capabilityDegraded,
  capabilityFace,
  capabilityInvalid,
  capabilityReady,
  capabilitySubscribe,
  createRuntimeDegradation,
} from './faces.js'
export { ALIGNED_HOST_VERSION } from './official-classes.js'
export { ChangedFileDiff } from './mirror/ChangedFileDiff.js'
export type { ChangedFileReviewLocator } from './mirror/ChangedFilesCard.js'
export { openSessionReview, type OpenSessionReviewOptions } from './open-review.js'
export {
  DEFAULT_RETAIN_SOURCE,
  openSessionView,
  type OpenSessionViewRequest,
  type SessionViewTarget,
} from './open-session-view.js'
export {
  openPendingApproval,
  type ApprovalDecision,
  type PendingApprovalFace,
  type UiSessionFace,
} from './pending-approval.js'
export {
  openLiveQuestion,
  openPendingQuestions,
  pendingQuestionsFromNodes,
  questionPanelWiring,
  type PendingQuestionAnswerItem,
  type PendingQuestionCardState,
  type PendingQuestionFace,
  type PendingQuestionItem,
  type PendingQuestionOption,
  type PendingQuestionSet,
  type QuestionPanelWiring,
  type UserQuestionPanelsFace,
} from './pending-questions.js'
export { QuestionPanel, type QuestionPanelProps } from './mirror/QuestionPanel.js'
export type {
  AssistantBlockLike,
  Capability,
  CapabilityAbsent,
  CapabilityInvalid,
  CapabilityReady,
  ChatNodeFace,
  ChatNodeStoreFace,
  ChatViewFace,
  ContentBlockLike,
  ConversationNodeLike,
  InboxMessageFace,
  InboxProjectionFace,
  NodeLocationFace,
  PendingAttachmentFace,
  PendingSubmissionFace,
  ProjectionStoreFace,
  RuntimeDegradation,
  RuntimeIssueReporter,
  SessionBindingFace,
  SessionDiagnostic,
  SessionSnapshotFace,
  SessionsFace,
  SnapshotFace,
  TurnLocationFace,
  TurnProcessPresentationFace,
  TurnProcessSpecFace,
  TurnsFace,
  UiConversationFace,
} from './faces.js'
