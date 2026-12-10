/**
 * utils 自带的最小多语言。
 *
 * 原则（需求文档 §5.4）：**核心提供什么，核心就负责它的多语言** —— utils 里要吐文案的函数
 * （如相对时间）自带中英字典；插件**自己界面**的文案仍由插件自己管，这里不提供插件级 i18n 框架。
 * 需要覆盖时传自己的 `t` 进来即可。
 */

export type Locale = 'zh' | 'en'

/** utils 内置文案的 key（ui 的选择器也复用这套字典，保持单一 locale 状态）。 */
export type UtilMessageKey =
  | 'sessionLoading'
  | 'sessionFailed'
  | 'sessionEmpty'
  | 'explorerLoading'
  | 'loadingDefault'
  | 'explorerRoot'
  | 'explorerTruncated'
  | 'explorerEmptyDir'
  | 'explorerLevels'
  | 'explorerExpand'
  | 'explorerCollapse'
  | 'explorerEnter'
  | 'explorerRootName'
  | 'explorerCrumbsAria'
  | 'explorerPickFile'
  | 'explorerPickDir'
  | 'explorerPickDirAria'
  | 'explorerRootDir'
  | 'previewClose'
  | 'previewCopyPath'
  | 'previewRefresh'
  | 'previewRender'
  | 'previewSource'
  | 'previewMdSwitchAria'
  | 'previewHtmlSwitchAria'
  | 'previewLoadMore'
  | 'previewTruncated'
  | 'previewOfficeUnavailable'
  | 'previewOfficeNoSession'
  | 'previewRenderFailed'
  | 'previewBadPayload'
  | 'previewOutside'
  | 'previewNotFound'
  | 'previewNotDirectory'
  | 'previewNotFile'
  | 'previewTooLarge'
  | 'previewNotText'
  | 'previewFailedCode'
  | 'mdCopy'
  | 'mdCopied'
  | 'mdCode'
  | 'mdWrap'
  | 'mdUnwrap'
  | 'mdFootnotes'
  | 'cardToggle'
  | 'tableEmpty'
  | 'tableLoading'
  | 'tableLoadingMore'
  | 'tableNoMore'
  // ── 分页（Pagination）──
  | 'paginationAria'
  | 'paginationPrev'
  | 'paginationNext'
  | 'paginationPage'
  | 'paginationTotal'
  | 'paginationTotalZero'
  | 'paginationPageSizeOption'
  | 'paginationPageSizeAria'
  | 'modalClose'
  | 'dockClose'
  | 'dockResize'
  | 'dockCollapse'
  | 'dockExpand'
  | 'backToTop'
  | 'quickToolbarAria'
  | 'errorRetry'
  | 'confirm'
  | 'cancel'
  | 'dialogOk'
  | 'pickerPlaceholder'
  | 'pickerClear'
  | 'pickerEmpty'
  | 'pickerNoMatch'
  | 'pickerSearch'
  | 'pickerSelected'
  | 'pickerMaxReached'
  | 'pickerDegraded'
  | 'pickerMore'
  | 'modelProvider'
  | 'modelModel'
  | 'modelDefault'
  | 'workspaceAll'
  | 'relNow'
  | 'relInJustNow'
  | 'relInMinutes'
  | 'relInHours'
  | 'relInDays'
  | 'relInMonths'
  | 'relInYears'
  | 'relJustNow'
  | 'relMinutesAgo'
  | 'relHoursAgo'
  | 'relDaysAgo'
  | 'relWeeksAgo'
  | 'relMonthsAgo'
  | 'relYearsAgo'
  | 'codeCopy'
  | 'codeCopied'
  // ── 会话预览（mirror/ 官方会话 UI；文案逐字对齐官方 ui-chat / ui-tool / ui-deliverables 词典）──
  | 'sessionUnknownKind'
  | 'sessionLoadOlder'
  | 'chatLoadingOlder'
  | 'chatProcessingOlder'
  | 'chatRetryOlder'
  | 'chatHistoryStart'
  | 'sessionProcess'
  | 'triggerRequest'
  | 'triggerContinuation'
  | 'triggerGoal'
  | 'triggerAgent'
  | 'triggerTeam'
  | 'triggerSubagent'
  | 'triggerSubagentCompleted'
  | 'triggerSubagentAborted'
  | 'triggerSubagentError'
  | 'triggerSubagentMaxTokens'
  | 'triggerSubagentRefusal'
  | 'triggerSubagentUnknown'
  | 'triggerGithub'
  | 'triggerWebhook'
  | 'triggerSchedule'
  | 'triggerJob'
  | 'triggerPlugin'
  | 'triggerExplanation'
  | 'turnProcessTook'
  | 'turnProcessWorked'
  | 'turnProcessFailed'
  | 'turnStopped'
  | 'chatDeepDiving'
  | 'chatDeepDivingFor'
  | 'reasoningRunning'
  | 'jsonTruncated'
  | 'referenceSummary'
  | 'referenceSeparator'
  | 'failureInterrupted'
  | 'thinkLabel'
  | 'durationSecondUnit'
  | 'durationMinuteUnit'
  | 'durationHourUnit'
  | 'durationMilliseconds'
  | 'retryActive'
  | 'retryCancelled'
  | 'retryStarted'
  | 'retryScheduled'
  | 'retryStatus'
  | 'retryDelay'
  | 'retryFailure'
  | 'turnErrorTitle'
  | 'accountStopped'
  | 'maxTokensTitle'
  | 'maxTokensHint'
  | 'failureAuth'
  | 'failureQuota'
  | 'failureAccountSignedOut'
  | 'failureAccountSignInRequired'
  | 'clockDate'
  | 'clockDateYear'
  | 'copyLabel'
  | 'copiedLabel'
  | 'branchLabel'
  | 'branchUnavailableLabel'
  | 'turnUsageTitle'
  | 'turnUsageModel'
  | 'turnUsageCacheHit'
  | 'turnUsageInput'
  | 'turnUsageCacheRead'
  | 'turnUsageCacheWrite'
  | 'turnUsageOutput'
  | 'turnUsageReasoning'
  | 'turnUsageConsumed'
  | 'turnUsageCount'
  | 'numberThousand'
  | 'numberMillion'
  | 'numberGroupSeparator'
  | 'stepProcessDoneThinking'
  | 'stepProcessDoneRead'
  | 'stepProcessDoneReadImage'
  | 'stepProcessDoneWrite'
  | 'stepProcessDoneSearch'
  | 'stepProcessDoneEdit'
  | 'stepProcessDoneCommands'
  | 'stepProcessDoneCode'
  | 'stepProcessDoneWebSearch'
  | 'stepProcessDoneWebFetch'
  | 'stepProcessDoneSubagents'
  | 'stepProcessDonePlan'
  | 'stepProcessDoneQuestions'
  | 'stepProcessDoneTools'
  | 'stepProcessJoinTwo'
  | 'stepProcessComma'
  | 'stepProcessSharedPrefix'
  | 'stepProcessMore'
  | 'toolTitleRead'
  | 'toolTitleReadImage'
  | 'toolTitleGrep'
  | 'toolTitleGlob'
  | 'toolTitleBash'
  | 'toolTitleWrite'
  | 'toolTitleEdit'
  | 'toolTitleCode'
  | 'toolTitleWebSearch'
  | 'toolTitleWebFetch'
  | 'toolTitleGeneric'
  | 'toolTitleSearch'
  | 'skillRowTitle'
  | 'skillRowPreparing'
  | 'skillRowRunning'
  | 'skillRowFailed'
  | 'skillRowStopped'
  | 'skillRowInstructions'
  | 'toolInputLabel'
  | 'toolImageSize'
  | 'toolImageSizeDownscaled'
  | 'toolCommandArguments'
  | 'toolPreparingContent'
  | 'compactionTitle'
  | 'compactionCompleted'
  | 'compactionExpand'
  | 'compactionUnavailable'
  | 'contextInjection'
  | 'contextRecall'
  | 'contextInstrLoaded'
  | 'contextInstrAdded'
  | 'contextInstrUpdated'
  | 'contextInstrRemoved'
  | 'contextCatalogReplaced'
  | 'contextCatalogMore'
  | 'contextSnapshotSupersedes'
  | 'contextRelayFrom'
  | 'contextRecallCounts'
  | 'contextRecallTruncated'
  | 'toolAdded'
  | 'toolRemoved'
  | 'toolsAdded'
  | 'toolsAddedCount'
  | 'toolsChanged'
  | 'toolsRemoved'
  | 'toolsRemovedCount'
  | 'toolsUpdated'
  | 'toolTitleTodo'
  | 'toolTitlePwsh'
  | 'toolTitleAsk'
  | 'askAnswered'
  | 'askSkipped'
  | 'askCancelled'
  | 'askCancelledDetail'
  | 'askInterrupted'
  | 'askInterruptedDetail'
  | 'askWaiting'
  | 'askPanelPrev'
  | 'askPanelNext'
  | 'askPanelMinimize'
  | 'askPanelMaximize'
  | 'askPanelClose'
  | 'askPanelCancel'
  | 'askPanelExpand'
  | 'askPanelCollapse'
  | 'askPanelRecommended'
  | 'askPanelCustomPlaceholder'
  | 'askPanelSkip'
  | 'askPanelSubmit'
  | 'askPanelSubmitting'
  | 'askPanelErrorUnanswered'
  | 'askPanelErrorIncomplete'
  | 'askPanelErrorUnavailable'
  | 'askPanelContinued'
  | 'askPanelCountdown'
  | 'askPanelWaitPaused'
  | 'replyLabel'
  | 'replySkipped'
  | 'replyAnswerLabel'
  | 'detailState'
  | 'detailGoalEmpty'
  | 'detailGoalDisarmed'
  | 'detailGoalActive'
  | 'detailGoalPaused'
  | 'detailGoalBlocked'
  | 'detailGoalComplete'
  | 'detailGoalRounds'
  | 'detailGoalReason'
  | 'detailScheduleCount'
  | 'detailScheduleEmpty'
  | 'detailScheduleDeleted'
  | 'detailScheduleOnce'
  | 'detailScheduleEvery'
  | 'detailDays'
  | 'detailHours'
  | 'detailMinutes'
  | 'detailSeconds'
  | 'detailScheduleDaily'
  | 'detailScheduleWeekly'
  | 'detailScheduleCron'
  | 'detailScheduleWhen'
  | 'detailScheduleFrequency'
  | 'detailScheduleScheduled'
  | 'detailScheduleOverdue'
  | 'detailWeekdayJoin'
  | 'detailWeekday1'
  | 'detailWeekday2'
  | 'detailWeekday3'
  | 'detailWeekday4'
  | 'detailWeekday5'
  | 'detailWeekday6'
  | 'detailWeekday7'
  | 'detailAgentReply'
  | 'detailAgentsCount'
  | 'detailEmpty'
  | 'detailEventNeighbors'
  | 'detailFieldAgent'
  | 'detailFieldAgents'
  | 'detailFieldAvailability'
  | 'detailFieldBestMatch'
  | 'detailFieldCallId'
  | 'detailFieldContent'
  | 'detailFieldContext'
  | 'detailFieldCurrentPackage'
  | 'detailFieldData'
  | 'detailFieldDependencies'
  | 'detailFieldDepth'
  | 'detailFieldDiagnostics'
  | 'detailFieldExitCode'
  | 'detailFieldId'
  | 'detailFieldInputSchema'
  | 'detailFieldJob'
  | 'detailFieldLatestRun'
  | 'detailFieldMessage'
  | 'detailFieldMessageId'
  | 'detailFieldMethods'
  | 'detailFieldModel'
  | 'detailFieldNextPackage'
  | 'detailFieldOutputSchema'
  | 'detailFieldOwner'
  | 'detailFieldPackages'
  | 'detailFieldParent'
  | 'detailFieldPid'
  | 'detailFieldPlatform'
  | 'detailFieldPreviousStatus'
  | 'detailFieldProcessGroup'
  | 'detailFieldProps'
  | 'detailFieldProvider'
  | 'detailFieldReady'
  | 'detailFieldRegistrations'
  | 'detailFieldResult'
  | 'detailFieldRevision'
  | 'detailFieldRole'
  | 'detailFieldRoot'
  | 'detailFieldSeq'
  | 'detailFieldSignal'
  | 'detailFieldSource'
  | 'detailFieldStep'
  | 'detailFieldSurface'
  | 'detailFieldTarget'
  | 'detailFieldTask'
  | 'detailFieldTime'
  | 'detailFieldTurn'
  | 'detailFieldType'
  | 'detailFieldWarnings'
  | 'detailFieldWriteScopes'
  | 'detailJobsCount'
  | 'detailLocation'
  | 'detailLocationsCount'
  | 'detailMatchesCapped'
  | 'detailMatchesCount'
  | 'detailModelsTitle'
  | 'detailMoreInInspect'
  | 'detailNo'
  | 'detailNone'
  | 'detailOutputLines'
  | 'detailOutputTruncated'
  | 'detailPluginsCount'
  | 'detailProvidersCount'
  | 'detailRalphLimit'
  | 'detailRalphReportedBlocker'
  | 'detailRalphReportedComplete'
  | 'detailReceiptAlreadyFinished'
  | 'detailReceiptCancel'
  | 'detailReceiptClosed'
  | 'detailReceiptClosing'
  | 'detailReceiptDelivered'
  | 'detailReceiptInterrupt'
  | 'detailReceiptSignal'
  | 'detailReceiptStarted'
  | 'detailRecordedResult'
  | 'detailReportNextSteps'
  | 'detailStatusAccepted'
  | 'detailStatusCompleted'
  | 'detailStatusDeleted'
  | 'detailStatusExited'
  | 'detailStatusFailed'
  | 'detailStatusIdle'
  | 'detailStatusInactive'
  | 'detailStatusKilled'
  | 'detailStatusProvisioning'
  | 'detailStatusQueued'
  | 'detailStatusReady'
  | 'detailStatusRunning'
  | 'detailTasksCount'
  | 'detailTasksNextPage'
  | 'detailTerminalsCount'
  | 'detailTodoCompleted'
  | 'detailTodoEmpty'
  | 'detailTodoInProgress'
  | 'detailTodoPending'
  | 'detailTraceAncestors'
  | 'detailTraceDerived'
  | 'detailTraceDescendants'
  | 'detailTraceReplacedBy'
  | 'detailTraceReplacementChain'
  | 'detailTraceReplaces'
  | 'detailTraceSources'
  | 'detailWaitChanged'
  | 'detailWaitNoProgress'
  | 'detailWaitTimeout'
  | 'detailWaitTitle'
  | 'detailWorkflowScript'
  | 'detailYes'
  | 'toolTitleInspect'
  | 'toolTitleRunCordis'
  | 'toolTitleStopCordis'
  | 'toolTitleRemoveCordis'
  | 'toolTitleInspectProviders'
  | 'toolTitleQueryRuntime'
  | 'toolTitleInspectPlugins'
  | 'toolTitleCreateGoal'
  | 'toolTitleGetGoal'
  | 'toolTitleUpdateGoal'
  | 'toolTitleCreateSchedule'
  | 'toolTitleListSchedules'
  | 'toolTitleDeleteSchedule'
  | 'toolTitleUpdateSchedule'
  | 'toolTitleWorkflow'
  | 'toolTitleRalph'
  | 'toolTitleReadEvent'
  | 'toolTitleSearchEvents'
  | 'toolTitleTraceEvent'
  | 'toolTitleSearchSessions'
  | 'toolTitleTraceSession'
  | 'toolTitleListModels'
  | 'toolTitleSubagent'
  | 'toolTitleListAgents'
  | 'toolTitleSendMessage'
  | 'toolTitleInterruptAgent'
  | 'toolTitleListJobs'
  | 'toolTitleReadJob'
  | 'toolTitleKillJob'
  | 'toolTitleOpenTerminal'
  | 'toolTitleReadTerminal'
  | 'toolTitleListTerminals'
  | 'toolTitleSignalTerminal'
  | 'toolTitleCloseTerminal'
  | 'toolTitleLsp'
  | 'toolTitleSpawnTeammate'
  | 'toolTitleCreateTeamTask'
  | 'toolTitleGetTeamTask'
  | 'toolTitleUpdateTeamTask'
  | 'toolTitleListTeamTasks'
  | 'toolTitleWaitAgent'
  | 'todoCompleted'
  | 'skillSummary'
  | 'skillSeparator'
  | 'toolOutputLabel'
  | 'rowPreparing'
  | 'rowRunning'
  | 'rowFailed'
  | 'rowStopped'
  | 'commandRunning'
  | 'commandFailed'
  | 'commandDone'
  | 'commandTitle'
  | 'collapseLabel'
  | 'readWindow'
  | 'readCollapseAria'
  | 'readExpandAria'
  | 'readExpandRest'
  | 'searchPaths'
  | 'searchPathsTruncated'
  | 'searchMatches'
  | 'searchMatchesTruncated'
  | 'searchNoResults'
  | 'searchCollapseAria'
  | 'searchExpandAria'
  | 'searchExpandRest'
  | 'webNoResults'
  | 'webSourcesTruncated'
  | 'webHttp'
  | 'webContentTruncated'
  | 'terminalSignal'
  | 'terminalExitCode'
  | 'terminalNoExitCode'
  | 'terminalRunning'
  | 'terminalFailed'
  | 'terminalDone'
  | 'terminalNoOutput'
  | 'terminalCollapseAria'
  | 'terminalExpandAria'
  | 'terminalExpandRest'
  | 'terminalCommandLine'
  | 'terminalSendInput'
  | 'terminalSession'
  | 'codeBlockLabel'
  | 'diffWrapLabel'
  | 'diffUnwrapLabel'
  | 'diffCollapseAria'
  | 'diffExpandAria'
  | 'diffExpandRest'
  | 'sessionArchived'
  | 'sessionHeading'
  | 'changesSingle'
  | 'changesMulti'
  | 'changesBinary'
  | 'changesAll'
  | 'changesCollapse'
  | 'changesOversized'
  | 'diffLoading'
  | 'diffMissing'
  | 'diffError'
  | 'diffBinary'
  | 'diffOversized'
  | 'diffCreated'
  | 'diffDeleted'
  | 'diffUnchanged'
  | 'diffCoarse'
  | 'diffTruncated'
  | 'diffWrap'
  | 'diffNowrap'
  | 'continueBranch'
  | 'forkConfirmTitle'
  | 'forkConfirmText'
  | 'forkConfirmAccept'
  | 'forkWorking'
  | 'forkFailed'
  | 'forkUnavailable'
  | 'deliverRowTitle'
  | 'deliverRowPreparing'
  | 'deliverRowRunning'
  | 'deliverRowOk'
  | 'deliverRowError'
  | 'deliverRowStopped'
  | 'deliverFileLabel'
  | 'deliverPreviewHint'
  | 'deliverReveal'
  | 'deliverPreviewCard'
  | 'deliverAll'
  | 'deliverCollapse'
  | 'deliverExpandAria'
  | 'deliverCollapseAria'
  | 'composerPlaceholder'
  // ── 会话预览：等待审批（官方 ui-approval 的审批卡）──
  | 'approvalWaiting'
  | 'approvalDetailAria'
  | 'approvalEscalation'
  | 'approvalReject'
  | 'approvalAllowOnce'
  // ── 日期时间选择器（DateTimePicker）──
  | 'dtPlaceholder'
  | 'dtStart'
  | 'dtEnd'
  | 'dtToday'
  | 'dtNow'
  | 'dtClear'
  | 'dtHour'
  | 'dtMinute'
  | 'dtSecond'
  | 'dtPrevYear'
  | 'dtPrevMonth'
  | 'dtNextMonth'
  | 'dtNextYear'
  | 'dtInvalidRange'
  // ── 控件内部标签（aria / 占位）──
  | 'fieldClear'
  | 'fieldDecrease'
  | 'fieldIncrease'
  | 'inputUndo'
  | 'inputAction'
  /** 会话里的图片块占位（非 vision 渲染处）。 */
  | 'sessionImage'
  | 'sessionImageOpenNamed'
  | 'sessionImageLoading'
  | 'sessionImageLoadFailed'
  | 'sessionImagePreview'
  | 'sessionImageClosePreview'
  /** 官方样式未命中时的可见提示。 */
  | 'sessionProbeStyle'
  /** 2026-12-10：待办卡能力 absent/invalid 时的可见降级标记（不伪造卡，如实说原因）。 */
  | 'sessionDegradedApproval'
  | 'sessionDegradedQuestions'
  | 'taskbarLabel'
  | 'taskbarCount'
  | 'taskbarEmpty'
  | 'taskbarDone'
  | 'taskbarSucceeded'
  | 'taskbarFailed'
  | 'taskbarActionFailed'

/** 文案函数：`vars` 用于填 `{n}` 这类占位。 */
export type Translate = (key: UtilMessageKey, vars?: Record<string, number | string>) => string

const DICT: Record<Locale, Record<UtilMessageKey, string>> = {
  zh: {
    sessionLoading: '加载会话…',
    sessionFailed: '会话加载失败',
    sessionEmpty: '该会话暂无内容',
    explorerLoading: '加载中…',
    loadingDefault: '数据加载中',
    explorerRoot: '工作区',
    explorerTruncated: '条目过多，已截断',
    explorerEmptyDir: '空目录',
    explorerLevels: '选择层级',
    explorerExpand: '展开',
    explorerCollapse: '收起',
    explorerEnter: '进入',
    explorerRootDir: '根目录',
    explorerRootName: '（工作区根目录）',
    explorerCrumbsAria: '目录路径',
    explorerPickFile: '选择此文件',
    explorerPickDir: '选择',
    explorerPickDirAria: '选择此目录（连带其下所有文件）',
    previewClose: '关闭',
    previewCopyPath: '复制路径',
    previewRefresh: '刷新',
    previewRender: '预览',
    previewSource: '源码',
    previewMdSwitchAria: '切换渲染或源码',
    previewHtmlSwitchAria: '切换渲染或源码',
    previewLoadMore: '加载更多',
    previewTruncated: '内容过大，仅显示前 {n}',
    previewOfficeUnavailable: 'Office 预览不可用',
    previewOfficeNoSession: 'Office 预览不可用（还没有任何会话）',
    previewRenderFailed: '预览渲染失败',
    previewBadPayload: '返回数据不符合预期',
    previewOutside: '路径在工作区之外',
    previewNotFound: '文件不存在',
    previewNotDirectory: '不是文件夹',
    previewNotFile: '暂不支持此类型文件的预览',
    previewTooLarge: '文件过大，无法预览',
    previewNotText: '暂不支持此类型文件的预览',
    previewFailedCode: '加载失败（{code}）',
    mdCopy: '复制',
    mdCopied: '已复制',
    mdCode: '代码',
    mdWrap: '换行',
    mdUnwrap: '取消换行',
    mdFootnotes: '脚注',
    cardToggle: '展开/收起',
    tableEmpty: '暂无数据',
    tableLoading: '正在加载…',
    tableLoadingMore: '加载中…',
    tableNoMore: '没有更多数据',
    paginationAria: '分页',
    paginationPrev: '上一页',
    paginationNext: '下一页',
    paginationPage: '第 {n} 页',
    paginationTotal: '第 {from}-{to} 条，共 {total} 条',
    paginationTotalZero: '共 0 条',
    paginationPageSizeOption: '{n} 条/页',
    paginationPageSizeAria: '每页条数',
    modalClose: '关闭',
    dockClose: '关闭面板',
    dockResize: '拖动调整宽度',
    dockCollapse: '收起面板',
    dockExpand: '展开面板',
    backToTop: '回到顶部',
    quickToolbarAria: '快捷工具栏',
    errorRetry: '重试',
    confirm: '确定',
    cancel: '取消',
    dialogOk: '知道了',
    pickerPlaceholder: '请选择',
    pickerClear: '不选',
    pickerEmpty: '暂无可选',
    pickerNoMatch: '无匹配项',
    pickerSearch: '搜索…',
    pickerSelected: '已选 {n} 项',
    pickerMaxReached: '最多选 {n} 项',
    pickerDegraded: '候选可能不完整',
    pickerMore: '显示更多',
    modelProvider: '供应商',
    modelModel: '模型',
    modelDefault: '默认模型',
    workspaceAll: '所有工作区',
    relNow: '刚刚',
    relInJustNow: '即将',
    relInMinutes: '{n} 分钟后',
    relInHours: '{n} 小时后',
    relInDays: '{n} 天后',
    relInMonths: '{n} 个月后',
    relInYears: '{n} 年后',
    relJustNow: '刚刚',
    relMinutesAgo: '{n} 分钟前',
    relHoursAgo: '{n} 小时前',
    relDaysAgo: '{n} 天前',
    relWeeksAgo: '{n} 周前',
    relMonthsAgo: '{n} 个月前',
    relYearsAgo: '{n} 年前',
    codeCopy: '复制',
    codeCopied: '已复制',
    sessionUnknownKind: '未支持的节点类型：',
    sessionLoadOlder: '加载更早',
    chatLoadingOlder: '正在加载',
    chatProcessingOlder: '正在处理',
    chatRetryOlder: '重新加载',
    chatHistoryStart: '已到会话开头',
    sessionProcess: '过程',
    triggerRequest: '收到执行请求',
    triggerContinuation: '已请求继续生成',
    triggerGoal: '继续执行目标',
    triggerAgent: '收到任务消息',
    triggerTeam: '收到团队消息',
    triggerSubagent: '子任务状态更新',
    triggerSubagentCompleted: '子智能体已完成任务',
    triggerSubagentAborted: '子智能体任务已停止',
    triggerSubagentError: '子智能体执行失败',
    triggerSubagentMaxTokens: '子智能体已达 token 上限',
    triggerSubagentRefusal: '子智能体拒绝执行',
    triggerSubagentUnknown: '子智能体异常结束',
    triggerGithub: '收到 GitHub 事件',
    triggerWebhook: '收到外部事件',
    triggerSchedule: '自动化任务',
    triggerJob: '后台任务状态更新',
    triggerPlugin: '插件状态更新',
    triggerExplanation: '这条通知触发了本轮回复。',
    turnProcessTook: '已完成，用时 ',
    turnProcessWorked: '已完成',
    turnProcessFailed: '处理失败',
    turnStopped: '已停止',
    chatDeepDiving: '深度求索中',
    chatDeepDivingFor: '深度求索中，用时 {duration} ···',
    reasoningRunning: '运行中',
    jsonTruncated: '… 已截断，共 {total} 字符',
    referenceSummary: '引用会话 · {labels}',
    referenceSeparator: '、',
    thinkLabel: '思考',
    durationSecondUnit: '秒',
    durationMinuteUnit: '分',
    durationHourUnit: '小时',
    durationMilliseconds: '{milliseconds}毫秒',
    retryActive: '正在重试模型请求',
    retryCancelled: '模型请求重试已取消',
    retryStarted: '已重试模型请求',
    retryScheduled: '等待重试模型请求',
    retryStatus: '{label}（{retry}/{maximum}） · {seconds}s',
    retryDelay: '重试延迟：',
    retryFailure: '失败原因：',
    turnErrorTitle: '本轮运行失败',
    accountStopped: '任务已停止',
    maxTokensTitle: '已达到输出 token 上限',
    maxTokensHint: '回答被截断，已有输出保留在对话中。发送“继续”可让模型接着输出。',
    failureInterrupted: 'DSH 进程在本轮完成前退出（例如被强制结束、崩溃或关闭超时），重新启动后本轮已中止。未完成的工具调用结果未知。',
    failureAuth: 'API 密钥无效',
    failureQuota: '当前请求的额度已用尽',
    failureAccountSignedOut: '任务已因退出 DeepSeek 登录而停止。',
    failureAccountSignInRequired: '请先登录 DeepSeek，并确认请求地址支持账号认证。',
    clockDate: '{m}月{d}日',
    clockDateYear: '{y}年{m}月{d}日',
    copyLabel: '复制',
    copiedLabel: '已复制',
    branchLabel: '在新对话中分支',
    branchUnavailableLabel: '只读会话记录不可分支',
    turnUsageTitle: '本轮用量',
    turnUsageModel: '提供方 / 模型',
    turnUsageCacheHit: '缓存命中',
    turnUsageInput: '未缓存输入',
    turnUsageCacheRead: '缓存读取',
    turnUsageCacheWrite: '缓存写入',
    turnUsageOutput: '输出',
    turnUsageReasoning: '（其中推理 {tokens}）',
    turnUsageConsumed: '用量 {total}',
    turnUsageCount: '{count} tok',
    numberThousand: '{value}K',
    numberMillion: '{value}M',
    numberGroupSeparator: ',',
    stepProcessDoneThinking: '已完成分析',
    stepProcessDoneRead: '已读取文件',
    stepProcessDoneReadImage: '已读取图片',
    stepProcessDoneWrite: '已写入文件',
    stepProcessDoneSearch: '已搜索代码',
    stepProcessDoneEdit: '修改了文件',
    stepProcessDoneCommands: '执行了命令',
    stepProcessDoneCode: '运行了代码',
    stepProcessDoneWebSearch: '已搜索网页',
    stepProcessDoneWebFetch: '已访问网页',
    stepProcessDoneSubagents: '已协调子智能体',
    stepProcessDonePlan: '更新了计划',
    stepProcessDoneQuestions: '向用户提出了问题',
    stepProcessDoneTools: '已调用工具',
    stepProcessJoinTwo: '{first}并{second}',
    stepProcessComma: '，',
    stepProcessSharedPrefix: '已',
    stepProcessMore: '{title}等',
    toolTitleRead: '读取',
    toolTitleReadImage: '读取图片',
    toolTitleGrep: '搜索文件内容',
    toolTitleGlob: '查找文件',
    toolTitleBash: '运行命令',
    toolTitleWrite: '写入',
    toolTitleEdit: '编辑',
    toolTitleCode: '代码',
    toolTitleWebSearch: '网页搜索',
    toolTitleWebFetch: '网页获取',
    toolTitleGeneric: '工具调用',
    toolTitleSearch: '搜索',
    skillRowTitle: '加载技能',
    skillRowPreparing: '准备加载技能',
    skillRowRunning: '正在加载 skill',
    skillRowFailed: 'skill 加载失败',
    skillRowStopped: 'skill 加载已中止',
    skillRowInstructions: '说明',
    toolInputLabel: '输入',
    toolImageSize: '{width}x{height}px，{bytes}',
    toolImageSizeDownscaled: '{width}x{height}px（由 {originalWidth}x{originalHeight}px 缩小），{bytes}',
    toolCommandArguments: '命令参数',
    toolPreparingContent: '{kilobytes} KB',
    compactionTitle: '上下文已压缩',
    toolTitleTodo: '更新任务清单',
    toolTitlePwsh: '运行命令',
    toolTitleAsk: '提问',
    askAnswered: '{answered}/{total} 已回答',
    askSkipped: '未回答',
    askCancelled: '已取消',
    askCancelledDetail: '本轮已取消，未提交回答',
    askInterrupted: '已中断',
    askInterruptedDetail: '本轮已中断，未提交回答',
    askWaiting: '等待回答',
    // 待答题面板（官方 ui-user-questions QuestionComposer 的 zh 词表逐字对齐）
    askPanelPrev: '上一题',
    askPanelNext: '下一题',
    askPanelMinimize: '收起问题卡片',
    askPanelMaximize: '展开问题卡片',
    askPanelClose: '收起问题面板，可从工具调用重新打开',
    askPanelCancel: '放弃整组问题',
    askPanelExpand: '展开',
    askPanelCollapse: '收起',
    askPanelRecommended: '推荐',
    askPanelCustomPlaceholder: '输入你的答案',
    askPanelSkip: '跳过',
    askPanelSubmit: '提交',
    askPanelSubmitting: '提交中…',
    askPanelErrorUnanswered: '请选择一个选项或填写自定义答案。',
    askPanelErrorIncomplete: '请先完成这道问题。',
    askPanelErrorUnavailable: '当前无法提交，请稍候再试。',
    askPanelContinued: '已继续工作，仍可回答',
    askPanelCountdown: '{seconds} 秒后继续工作',
    askPanelWaitPaused: '已暂停 · 剩余 {seconds} 秒',
    // 已作答气泡（官方 QuestionReplyView 的 question 词表逐字对齐）
    replyLabel: '问题与回答',
    replySkipped: '已跳过',
    replyAnswerLabel: '回答：',
    detailState: '状态',
    detailGoalEmpty: '没有目标',
    detailGoalDisarmed: '等待继续',
    detailGoalActive: '进行中',
    detailGoalPaused: '已暂停',
    detailGoalBlocked: '受阻',
    detailGoalComplete: '已完成',
    detailGoalRounds: '执行轮次',
    detailGoalReason: '受阻原因',
    detailScheduleCount: '{count} 个定时任务',
    detailScheduleEmpty: '没有定时任务',
    detailScheduleDeleted: '已删除',
    detailScheduleOnce: '单次',
    detailScheduleEvery: '每 {interval}',
    detailDays: '{count} 天',
    detailHours: '{count} 小时',
    detailMinutes: '{count} 分钟',
    detailSeconds: '{count} 秒',
    detailScheduleDaily: '每天 {time}（{zone}）',
    detailScheduleWeekly: '每周 {days} {time}（{zone}）',
    detailScheduleCron: 'Cron {expression}（{zone}）',
    detailScheduleWhen: '计划时间',
    detailScheduleFrequency: '重复',
    detailScheduleScheduled: '等待触发',
    detailScheduleOverdue: '已到期，等待会话恢复',
    detailWeekdayJoin: '、',
    detailWeekday1: '周一',
    detailWeekday2: '周二',
    detailWeekday3: '周三',
    detailWeekday4: '周四',
    detailWeekday5: '周五',
    detailWeekday6: '周六',
    detailWeekday7: '周日',
    detailAgentReply: "智能体回复",
    detailAgentsCount: "{count} 个智能体",
    detailEmpty: "暂无结果",
    detailEventNeighbors: "前后事件",
    detailFieldAgent: "智能体 ID",
    detailFieldAgents: "启动智能体数",
    detailFieldAvailability: "可用状态",
    detailFieldBestMatch: "最相关事件",
    detailFieldCallId: "调用 ID",
    detailFieldContent: "内容",
    detailFieldContext: "上下文",
    detailFieldCurrentPackage: "当前包",
    detailFieldData: "数据",
    detailFieldDependencies: "前置任务",
    detailFieldDepth: "层级",
    detailFieldDiagnostics: "诊断",
    detailFieldExitCode: "退出码",
    detailFieldId: "ID",
    detailFieldInputSchema: "输入 Schema",
    detailFieldJob: "任务 ID",
    detailFieldLatestRun: "最近运行",
    detailFieldMessage: "消息",
    detailFieldMessageId: "消息 ID",
    detailFieldMethods: "方法",
    detailFieldModel: "模型",
    detailFieldNextPackage: "待运行的包",
    detailFieldOutputSchema: "输出 Schema",
    detailFieldOwner: "负责人",
    detailFieldPackages: "版本包",
    detailFieldParent: "父级",
    detailFieldPid: "进程 ID",
    detailFieldPlatform: "平台",
    detailFieldPreviousStatus: "中断前状态",
    detailFieldProcessGroup: "进程组",
    detailFieldProps: "属性",
    detailFieldProvider: "提供方",
    detailFieldReady: "可开始",
    detailFieldRegistrations: "注册项",
    detailFieldResult: "结果",
    detailFieldRevision: "版本",
    detailFieldRole: "角色",
    detailFieldRoot: "根节点",
    detailFieldSeq: "事件序号",
    detailFieldSignal: "信号",
    detailFieldSource: "来源",
    detailFieldStep: "步骤",
    detailFieldSurface: "记录状态",
    detailFieldTarget: "目标事件",
    detailFieldTask: "任务内容",
    detailFieldTime: "时间",
    detailFieldTurn: "轮次",
    detailFieldType: "类型",
    detailFieldWarnings: "提示",
    detailFieldWriteScopes: "文件范围",
    detailJobsCount: "{count} 个后台任务",
    detailLocation: "第 {line} 行，第 {column} 列",
    detailLocationsCount: "{count} 个位置",
    detailMatchesCapped: "已达到结果上限，可缩小搜索范围",
    detailMatchesCount: "{count} 条匹配",
    detailModelsTitle: "可用模型",
    detailMoreInInspect: "另有 {count} 项，可在「查看」中读取",
    detailNo: "否",
    detailNone: "无",
    detailOutputLines: "第 {begin}–{end} 行，共 {total} 行",
    detailOutputTruncated: "输出已截断",
    detailPluginsCount: "{count} 个动态插件",
    detailProvidersCount: "{count} 个检查提供方",
    detailRalphLimit: "已达到轮次上限",
    detailRalphReportedBlocker: "智能体报告受阻",
    detailRalphReportedComplete: "智能体报告完成",
    detailReceiptAlreadyFinished: "任务已结束",
    detailReceiptCancel: "已请求取消",
    detailReceiptClosed: "已关闭",
    detailReceiptClosing: "关闭中",
    detailReceiptDelivered: "消息已送达",
    detailReceiptInterrupt: "已请求中断",
    detailReceiptSignal: "信号已发送",
    detailReceiptStarted: "已启动",
    detailRecordedResult: "调用结果",
    detailReportNextSteps: "待完成事项",
    detailStatusAccepted: "已接收",
    detailStatusCompleted: "已完成",
    detailStatusDeleted: "已删除",
    detailStatusExited: "已退出",
    detailStatusFailed: "失败",
    detailStatusIdle: "空闲",
    detailStatusInactive: "未运行",
    detailStatusKilled: "已取消",
    detailStatusProvisioning: "准备中",
    detailStatusQueued: "已入队",
    detailStatusReady: "就绪",
    detailStatusRunning: "运行中",
    detailTasksCount: "{count} 个团队任务",
    detailTasksNextPage: "后面还有任务；下一页位置为 {cursor}",
    detailTerminalsCount: "{count} 个终端",
    detailTodoCompleted: "已完成",
    detailTodoEmpty: "任务清单为空",
    detailTodoInProgress: "进行中",
    detailTodoPending: "待处理",
    detailTraceAncestors: "祖先会话",
    detailTraceDerived: "派生事件",
    detailTraceDescendants: "后代会话",
    detailTraceReplacedBy: "被替换为",
    detailTraceReplacementChain: "替换链",
    detailTraceReplaces: "替换的事件",
    detailTraceSources: "引用来源",
    detailWaitChanged: "检测到变化",
    detailWaitNoProgress: "没有正在运行的子智能体",
    detailWaitTimeout: "等待超时",
    detailWaitTitle: "子智能体状态",
    detailWorkflowScript: "工作流脚本",
    detailYes: "是",
    toolTitleInspect: '查询 Cordis 环境',
    toolTitleRunCordis: '运行 Cordis 插件',
    toolTitleStopCordis: '停止 Cordis 插件',
    toolTitleRemoveCordis: '移除 Cordis 插件',
    toolTitleInspectProviders: '检查提供方',
    toolTitleQueryRuntime: '查询运行时',
    toolTitleInspectPlugins: '检查动态插件',
    toolTitleCreateGoal: '创建目标',
    toolTitleGetGoal: '查看目标',
    toolTitleUpdateGoal: '更新目标',
    toolTitleCreateSchedule: '创建定时任务',
    toolTitleListSchedules: '查看定时任务',
    toolTitleDeleteSchedule: '删除定时任务',
    toolTitleUpdateSchedule: '修改定时任务',
    toolTitleWorkflow: '运行工作流',
    toolTitleRalph: '运行循环工作流',
    toolTitleReadEvent: '读取事件',
    toolTitleSearchEvents: '搜索事件',
    toolTitleTraceEvent: '追踪事件',
    toolTitleSearchSessions: '搜索会话',
    toolTitleTraceSession: '追踪会话',
    toolTitleListModels: '查看可用模型',
    toolTitleSubagent: '创建子智能体',
    toolTitleListAgents: '查看子智能体',
    toolTitleSendMessage: '发送消息',
    toolTitleInterruptAgent: '中断智能体',
    toolTitleListJobs: '查看后台任务',
    toolTitleReadJob: '读取任务输出',
    toolTitleKillJob: '取消后台任务',
    toolTitleOpenTerminal: '创建终端',
    toolTitleReadTerminal: '读取终端',
    toolTitleListTerminals: '查看终端',
    toolTitleSignalTerminal: '发送终端信号',
    toolTitleCloseTerminal: '关闭终端',
    toolTitleLsp: '查询代码符号',
    toolTitleSpawnTeammate: '创建队友',
    toolTitleCreateTeamTask: '创建团队任务',
    toolTitleGetTeamTask: '读取团队任务',
    toolTitleUpdateTeamTask: '更新团队任务',
    toolTitleListTeamTasks: '查看团队任务',
    toolTitleWaitAgent: '等待子智能体',
    todoCompleted: '已完成 {done}/{total}',
    skillSummary: '技能 · {names}',
    skillSeparator: '、',
    compactionCompleted: '已压缩 {items} 条历史记录（约 {tokens} tokens）',
    compactionExpand: '点击查看压缩摘要',
    compactionUnavailable: '压缩摘要不可用',
    contextInjection: '上下文注入',
    contextRecall: '跨会话召回',
    contextInstrLoaded: '已载入',
    contextInstrAdded: '已新增',
    contextInstrUpdated: '已更新',
    contextInstrRemoved: '已移除',
    contextCatalogReplaced: '替换目录',
    contextCatalogMore: '…还有 {count} 条',
    contextSnapshotSupersedes: '取代先前的快照',
    contextRelayFrom: '来自会话 {session}',
    contextRecallCounts: '保留 {retained} 条 · 省略 {omitted} 条',
    contextRecallTruncated: '已截断',
    toolAdded: '已添加工具：{name}',
    toolRemoved: '已移除工具：{name}',
    toolsAdded: '新增：{names}',
    toolsAddedCount: '新增 {count} 个',
    toolsChanged: '新增 {added} 个，移除 {removed} 个',
    toolsRemoved: '移除：{names}',
    toolsRemovedCount: '移除 {count} 个',
    toolsUpdated: '工具已更新',
    toolOutputLabel: '输出',
    rowPreparing: '正在准备调用',
    rowRunning: '运行中',
    rowFailed: '失败',
    rowStopped: '已停止',
    commandRunning: '执行中…',
    commandFailed: '指令失败',
    commandDone: '已完成',
    commandTitle: '指令',
    collapseLabel: '收起',
    readWindow: '显示 {shown} / {total} 行',
    readCollapseAria: '收起内容',
    readExpandAria: '展开其余 {count} 行',
    readExpandRest: '… 其余 {count} 行',
    searchPaths: '{shown} 个路径',
    searchPathsTruncated: '显示 {shown} / 共 {total} 个路径',
    searchMatches: '{shown} 处匹配 · {files} 个文件',
    searchMatchesTruncated: '显示 {shown} / 共 {total} 处匹配 · {files} 个文件',
    searchNoResults: '无结果',
    searchCollapseAria: '收起结果',
    searchExpandAria: '展开其余 {count} 行结果',
    searchExpandRest: '… 其余 {count} 行',
    webNoResults: '未找到结果',
    webSourcesTruncated: '来源列表已截断',
    webHttp: 'HTTP',
    webContentTruncated: '内容已截断',
    terminalSignal: '信号 {signal}',
    terminalExitCode: '退出码 {code}',
    terminalNoExitCode: '未正常退出',
    terminalRunning: '运行中',
    terminalFailed: '失败',
    terminalDone: '已完成',
    terminalNoOutput: '无输出',
    terminalCollapseAria: '收起输出',
    terminalExpandAria: '展开其余 {n} 行输出',
    terminalExpandRest: '… 其余 {n} 行',
    terminalCommandLine: '第 {n} 行',
    terminalSendInput: '（发送输入）',
    terminalSession: '终端 {sessionId}',
    codeBlockLabel: '代码块',
    diffWrapLabel: '自动换行',
    diffUnwrapLabel: '取消换行',
    diffCollapseAria: '收起差异',
    diffExpandAria: '展开其余 {count} 行差异',
    diffExpandRest: '… 其余 {count} 行',
    sessionArchived: '已归档',
    sessionHeading: '会话预览',
    changesSingle: '已编辑 {name}',
    changesMulti: '已编辑 {count} 个文件',
    changesBinary: '二进制文件',
    changesAll: '全部 {count} 个文件',
    changesCollapse: '收起',
    changesOversized: '文件过大',
    // ── 单文件改动预览（官方 ui-deliverables diff.* 词典逐条对应）──
    diffLoading: '正在读取改动…',
    diffMissing: '这轮改动的内容已不可用',
    diffError: '无法读取改动',
    diffBinary: '二进制文件，无法显示改动',
    diffOversized: '文件过大，无法显示改动',
    diffCreated: '本轮新建的文件',
    diffDeleted: '本轮删除的文件',
    diffUnchanged: '两侧内容相同',
    diffCoarse: '逐行对比超时，按整个文件替换显示',
    diffTruncated: '只显示前 {count} 行',
    diffWrap: '自动换行',
    diffNowrap: '取消换行',
    continueBranch: '继续对话',
    forkConfirmTitle: '开分支继续对话',
    forkConfirmText: '是否需要基于此会话开一个新分支继续对话？原会话保持只读留档，新分支复制本会话内容并可继续对话。',
    forkConfirmAccept: '开分支并跳转',
    forkWorking: '正在开分支…',
    forkFailed: '开分支失败：{error}',
    forkUnavailable: '开分支能力未就位：调用方没有提供 forkSession，无法继续对话。',
    deliverRowTitle: '交付文件',
    deliverRowPreparing: '准备交付',
    deliverRowRunning: '正在交付',
    deliverRowOk: '已交付',
    deliverRowError: '交付失败',
    deliverRowStopped: '已中断',
    deliverFileLabel: '文件',
    deliverPreviewHint: '预览',
    deliverReveal: '在文件夹中显示',
    deliverPreviewCard: '预览 {name}',
    deliverAll: '全部 {count} 个文件',
    deliverCollapse: '收起',
    deliverExpandAria: '展开全部 {count} 个交付文件',
    deliverCollapseAria: '收起交付文件列表',
    composerPlaceholder: '继续说点什么…',
    approvalWaiting: '等待审批',
    approvalDetailAria: '审批详情',
    approvalEscalation: '工具 {toolName} 请求越权执行',
    approvalReject: '拒绝',
    approvalAllowOnce: '允许一次',
    dtPlaceholder: '请选择日期时间',
    dtStart: '开始',
    dtEnd: '结束',
    dtToday: '今天',
    dtNow: '现在',
    dtClear: '清除',
    dtHour: '时',
    dtMinute: '分',
    dtSecond: '秒',
    dtPrevYear: '上一年',
    dtPrevMonth: '上一月',
    dtNextMonth: '下一月',
    dtNextYear: '下一年',
    dtInvalidRange: '结束时间早于开始时间',
    fieldClear: '清空',
    fieldDecrease: '减少',
    fieldIncrease: '增加',
    inputUndo: '撤销',
    inputAction: '操作',
    sessionImage: '[图片]',
    sessionImageOpenNamed: '{label}，点击查看原图',
    sessionImageLoading: '图片加载中…',
    sessionImageLoadFailed: '图片加载失败，点击重试',
    sessionImagePreview: '原图预览',
    sessionImageClosePreview: '关闭原图预览',
    sessionProbeStyle: '官方样式未命中（当前为自绘回退）',
    sessionDegradedApproval: '审批状态未接入（该会话此刻的审批信息不可用）',
    sessionDegradedQuestions: '待答状态未接入（题卡仅能只读）',
    taskbarLabel: '后台任务',
    taskbarCount: '{n} 个运行中',
    taskbarEmpty: '暂无后台任务',
    taskbarDone: '已完成',
    taskbarSucceeded: '成功',
    taskbarFailed: '失败',
    taskbarActionFailed: '这条任务的操作已失效，可能是发起它的页面已刷新或关闭',
  },
  en: {
    sessionLoading: 'Loading session…',
    sessionFailed: 'Failed to load session',
    sessionEmpty: 'No content in this session',
    explorerLoading: 'Loading…',
    loadingDefault: 'Loading',
    explorerRoot: 'Workspace',
    explorerTruncated: 'Too many entries, truncated',
    explorerEmptyDir: 'Empty folder',
    explorerLevels: 'Jump to level',
    explorerExpand: 'Expand',
    explorerCollapse: 'Collapse',
    explorerEnter: 'Open',
    explorerRootDir: 'Root',
    explorerRootName: '(workspace root)',
    explorerCrumbsAria: 'Breadcrumb',
    explorerPickFile: 'Pick this file',
    explorerPickDir: 'Select',
    explorerPickDirAria: 'Pick this folder (with everything under it)',
    previewClose: 'Close',
    previewCopyPath: 'Copy path',
    previewRefresh: 'Refresh',
    previewRender: 'Preview',
    previewSource: 'Source',
    previewMdSwitchAria: 'Toggle render or source',
    previewHtmlSwitchAria: 'Toggle render or source',
    previewLoadMore: 'Load more',
    previewTruncated: 'Content too large, showing first {n}',
    previewOfficeUnavailable: 'Office preview unavailable',
    previewOfficeNoSession: 'Office preview unavailable (no session yet)',
    previewRenderFailed: 'Failed to render preview',
    previewBadPayload: 'Unexpected response payload',
    previewOutside: 'Path is outside the workspace',
    previewNotFound: 'File not found',
    previewNotDirectory: 'Not a folder',
    previewNotFile: 'Preview not supported for this file type',
    previewTooLarge: 'File too large to preview',
    previewNotText: 'Preview not supported for this file type',
    previewFailedCode: 'Failed to load ({code})',
    mdCopy: 'Copy',
    mdCopied: 'Copied',
    mdCode: 'Code',
    mdWrap: 'Wrap',
    mdUnwrap: 'Unwrap',
    mdFootnotes: 'Footnotes',
    cardToggle: 'Expand/Collapse',
    tableEmpty: 'No data',
    tableLoading: 'Loading…',
    tableLoadingMore: 'Loading more…',
    tableNoMore: 'No more data',
    paginationAria: 'Pagination',
    paginationPrev: 'Previous',
    paginationNext: 'Next',
    paginationPage: 'Page {n}',
    paginationTotal: '{from}-{to} of {total}',
    paginationTotalZero: '0 items',
    paginationPageSizeOption: '{n} / page',
    paginationPageSizeAria: 'Rows per page',
    modalClose: 'Close',
    dockClose: 'Close panel',
    dockResize: 'Drag to resize',
    dockCollapse: 'Collapse panel',
    dockExpand: 'Expand panel',
    backToTop: 'Back to top',
    quickToolbarAria: 'Quick toolbar',
    errorRetry: 'Retry',
    confirm: 'Confirm',
    cancel: 'Cancel',
    dialogOk: 'OK',
    pickerPlaceholder: 'Select…',
    pickerClear: 'None',
    pickerEmpty: 'No options',
    pickerNoMatch: 'No match',
    pickerSearch: 'Search…',
    pickerSelected: '{n} selected',
    pickerMaxReached: 'Up to {n}',
    pickerDegraded: 'List may be incomplete',
    pickerMore: 'Show more',
    modelProvider: 'Provider',
    modelModel: 'Model',
    modelDefault: 'Default model',
    workspaceAll: 'All workspaces',
    relNow: 'just now',
    relInJustNow: 'soon',
    relInMinutes: 'in {n}m',
    relInHours: 'in {n}h',
    relInDays: 'in {n}d',
    relInMonths: 'in {n}mo',
    relInYears: 'in {n}y',
    relJustNow: 'just now',
    relMinutesAgo: '{n}m ago',
    relHoursAgo: '{n}h ago',
    relDaysAgo: '{n}d ago',
    relWeeksAgo: '{n}w ago',
    relMonthsAgo: '{n}mo ago',
    relYearsAgo: '{n}y ago',
    codeCopy: 'Copy',
    codeCopied: 'Copied',
    sessionUnknownKind: 'Unsupported node kind: ',
    sessionLoadOlder: 'Load earlier',
    chatLoadingOlder: 'Loading earlier',
    chatProcessingOlder: 'Processing',
    chatRetryOlder: 'Retry loading',
    chatHistoryStart: 'Start of conversation',
    sessionProcess: 'Process',
    triggerRequest: 'Execution requested',
    triggerContinuation: 'Requested to continue generation',
    triggerGoal: 'Continuing goal',
    triggerAgent: 'Task message received',
    triggerTeam: 'Team message received',
    triggerSubagent: 'Subtask status updated',
    triggerSubagentCompleted: 'Subagent run completed',
    triggerSubagentAborted: 'Subagent run stopped',
    triggerSubagentError: 'Subagent run failed',
    triggerSubagentMaxTokens: 'Subagent reached the token limit',
    triggerSubagentRefusal: 'Subagent declined the task',
    triggerSubagentUnknown: 'Subagent run ended unexpectedly',
    triggerGithub: 'GitHub event received',
    triggerWebhook: 'External event received',
    triggerSchedule: 'Automation task',
    triggerJob: 'Background task updated',
    triggerPlugin: 'Plugin status updated',
    triggerExplanation: 'This notification triggered this response.',
    turnProcessTook: 'Completed in ',
    turnProcessWorked: 'Completed',
    turnProcessFailed: 'Failed',
    turnStopped: 'Stopped',
    chatDeepDiving: 'Thinking',
    chatDeepDivingFor: 'Deep diving for {duration} ···',
    reasoningRunning: 'Running',
    jsonTruncated: '… truncated, {total} characters total',
    referenceSummary: 'Referenced session · {labels}',
    referenceSeparator: ', ',
    thinkLabel: 'Think',
    durationSecondUnit: 's',
    durationMinuteUnit: 'm ',
    durationHourUnit: 'h ',
    durationMilliseconds: '{milliseconds}ms',
    retryActive: 'Retrying model request',
    retryCancelled: 'Model request retry cancelled',
    retryStarted: 'Retried model request',
    retryScheduled: 'Waiting to retry model request',
    retryStatus: '{label} ({retry}/{maximum}) · {seconds}s',
    retryDelay: 'Retry delay: ',
    retryFailure: 'Failure reason: ',
    turnErrorTitle: 'This turn failed',
    accountStopped: 'Task stopped',
    maxTokensTitle: 'Output token limit reached',
    maxTokensHint: 'The reply was cut off; earlier output is preserved in the conversation. Send "continue" to let the model resume.',
    failureInterrupted: 'The DSH process exited before this turn finished (for example, it was killed, crashed, or timed out while shutting down), so the turn was closed when DSH restarted. Unfinished tool calls have unknown outcomes.',
    failureAuth: 'API key is invalid',
    failureQuota: 'Request quota exhausted.',
    failureAccountSignedOut: 'Stopped because you signed out of DeepSeek.',
    failureAccountSignInRequired: 'Sign in to DeepSeek and ensure the request destination supports account authentication.',
    clockDate: '{m}/{d}',
    clockDateYear: '{y}/{m}/{d}',
    copyLabel: 'Copy',
    copiedLabel: 'Copied',
    branchLabel: 'Branch into a new conversation',
    branchUnavailableLabel: 'A read-only transcript cannot be branched',
    turnUsageTitle: 'Turn usage',
    turnUsageModel: 'Provider / model',
    turnUsageCacheHit: 'Cache hit',
    turnUsageInput: 'Uncached input',
    turnUsageCacheRead: 'Cached input',
    turnUsageCacheWrite: 'Cache write',
    turnUsageOutput: 'Output',
    turnUsageReasoning: ' ({tokens} reasoning)',
    turnUsageConsumed: 'Usage {total}',
    turnUsageCount: '{count} tok',
    numberThousand: '{value}K',
    numberMillion: '{value}M',
    numberGroupSeparator: ',',
    stepProcessDoneThinking: 'Analysis completed',
    stepProcessDoneRead: 'Read files',
    stepProcessDoneReadImage: 'Read images',
    stepProcessDoneWrite: 'Wrote files',
    stepProcessDoneSearch: 'Searched code',
    stepProcessDoneEdit: 'Edited files',
    stepProcessDoneCommands: 'Ran commands',
    stepProcessDoneCode: 'Ran code',
    stepProcessDoneWebSearch: 'Searched the web',
    stepProcessDoneWebFetch: 'Fetched web pages',
    stepProcessDoneSubagents: 'Coordinated subagents',
    stepProcessDonePlan: 'Updated the plan',
    stepProcessDoneQuestions: 'Asked you questions',
    stepProcessDoneTools: 'Called tools',
    stepProcessJoinTwo: '{first} and {second}',
    stepProcessComma: ', ',
    stepProcessSharedPrefix: '',
    stepProcessMore: '{title}, etc.',
    toolTitleRead: 'Read',
    toolTitleReadImage: 'Read image',
    toolTitleGrep: 'Grep',
    toolTitleGlob: 'Glob',
    toolTitleBash: 'Bash',
    toolTitleWrite: 'Write',
    toolTitleEdit: 'Edit',
    toolTitleCode: 'Code',
    toolTitleWebSearch: 'Search',
    toolTitleWebFetch: 'Fetch',
    toolTitleGeneric: 'Tool call',
    toolTitleSearch: 'Search',
    skillRowTitle: 'Skill',
    skillRowPreparing: 'Preparing to load a skill',
    skillRowRunning: 'Loading skill',
    skillRowFailed: 'Skill load failed',
    skillRowStopped: 'Skill load stopped',
    skillRowInstructions: 'Instructions',
    toolInputLabel: 'IN',
    toolImageSize: '{width}x{height}px, {bytes}',
    toolImageSizeDownscaled: '{width}x{height}px (downscaled from {originalWidth}x{originalHeight}px), {bytes}',
    toolCommandArguments: 'Command arguments',
    toolPreparingContent: '{kilobytes} KB',
    compactionTitle: 'Context compacted',
    toolTitleTodo: 'Update to-do list',
    toolTitlePwsh: 'Pwsh',
    toolTitleAsk: 'Ask question',
    askAnswered: '{answered}/{total} answered',
    askSkipped: 'Not answered',
    askCancelled: 'cancelled',
    askCancelledDetail: 'This question set was cancelled before answers were submitted.',
    askInterrupted: 'interrupted',
    askInterruptedDetail: 'This question set was interrupted before answers were submitted.',
    askWaiting: 'waiting',
    askPanelPrev: 'Previous question',
    askPanelNext: 'Next question',
    askPanelMinimize: 'Collapse question card',
    askPanelMaximize: 'Expand question card',
    askPanelClose: 'Close the panel — reopen it from the tool call',
    askPanelCancel: 'Dismiss all questions',
    askPanelExpand: 'Expand',
    askPanelCollapse: 'Collapse',
    askPanelRecommended: 'Recommended',
    askPanelCustomPlaceholder: 'Type your answer',
    askPanelSkip: 'Skip',
    askPanelSubmit: 'Submit',
    askPanelSubmitting: 'Submitting…',
    askPanelErrorUnanswered: 'Choose an option or type a custom answer.',
    askPanelErrorIncomplete: 'Finish this question first.',
    askPanelErrorUnavailable: 'Cannot submit right now; try again shortly.',
    askPanelContinued: 'continued; still answerable',
    askPanelCountdown: 'continues in {seconds}s',
    askPanelWaitPaused: 'paused · {seconds}s left',
    replyLabel: 'Questions and answers',
    replySkipped: 'Skipped',
    replyAnswerLabel: 'Answer: ',
    detailState: 'Status',
    detailGoalEmpty: 'No goal',
    detailGoalDisarmed: 'Awaiting continuation',
    detailGoalActive: 'Active',
    detailGoalPaused: 'Paused',
    detailGoalBlocked: 'Blocked',
    detailGoalComplete: 'Completed',
    detailGoalRounds: 'Rounds',
    detailGoalReason: 'Blocker',
    detailScheduleCount: '{count} reminders',
    detailScheduleEmpty: 'No reminders',
    detailScheduleDeleted: 'Deleted',
    detailScheduleOnce: 'Once',
    detailScheduleEvery: 'Every {interval}',
    detailDays: '{count} d',
    detailHours: '{count} h',
    detailMinutes: '{count} min',
    detailSeconds: '{count} s',
    detailScheduleDaily: 'Every day at {time} ({zone})',
    detailScheduleWeekly: 'Weekly on {days} at {time} ({zone})',
    detailScheduleCron: 'Cron {expression} ({zone})',
    detailScheduleWhen: 'Scheduled for',
    detailScheduleFrequency: 'Repeat',
    detailScheduleScheduled: 'Scheduled',
    detailScheduleOverdue: 'Overdue, awaiting session resume',
    detailWeekdayJoin: ',',
    detailWeekday1: 'Mon',
    detailWeekday2: 'Tue',
    detailWeekday3: 'Wed',
    detailWeekday4: 'Thu',
    detailWeekday5: 'Fri',
    detailWeekday6: 'Sat',
    detailWeekday7: 'Sun',
    detailAgentReply: "Agent response",
    detailAgentsCount: "{count} agents",
    detailEmpty: "No results",
    detailEventNeighbors: "Surrounding events",
    detailFieldAgent: "Agent ID",
    detailFieldAgents: "Agents started",
    detailFieldAvailability: "Availability",
    detailFieldBestMatch: "Best match",
    detailFieldCallId: "Call ID",
    detailFieldContent: "Content",
    detailFieldContext: "Context",
    detailFieldCurrentPackage: "Current package",
    detailFieldData: "Data",
    detailFieldDependencies: "Dependencies",
    detailFieldDepth: "Depth",
    detailFieldDiagnostics: "Diagnostics",
    detailFieldExitCode: "Exit code",
    detailFieldId: "ID",
    detailFieldInputSchema: "Input schema",
    detailFieldJob: "Job ID",
    detailFieldLatestRun: "Latest run",
    detailFieldMessage: "Message",
    detailFieldMessageId: "Message ID",
    detailFieldMethods: "Methods",
    detailFieldModel: "Model",
    detailFieldNextPackage: "Next package",
    detailFieldOutputSchema: "Output schema",
    detailFieldOwner: "Owner",
    detailFieldPackages: "Packages",
    detailFieldParent: "Parent",
    detailFieldPid: "Process ID",
    detailFieldPlatform: "Platform",
    detailFieldPreviousStatus: "Previous status",
    detailFieldProcessGroup: "Process group",
    detailFieldProps: "Props",
    detailFieldProvider: "Provider",
    detailFieldReady: "Ready",
    detailFieldRegistrations: "Registrations",
    detailFieldResult: "Result",
    detailFieldRevision: "Revision",
    detailFieldRole: "Role",
    detailFieldRoot: "Root",
    detailFieldSeq: "Event sequence",
    detailFieldSignal: "Signal",
    detailFieldSource: "Source",
    detailFieldStep: "Step",
    detailFieldSurface: "Record status",
    detailFieldTarget: "Target event",
    detailFieldTask: "Task",
    detailFieldTime: "Time",
    detailFieldTurn: "Turn",
    detailFieldType: "Type",
    detailFieldWarnings: "Warnings",
    detailFieldWriteScopes: "Write scopes",
    detailJobsCount: "{count} background jobs",
    detailLocation: "Line {line}, column {column}",
    detailLocationsCount: "{count} locations",
    detailMatchesCapped: "Result limit reached; narrow the search for more",
    detailMatchesCount: "{count} matches",
    detailModelsTitle: "Available models",
    detailMoreInInspect: "{count} more items available in Inspect",
    detailNo: "No",
    detailNone: "None",
    detailOutputLines: "Lines {begin}–{end} of {total}",
    detailOutputTruncated: "Output truncated",
    detailPluginsCount: "{count} dynamic plugins",
    detailProvidersCount: "{count} inspect providers",
    detailRalphLimit: "Round limit reached",
    detailRalphReportedBlocker: "Worker reported a blocker",
    detailRalphReportedComplete: "Worker reported completion",
    detailReceiptAlreadyFinished: "Already finished",
    detailReceiptCancel: "Cancellation requested",
    detailReceiptClosed: "Closed",
    detailReceiptClosing: "Closing",
    detailReceiptDelivered: "Message delivered",
    detailReceiptInterrupt: "Interrupt requested",
    detailReceiptSignal: "Signal delivered",
    detailReceiptStarted: "Started",
    detailRecordedResult: "Recorded result",
    detailReportNextSteps: "Remaining work",
    detailStatusAccepted: "Accepted",
    detailStatusCompleted: "Completed",
    detailStatusDeleted: "Deleted",
    detailStatusExited: "Exited",
    detailStatusFailed: "Failed",
    detailStatusIdle: "Idle",
    detailStatusInactive: "Inactive",
    detailStatusKilled: "Cancelled",
    detailStatusProvisioning: "Provisioning",
    detailStatusQueued: "Queued",
    detailStatusReady: "Ready",
    detailStatusRunning: "Running",
    detailTasksCount: "{count} team tasks",
    detailTasksNextPage: "More tasks available; next cursor is {cursor}",
    detailTerminalsCount: "{count} terminals",
    detailTodoCompleted: "Completed",
    detailTodoEmpty: "The to-do list is empty",
    detailTodoInProgress: "In progress",
    detailTodoPending: "Pending",
    detailTraceAncestors: "Ancestor sessions",
    detailTraceDerived: "Derived events",
    detailTraceDescendants: "Descendant sessions",
    detailTraceReplacedBy: "Replaced by",
    detailTraceReplacementChain: "Replacement chain",
    detailTraceReplaces: "Replaced events",
    detailTraceSources: "Source events",
    detailWaitChanged: "Change detected",
    detailWaitNoProgress: "No active subagents",
    detailWaitTimeout: "Wait timed out",
    detailWaitTitle: "Subagent activity",
    detailWorkflowScript: "Workflow script",
    detailYes: "Yes",
    toolTitleInspect: 'Query Cordis environment',
    toolTitleRunCordis: 'Run Cordis Plugin',
    toolTitleStopCordis: 'Stop Cordis Plugin',
    toolTitleRemoveCordis: 'Remove Cordis Plugin',
    toolTitleInspectProviders: 'Inspect providers',
    toolTitleQueryRuntime: 'Query runtime',
    toolTitleInspectPlugins: 'Inspect plugins',
    toolTitleCreateGoal: 'Create goal',
    toolTitleGetGoal: 'View goal',
    toolTitleUpdateGoal: 'Update goal',
    toolTitleCreateSchedule: 'Create reminder',
    toolTitleListSchedules: 'List reminders',
    toolTitleDeleteSchedule: 'Delete reminder',
    toolTitleUpdateSchedule: 'Update reminder',
    toolTitleWorkflow: 'Run workflow',
    toolTitleRalph: 'Run ralph loop',
    toolTitleReadEvent: 'Read event',
    toolTitleSearchEvents: 'Search events',
    toolTitleTraceEvent: 'Trace event',
    toolTitleSearchSessions: 'Search sessions',
    toolTitleTraceSession: 'Trace session',
    toolTitleListModels: 'List models',
    toolTitleSubagent: 'Create subagent',
    toolTitleListAgents: 'List subagents',
    toolTitleSendMessage: 'Send message',
    toolTitleInterruptAgent: 'Interrupt agent',
    toolTitleListJobs: 'List background jobs',
    toolTitleReadJob: 'Read job output',
    toolTitleKillJob: 'Cancel background job',
    toolTitleOpenTerminal: 'Open terminal',
    toolTitleReadTerminal: 'Read terminal',
    toolTitleListTerminals: 'List terminals',
    toolTitleSignalTerminal: 'Signal terminal',
    toolTitleCloseTerminal: 'Close terminal',
    toolTitleLsp: 'Query code symbols',
    toolTitleSpawnTeammate: 'Create teammate',
    toolTitleCreateTeamTask: 'Create team task',
    toolTitleGetTeamTask: 'Read team task',
    toolTitleUpdateTeamTask: 'Update team task',
    toolTitleListTeamTasks: 'List team tasks',
    toolTitleWaitAgent: 'Wait for subagent',
    todoCompleted: '{done}/{total} done',
    skillSummary: 'Skills · {names}',
    skillSeparator: ', ',
    compactionCompleted: 'Compacted {items} history items (~{tokens} tokens)',
    compactionExpand: 'Click to view the compaction summary',
    compactionUnavailable: 'Compaction summary unavailable',
    contextInjection: 'Context injection',
    contextRecall: 'Cross-session recall',
    contextInstrLoaded: 'loaded',
    contextInstrAdded: 'added',
    contextInstrUpdated: 'updated',
    contextInstrRemoved: 'removed',
    contextCatalogReplaced: 'Replacement catalog',
    contextCatalogMore: '… {count} more',
    contextSnapshotSupersedes: 'Supersedes earlier snapshots',
    contextRelayFrom: 'From session {session}',
    contextRecallCounts: '{retained} kept · {omitted} omitted',
    contextRecallTruncated: 'truncated',
    toolAdded: 'Added tool: {name}',
    toolRemoved: 'Removed tool: {name}',
    toolsAdded: 'Added: {names}',
    toolsAddedCount: '{count} added',
    toolsChanged: '{added} added, {removed} removed',
    toolsRemoved: 'Removed: {names}',
    toolsRemovedCount: '{count} removed',
    toolsUpdated: 'Tools updated',
    toolOutputLabel: 'OUT',
    rowPreparing: 'Preparing tool call',
    rowRunning: 'Running',
    rowFailed: 'Failed',
    rowStopped: 'Stopped',
    commandRunning: 'Running…',
    commandFailed: 'Command failed',
    commandDone: 'Completed',
    commandTitle: 'Command',
    collapseLabel: 'Collapse',
    readWindow: 'Showing {shown} of {total} lines',
    readCollapseAria: 'Collapse content',
    readExpandAria: 'Expand {count} more lines',
    readExpandRest: '… {count} more lines',
    searchPaths: '{shown} paths',
    searchPathsTruncated: 'Showing {shown} of {total} paths',
    searchMatches: '{shown} matches · {files} files',
    searchMatchesTruncated: 'Showing {shown} of {total} matches · {files} files',
    searchNoResults: 'No results',
    searchCollapseAria: 'Collapse results',
    searchExpandAria: 'Expand {count} more result lines',
    searchExpandRest: '… {count} more lines',
    webNoResults: 'No results found',
    webSourcesTruncated: 'Source list truncated',
    webHttp: 'HTTP',
    webContentTruncated: 'Content truncated',
    terminalSignal: 'signal {signal}',
    terminalExitCode: 'exit code {code}',
    terminalNoExitCode: 'no exit code',
    terminalRunning: 'Running',
    terminalFailed: 'Failed',
    terminalDone: 'Done',
    terminalNoOutput: 'No output',
    terminalCollapseAria: 'Collapse output',
    terminalExpandAria: 'Expand the remaining {n} output lines',
    terminalExpandRest: '… {n} more lines',
    terminalCommandLine: 'line {n}',
    terminalSendInput: '(send input)',
    terminalSession: 'Terminal {sessionId}',
    codeBlockLabel: 'Code',
    diffWrapLabel: 'Wrap lines',
    diffUnwrapLabel: 'Unwrap lines',
    diffCollapseAria: 'Collapse diff',
    diffExpandAria: 'Expand {count} more diff lines',
    diffExpandRest: '… {count} more lines',
    sessionArchived: 'Archived',
    sessionHeading: 'Session preview',
    changesSingle: 'Edited {name}',
    changesMulti: 'Edited {count} files',
    changesBinary: 'Binary file',
    changesAll: 'All {count} files',
    changesCollapse: 'Collapse',
    changesOversized: 'File too large',
    diffLoading: 'Reading changes…',
    diffMissing: 'The contents of this turn’s changes are no longer available',
    diffError: 'Could not read the changes',
    diffBinary: 'Binary file; changes cannot be shown',
    diffOversized: 'File too large; changes cannot be shown',
    diffCreated: 'Created in this turn',
    diffDeleted: 'Deleted in this turn',
    diffUnchanged: 'Both sides hold the same lines',
    diffCoarse: 'Line comparison timed out; shown as a whole-file replacement',
    diffTruncated: 'Showing the first {count} lines',
    diffWrap: 'Wrap lines',
    diffNowrap: 'No wrap',
    continueBranch: 'Continue conversation',
    forkConfirmTitle: 'Fork to continue',
    forkConfirmText: 'Start a new branch from this session to continue the conversation? The original stays read-only; the branch copies this conversation and can continue.',
    forkConfirmAccept: 'Fork & open',
    forkWorking: 'Forking…',
    forkFailed: 'Fork failed: {error}',
    forkUnavailable: 'Fork capability unavailable: the caller did not provide forkSession, so this conversation cannot be continued.',
    deliverRowTitle: 'Present files',
    deliverRowPreparing: 'Preparing deliverables',
    deliverRowRunning: 'Delivering',
    deliverRowOk: 'Delivered',
    deliverRowError: 'Delivery failed',
    deliverRowStopped: 'Interrupted',
    deliverFileLabel: 'File',
    deliverPreviewHint: 'Preview',
    deliverReveal: 'Show in folder',
    deliverPreviewCard: 'Preview {name}',
    deliverAll: 'All {count} files',
    deliverCollapse: 'Collapse',
    deliverExpandAria: 'Expand all {count} delivered files',
    deliverCollapseAria: 'Collapse the delivered-files list',
    composerPlaceholder: 'Say something to continue…',
    approvalWaiting: 'Waiting for approval',
    approvalDetailAria: 'Approval details',
    approvalEscalation: 'Tool {toolName} requests privileged execution',
    approvalReject: 'Reject',
    approvalAllowOnce: 'Allow once',
    dtPlaceholder: 'Date & time',
    dtStart: 'Start',
    dtEnd: 'End',
    dtToday: 'Today',
    dtNow: 'Now',
    dtClear: 'Clear',
    dtHour: 'h',
    dtMinute: 'm',
    dtSecond: 's',
    dtPrevYear: 'Previous year',
    dtPrevMonth: 'Previous month',
    dtNextMonth: 'Next month',
    dtNextYear: 'Next year',
    dtInvalidRange: 'End is before start',
    fieldClear: 'Clear',
    fieldDecrease: 'Decrease',
    fieldIncrease: 'Increase',
    inputUndo: 'Undo',
    inputAction: 'Action',
    sessionImage: '[Image]',
    sessionImageOpenNamed: '{label}, click to view original',
    sessionImageLoading: 'Loading image…',
    sessionImageLoadFailed: 'Image failed to load; click to retry',
    sessionImagePreview: 'Original image preview',
    sessionImageClosePreview: 'Close original image preview',
    sessionProbeStyle: 'Official styles not matched (using the self-drawn fallback)',
    sessionDegradedApproval: 'Approval status unavailable (no live approval data for this session)',
    sessionDegradedQuestions: 'Pending-question status unavailable (question panel is read-only)',
    taskbarLabel: 'Background tasks',
    taskbarCount: '{n} running',
    taskbarEmpty: 'No background tasks',
    taskbarDone: 'Done',
    taskbarSucceeded: 'Succeeded',
    taskbarFailed: 'Failed',
    taskbarActionFailed: 'That action is no longer available — the page that started the task was refreshed or closed',
  },
}

/** 手动覆盖（`setLocale`）；不覆盖就跟随宿主语言。 */
let override: Locale | null = null

/**
 * 宿主当前语言。官方 `@deepseek-ai/dsh-client-locale` 把生效语言写进 `<html lang>`
 * （zh → `zh-CN`，其余按语言 id），切语言时同步改写 ⇒ 这里读它即可，插件不必自己接 locale 服务。
 * 非浏览器环境（Node 自检）没有 document，回落 'zh'。
 */
function hostLocale(): Locale {
  if (typeof document === 'undefined') return 'zh'
  const tag = document.documentElement.lang !== '' ? document.documentElement.lang : navigator.language
  if (tag === undefined || tag === '') return 'zh'
  return tag.toLowerCase().startsWith('zh') ? 'zh' : 'en'
}

/** 手动指定语言；传 `null` 恢复跟随宿主（测试 / 非宿主环境用）。 */
export function setLocale(locale: Locale | null): void {
  override = locale
}

export function getLocale(): Locale {
  return override ?? hostLocale()
}

/** 用内置字典翻译一个 key；未知 key 直接回退 key 本身（不抛、不空白）。 */
export function t(key: UtilMessageKey, vars?: Record<string, number | string>): string {
  const template = DICT[getLocale()][key] ?? DICT.zh[key] ?? key
  if (vars === undefined) return template
  return template.replace(/\{(\w+)\}/g, (whole, name: string): string => {
    const value = vars[name]
    return value === undefined ? whole : String(value)
  })
}
