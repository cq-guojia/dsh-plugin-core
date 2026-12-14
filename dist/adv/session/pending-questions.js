import { capabilityAbsent, capabilityInvalid, capabilityReady, createRuntimeDegradation, } from './faces.js';
/**
 * 从 chat 快照直接读「还没结算的 ask_user_question 调用」——投影缺席或暂时为空时的等价来源。
 * 官方 tool 卡就是这么判 pending 的（`model.state === 'running'`，ui-tool lib/client.js:2369），
 * 问题与选项都记在调用参数里，所以卡片能连选项一起画。
 * @param order - chat 快照的节点键顺序。
 * @param read - 按 key 读节点。
 * @returns 最后一组未结算的提问；没有则 null。
 */
export function pendingQuestionsFromNodes(order, read) {
    const started = new Map();
    const ended = new Set();
    for (const key of order) {
        const node = read(key);
        if (node === undefined || node.kind !== 'tool-call')
            continue;
        const root = node.data?.root;
        if (typeof root !== 'object' || root === null)
            continue;
        const call = root;
        if (typeof call.callId !== 'string' || call.callId === '')
            continue;
        if (call.phase === 'end') {
            ended.add(call.callId);
            continue;
        }
        if (call.phase !== 'start' || call.name !== 'ask_user_question' || typeof call.argsRaw !== 'string')
            continue;
        started.set(call.callId, { argsRaw: call.argsRaw });
    }
    let pending = null;
    for (const [callId, { argsRaw }] of started) {
        if (ended.has(callId))
            continue;
        const questions = questionsOf(argsRaw);
        if (questions === null)
            continue;
        pending = { callId, state: 'open', questions };
    }
    return pending;
}
/** 官方 toolArgumentsSchema 的子集：questions[].options[] 用 `multi_select` 拼法（dsh-user-questions :113-129）。 */
function questionsOf(argsRaw) {
    let parsed;
    try {
        parsed = JSON.parse(argsRaw);
    }
    catch {
        return null;
    }
    if (typeof parsed !== 'object' || parsed === null)
        return null;
    const raw = parsed.questions;
    if (!Array.isArray(raw) || raw.length === 0)
        return null;
    const items = [];
    for (const entry of raw) {
        if (typeof entry !== 'object' || entry === null)
            continue;
        const q = entry;
        if (typeof q.id !== 'string' || typeof q.question !== 'string')
            continue;
        const options = Array.isArray(q.options)
            ? q.options.flatMap((option) => {
                if (typeof option !== 'object' || option === null)
                    return [];
                const o = option;
                return typeof o.label === 'string'
                    ? [{ label: o.label, ...(typeof o.description === 'string' ? { description: o.description } : {}) }]
                    : [];
            })
            : undefined;
        items.push({
            id: q.id,
            question: q.question,
            ...(typeof q.header === 'string' ? { header: q.header } : {}),
            ...(typeof q.detail === 'string' ? { detail: q.detail } : {}),
            ...(options === undefined || options.length === 0 ? {} : { options }),
            ...(q.multi_select === true || q.multiSelect === true ? { multiSelect: true } : {}),
        });
    }
    return items.length === 0 ? null : items;
}
function errText(err) {
    return err instanceof Error ? err.message : String(err);
}
export function openPendingQuestions(projections, options = {}) {
    const face = projections?.faceOf?.('userQuestions');
    if (face === undefined || face === null || typeof face.getSnapshot !== 'function' || typeof face.subscribe !== 'function') {
        return capabilityAbsent('session.projections has no userQuestions surface');
    }
    // 首拍无条件验形状：primitive（字符串 / 数字）同样是契约漂移，不能跳过成正常空态。
    let first;
    try {
        first = face.getSnapshot();
    }
    catch (err) {
        return capabilityInvalid('userQuestions getSnapshot() threw', { error: errText(err) });
    }
    const firstParsed = parseActive(first);
    if (firstParsed.kind === 'invalid') {
        return capabilityInvalid('userQuestions snapshot shape is invalid', firstParsed.observed);
    }
    const degradation = createRuntimeDegradation(options.onRuntimeIssue);
    // 投影每次 publish 都换引用；缓存映射结果，React 的 getSnapshot 才稳定。
    let raw;
    let mapped = null;
    let primed = false;
    const read = () => {
        let next;
        try {
            next = face.getSnapshot();
        }
        catch (err) {
            degradation.mark('userQuestions getSnapshot() threw after ready', { error: errText(err) });
            return mapped;
        }
        if (primed && next === raw)
            return mapped;
        primed = true;
        raw = next;
        const parsed = parseActive(next);
        if (parsed.kind === 'invalid') {
            degradation.mark('userQuestions snapshot shape drifted after ready', parsed.observed);
            mapped = null;
            return mapped;
        }
        mapped = parsed.value;
        return mapped;
    };
    const subscribe = options.subscribe ?? ((onChange) => face.subscribe(onChange));
    return capabilityReady({ getSnapshot: read, subscribe }, degradation);
}
/** 形状校验后取第一条 active（官方的 active 行必须 questions 非空、callId 非空）。 */
function parseActive(view) {
    if (view === undefined || view === null)
        return { kind: 'value', value: null };
    if (typeof view !== 'object')
        return { kind: 'invalid', observed: { type: typeof view } };
    const record = view;
    // 投影的 wire 视图是 `{ active, settled }`（dsh-user-questions lib/index.js:288-291 `wire.view = state => state.questions`）；
    // 若拿到的是未 map 的 state（`{ inheritedEventCount, timed, questions:{ active, settled } }`）也认。
    const active = Array.isArray(record.active)
        ? record.active
        : typeof record.questions === 'object' && record.questions !== null
            ? record.questions.active
            : undefined;
    if (Array.isArray(active)) {
        for (const row of active) {
            const parsed = questionSet(row);
            if (parsed !== null)
                return { kind: 'value', value: parsed };
            // 有 callId 说明这是官方 active 行；缺字段 / 形状错是契约漂移，不能静默跳过当没题。
            if (typeof row === 'object' && row !== null && typeof row.callId === 'string') {
                const record = row;
                return {
                    kind: 'invalid',
                    observed: { type: 'object', keys: Object.keys(record).slice(0, 12), state: typeof record.state, questions: typeof record.questions },
                };
            }
        }
        return { kind: 'value', value: null };
    }
    // 官方自己用 `projected?.active ?? []`（ui-user-questions src/client/index.ts:317）⇒
    // undefined / 空对象 / 只有 settled = 「此刻没题」，不是契约漂移。只有**出现了已知字段但形状不对**
    // （active 存在却不是数组、questions 存在却不是对象）才是 invalid；否则会把正常空态误报成降级。
    // settled 不算：官方 wire 视图 { active, settled } 里只有 settled 没 active = 没待答题，正常空态。
    const known = ['active', 'questions'].filter(k => k in record);
    if (known.length === 0)
        return { kind: 'value', value: null };
    return { kind: 'invalid', observed: { type: typeof view, keys: Object.keys(record).slice(0, 12), known } };
}
/**
 * 官方 `QuestionComposer.parseRecommendedLabel`：把选项标签里的「(推荐) / (recommended)」尾缀
 * 拆出来做徽标，作答值仍用原标签。
 * @param label - 选项原始标签。
 * @returns 展示用标签 + 是否推荐。
 */
export function parseRecommendedLabel(label) {
    const suffix = /\s*(?:\((?:recommended|推荐)\)|（(?:recommended|推荐)）)\s*$/i;
    return suffix.test(label)
        ? { label: label.replace(suffix, ''), recommended: true }
        : { label, recommended: false };
}
/**
 * 官方 `recommendedOptions`：单选取「标记了推荐的第一项」，多选取全部推荐项（隐式草稿）。
 * @param question - 一道题。
 * @returns 该题默认勾选的标签。
 */
export function recommendedOptions(question) {
    const labels = (question.options ?? []).map(option => option.label);
    const candidates = question.multiSelect === true ? labels : labels.slice(0, 1);
    return candidates.filter(label => parseRecommendedLabel(label).recommended);
}
/**
 * 由活体载体推出面板的作答入参。**作答与关闭钮是两件事**：两种 `dismissal` 官方都给关闭钮，
 * 只是语义不同 —— `hide`（有 callId）= 收起面板、可从工具调用重开；`cancel`（无 callId）= 放弃整组问题。
 * 所以这里永远给 `answer`，`dismiss` 只要载体有就给，语义交给 `dismissal` 区分。
 * @param live - 活体载体；undefined = 载体缺席 ⇒ 返回空对象，面板走只读。
 */
export function questionPanelWiring(live) {
    if (live === undefined)
        return {};
    // 原型方法（内部读 this）一律包一层经对象调用 —— answer/dismiss/snapshot/subscribe 全同，
    // 不只 dismiss。2026-12-10 契约重做：原先 subscribe/snapshot 直接传引用，官方载体是 class
    // 实例时丢 this；subscribe 返回值还可能是非函数，包一层统一兜成 noop，避免卸载时崩。
    return {
        answer: async (answers) => { await live.answer({ answers }); },
        ...(typeof live.subscribe !== 'function' ? {} : {
            subscribeCard: (listener) => {
                // live.subscribe 已验是函数，这里再取值一次防止载体中途换实现。
                const subscribe = live.subscribe;
                if (typeof subscribe !== 'function')
                    return () => { };
                const dispose = subscribe.call(live, listener);
                return typeof dispose === 'function' ? dispose : () => { };
            },
        }),
        readCard: () => live.snapshot(),
        dismissal: live.dismissal,
        ...(live.dismiss === undefined ? {} : { dismiss: () => live.dismiss?.() }),
    };
}
export function openLiveQuestion(uiSession, sessionId, options = {}) {
    let status;
    try {
        status = uiSession?.sessionStatus;
    }
    catch (err) {
        // 0.3.0 的 sessionStatus 是 Cordis 子服务：调用方 inject 没声明全名时 getter 抛，
        // 这里收成 invalid（带实测错误），不让异常冒到 openSessionView / 槽位渲染。
        return capabilityInvalid('uiSession.sessionStatus getter threw (missing uiSession.sessionStatus in inject)', { error: errText(err) });
    }
    if (status === undefined || typeof status.getSnapshot !== 'function' || typeof status.subscribe !== 'function') {
        return capabilityAbsent('uiSession.sessionStatus has no getSnapshot/subscribe surface');
    }
    let initial;
    try {
        initial = status.getSnapshot();
    }
    catch (err) {
        return capabilityInvalid('uiSession.sessionStatus.getSnapshot() threw', { error: errText(err) });
    }
    if (typeof initial?.get !== 'function') {
        return capabilityInvalid('uiSession.sessionStatus.getSnapshot() is not Map-like (no .get)', {
            type: initial === null ? 'null' : typeof initial,
        });
    }
    const initialInteraction = interactionOfLive(initial, sessionId);
    if (initialInteraction.ok === false) {
        return capabilityInvalid('uiSession.sessionStatus.get(sessionId) threw', { error: errText(initialInteraction.error) });
    }
    const initialFace = questionFace(initialInteraction.value);
    if (initialFace.kind === 'invalid') {
        return capabilityInvalid('uiSession.sessionStatus pendingInteraction[question] shape is invalid', initialFace.observed);
    }
    const degradation = createRuntimeDegradation(options.onRuntimeIssue);
    const read = () => {
        let snap;
        try {
            snap = status.getSnapshot();
        }
        catch (err) {
            degradation.mark('uiSession.sessionStatus.getSnapshot() threw after ready', { error: errText(err) });
            return undefined;
        }
        if (typeof snap?.get !== 'function') {
            degradation.mark('uiSession.sessionStatus.getSnapshot() is not Map-like after ready', {
                type: snap === null ? 'null' : typeof snap,
            });
            return undefined;
        }
        const interaction = interactionOfLive(snap, sessionId);
        if (interaction.ok === false) {
            degradation.mark('uiSession.sessionStatus.get(sessionId) threw after ready', { error: errText(interaction.error) });
            return undefined;
        }
        const result = questionFace(interaction.value);
        if (result.kind === 'invalid') {
            degradation.mark('uiSession.sessionStatus pendingInteraction[question] shape drifted after ready', result.observed);
            return undefined;
        }
        return result.kind === 'value' ? result.value : undefined;
    };
    const subscribe = options.subscribe ?? ((onChange) => status.subscribe(onChange));
    return capabilityReady({ getSnapshot: read, subscribe }, degradation);
}
function interactionOfLive(snap, sessionId) {
    try {
        const map = snap;
        return { ok: true, value: map.get(sessionId)?.pendingInteraction };
    }
    catch (err) {
        return { ok: false, error: err };
    }
}
/** 只认题卡域（`kind === 'question'`）且真能作答的载体；计划审阅走自己的呈现，这里不当题卡。 */
function questionFace(value) {
    if (value === undefined || value === null)
        return { kind: 'none' };
    if (typeof value !== 'object')
        return { kind: 'invalid', observed: { type: typeof value } };
    const record = value;
    if (record.kind !== 'question')
        return { kind: 'none' };
    const issues = {};
    if (typeof record.key !== 'string')
        issues.key = typeof record.key;
    if (!Array.isArray(record.questions))
        issues.questions = typeof record.questions;
    else if (record.questions.length === 0)
        issues.questions = 'empty-array';
    if (typeof record.answer !== 'function')
        issues.answer = typeof record.answer;
    if (typeof record.snapshot !== 'function')
        issues.snapshot = typeof record.snapshot;
    // subscribe 是可选面，但一旦给了就必须是函数：QuestionPanel 会调它，非函数会在 useEffect 里抛。
    if (record.subscribe !== undefined && typeof record.subscribe !== 'function')
        issues.subscribe = typeof record.subscribe;
    if (Object.keys(issues).length > 0) {
        return { kind: 'invalid', observed: { type: 'object', keys: Object.keys(record).slice(0, 12), issues } };
    }
    return { kind: 'value', value: value };
}
function questionSet(row) {
    if (typeof row !== 'object' || row === null)
        return null;
    const record = row;
    if (typeof record.callId !== 'string' || record.callId === '')
        return null;
    const state = record.state === 'continued' ? 'continued' : record.state === 'open' ? 'open' : undefined;
    if (state === undefined || !Array.isArray(record.questions) || record.questions.length === 0)
        return null;
    const questions = [];
    for (const item of record.questions) {
        if (typeof item !== 'object' || item === null)
            return null;
        const q = item;
        if (typeof q.id !== 'string' || typeof q.question !== 'string')
            return null;
        const options = Array.isArray(q.options)
            ? q.options.flatMap((option) => {
                if (typeof option !== 'object' || option === null)
                    return [];
                const o = option;
                return typeof o.label === 'string'
                    ? [{ label: o.label, ...(typeof o.description === 'string' ? { description: o.description } : {}) }]
                    : [];
            })
            : undefined;
        questions.push({
            id: q.id,
            question: q.question,
            ...(typeof q.header === 'string' ? { header: q.header } : {}),
            ...(typeof q.detail === 'string' ? { detail: q.detail } : {}),
            ...(options === undefined || options.length === 0 ? {} : { options }),
            ...(q.multiSelect === true ? { multiSelect: true } : {}),
        });
    }
    return { callId: record.callId, state, questions };
}
//# sourceMappingURL=pending-questions.js.map