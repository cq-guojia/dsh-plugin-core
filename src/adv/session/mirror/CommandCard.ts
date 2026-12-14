// 命令卡镜像（0.2.x 对齐官方 GenericCommandCard.tsx；0.3.0 官方改由 CommandStatusRow + 原语渲染）：
//   · 行标题 = 裸命令名 node.name，缺席兜底 t('commandTitle')（官方 command.title = 指令 / Command）。
//   · 摘要 = outcome 落定 text：未决(outcome===null) = t('commandRunning')（执行中…）；
//     已决无 text 按 kind 取 t('commandFailed')（指令失败）/ t('commandDone')（已完成）。**不用 args**。
//   · state = running(未决) / error(outcome.kind==='error') / ok；running/error 各挂一个 visually-hidden 读屏状态词。
//   · 展开体仅当 outcome.text 含换行（多行）才可展开；展开体 = 原文 pre-wrap。
//   · 分隔符 = 2×2 小圆点；错误态 summary/body 用 error 色。
// 0.3.0 起本卡用 DisclosureRow 原语自带类名；仅读屏 visually-hidden 仍复用 ToolRow 同名官方类。
// 沿用「不写自绘兜底」口径（用户 2026-10-23 定）：取不到官方类退化为空类、裸结构不白屏。
import { Fragment, createElement as h, useCallback, useState, type ReactNode } from 'react'
import { DisclosureRow, IconApiOutlineRegular, TextShimmer } from '../../../ui/official.js'
import { officialClass } from '../official-classes.js'
import type { Translate } from '../../../utils/i18n.js'

/** 官方 CommandNode（conversation-nodes/command.ts / records.d.ts）：斜杠命令生命周期节点。 */
export interface CommandNodeFace {
  readonly name?: string | null
  readonly args?: string | null
  readonly outcome?: { readonly kind?: string; readonly text?: string } | null
}

type CommandRowState = 'running' | 'ok' | 'error'

// 0.3.0：官方删了 GenericCommandCard.module.css，整卡改由 CommandStatusRow + primitives
// DisclosureRow 渲染；本仓原先经 gcc() 取的 root/leading/title/separator/summary/body 全部
// 取不到值（officialClass 返回 null→''）。删掉这些空挂，改用 DisclosureRow 原语自带类名（1:1）。

/** 官方 stateOf：未决 = running；outcome.kind==='error' = error；否则 ok。 */
function stateOf(outcome: CommandNodeFace['outcome']): CommandRowState {
  if (outcome === null || outcome === undefined) return 'running'
  return outcome.kind === 'error' ? 'error' : 'ok'
}

/** 命令卡（官方 GenericCommandCard 镜像）：裸命令名 + 落定摘要 + 多行输出可展开。 */
export function CommandCard(props: {
  /** 官方 CommandNode（name/args/outcome）。 */
  node: CommandNodeFace
  t: Translate
  /** 未决态运行文案；缺省用 t('commandRunning')（官方 command.running）。 */
  runningSummary?: string
}): ReactNode {
  const { node, t, runningSummary } = props
  const [expanded, setExpanded] = useState(false)
  const outcome = node.outcome ?? null
  const text = outcome?.text
  const summary = outcome === null
    ? runningSummary ?? t('commandRunning')
    : text ?? (outcome.kind === 'error' ? t('commandFailed') : t('commandDone'))
  const title = node.name ?? t('commandTitle')
  const state = stateOf(outcome)
  const running = state === 'running'
  // 官方：仅多行 text 才给展开体（单行摘要已够，不出 chevron）。
  const body = text?.includes('\n') === true ? text : null
  const open = expanded && body !== null
  const toggle = useCallback(() => { setExpanded((value) => !value) }, [])
  // 读屏 visually-hidden：复用 ToolRow 同名工具类（既有，非新写兜底）。
  const hidden = officialClass('ToolRow', 'visuallyHidden') ?? ''
  return h('div', { 'data-state': state },
    // 官方 a11y：running/error 的读屏状态词（visually-hidden，不占可见空间）。
    state === 'running'
      ? h('span', { className: hidden }, t('rowRunning'))
      : state === 'error'
        ? h('span', { className: hidden }, t('rowFailed'))
        : null,
    h(DisclosureRow, {
      icon: h(IconApiOutlineRegular, { size: 14 }),
      title,
      running,
      open,
      expandable: body !== null,
      expandOnRowClick: true,
      keepContentWhenOpen: true,
      onToggle: toggle,
      collapsedContent: h(Fragment, null,
        h('span', { 'aria-hidden': true }),
        h('span', {
          'data-error': state === 'error' || undefined,
        }, h(TextShimmer, { active: running }, summary)),
      ),
      children: open && body !== null
        ? h('div', {
            'data-error': state === 'error' || undefined,
          }, body)
        : undefined,
    }),
  )
}
