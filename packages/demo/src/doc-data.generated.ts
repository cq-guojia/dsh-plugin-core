// 本文件由 scripts/gen-docs.mjs 自动生成，请勿手改。来源：docs/**/*.doc.ts（按 section.id 扁平聚合）
export const docData = {
  "help-index": {
    "id": "help-index",
    "heading": {
      "zh": "按你要做的事挑一份",
      "en": "Pick the one you need"
    },
    "prose": [
      {
        "zh": "本索引只回答「读哪一份」。按你要做的事挑一行，跳过去读完就能写代码。",
        "en": "This index answers one question: which document to read. Pick the row matching your task."
      },
      {
        "zh": "索引与接入样例在 `docs/guides/`，各子包的 API 参考在 `docs/api/`：`<主题>.md` 给人读，同目录的 `.doc.ts` 是真源。改内容请改真源后重跑 `node scripts/gen-docs.mjs`，`.md` 由它生成。",
        "en": "The index and integration guide live in `docs/guides/`; per-package API references live in `docs/api/`. `<topic>.md` is what you read, and the `.doc.ts` beside it is the source. Edit the source, then rerun `node scripts/gen-docs.mjs` — the `.md` is generated."
      }
    ],
    "api": [
      {
        "id": "help-index-table",
        "rows": [
          {
            "name": "把这个包接进我的插件",
            "type": "integration.md",
            "def": "—",
            "desc": {
              "zh": "装包、初始化样式、最小可用控件与工具函数、清理，一条龙示例",
              "en": "Install, style init, minimal working controls and helpers, teardown — end to end"
            }
          },
          {
            "name": "找图标（官方 primitives 与我们的字体库）",
            "type": "icons.md",
            "def": "—",
            "desc": {
              "zh": "字体图标的注册、在线样式注入、加一套库只加一行；官方图标为何不走这里",
              "en": "Registering font icons, the online style link, adding a library in one line, and why official icons stay outside"
            }
          },
          {
            "name": "用控件（按钮 / 输入 / 选择器 / 弹窗 / 右侧分栏）",
            "type": "ui.md",
            "def": "—",
            "desc": {
              "zh": "控件清单与全部 props；弹窗与 PanelDock 的布局约定在此",
              "en": "Control inventory and every prop; dialog and PanelDock layout contracts are here"
            }
          },
          {
            "name": "建 style kit、覆盖 token、多插件同页隔离",
            "type": "design.md",
            "def": "—",
            "desc": {
              "zh": "design 子包的 API：`createStyleKit` / `registerStyle` / 注入机制",
              "en": "The `design` subpackage API: `createStyleKit` / `registerStyle` / how injection works"
            }
          },
          {
            "name": "处理日期、字符串、字节、HTTP",
            "type": "utils.md",
            "def": "—",
            "desc": {
              "zh": "纯函数清单与参数，含每个函数的失败返回值",
              "en": "Pure helpers and their arguments, including each one’s failure return"
            }
          },
          {
            "name": "加工作区文件浏览与预览",
            "type": "explorer.md",
            "def": "—",
            "desc": {
              "zh": "右侧分栏预览与文件选择器；都要宿主提供的工作区快照",
              "en": "Right-dock preview and file picker; both need the host workspace snapshot"
            }
          },
          {
            "name": "把一次会话渲染成只读预览",
            "type": "session.md",
            "def": "—",
            "desc": {
              "zh": "会话数据链与弹窗 props；归档会话同样可读",
              "en": "The session data chain and dialog props; archived sessions read fine too"
            }
          },
          {
            "name": "把长耗时任务交给后端执行并在核心列表看进度",
            "type": "task-notifications.md",
            "def": "—",
            "desc": {
              "zh": "开放执行器、startTask、两处接线 + 展示挂载、Toast / notify / 按钮三通道与服务端 SSE 投影",
              "en": "Open executors, startTask, two wiring points plus a display mount, toast / notify / buttons, and server SSE projection"
            }
          },
          {
            "name": "在同源多个页面之间广播一条提示 / 自己拿一个状态容器",
            "type": "runtime.md",
            "def": "—",
            "desc": {
              "zh": "运行时底座：跨页通知的收发与默认分组、状态容器与事件总线；不含任何界面",
              "en": "Runtime foundations: sending and receiving cross-page notifications, the default group, the state container and the event bus — no UI at all"
            }
          },
          {
            "name": "查方法的统一口径（失败不抛错、兜底不编造）",
            "type": "methods.md",
            "def": "—",
            "desc": {
              "zh": "所有 utils 方法的共同行为约定，写调用代码前先看它",
              "en": "Shared behavior contract of every utils helper — read before writing call sites"
            }
          },
          {
            "name": "用 token、配色或定制皮肤",
            "type": "style.md",
            "def": "—",
            "desc": {
              "zh": "token 清单、明暗判据、能改什么改到哪为止",
              "en": "Token inventory, dark-mode predicate, and how far customization goes"
            }
          }
        ]
      }
    ]
  },
  "explorer": {
    "id": "explorer",
    "heading": {
      "zh": "概览",
      "en": "Overview"
    },
    "prose": [
      {
        "zh": "提供文件浏览与选择；数据走宿主侧只读 FS 路由，**不限工作区**（工作区之外也能浏览）。界面与原版一致。",
        "en": "File browsing and picking **not limited to workspaces**: one root tree (workspace nodes + the real root), served by a host-side read-only FS route."
      },
      {
        "zh": "**接线归核心，但要两条**：宿主 `apply` 调 `serveFsRoute({ path })`，client `apply` 用同一个常量调 `connectFs({ path })`（`connectHost(ctx)` 照旧负责工作区快照）。浏览**不需要会话**。",
        "en": "**Core does the wiring, but with two calls**: `serveFsRoute({ path })` on the host side and `connectFs({ path })` with the same constant on the client side (`connectHost(ctx)` still covers the workspace snapshot). Browsing needs **no session**."
      },
      {
        "zh": "落点只给一个：页面里**包住主区**的那个（核心会补成 flex 行、让主区伸展，关闭时还原）。给元素或选择器（`'#page-row'`）都行，消费方不必存 ref；selector 解析不到就放弃本次打开（不会回落 body）。不要传 `document.body` 再自己套 fixed——那是浮层，不是分栏。",
        "en": "Give exactly one mount: the element wrapping the main area (core makes it a flex row and lets the main area stretch, restoring it on close). Either an element or a selector (`'#page-row'`) works, so no ref bookkeeping is needed; an unresolvable selector abandons the open (never falls back to `body`). Never pass `document.body` with your own fixed positioning — that is an overlay, not a split."
      },
      {
        "zh": "**关钮可退让**（2026-11-04 用户拍板）：dock 默认不在面板层画关钮 —— 文件模式用 `FileBrowser` 面包屑行尾那枚，`content` 模式由你给的内容自己画（无头面板画不画、画在哪，归调用方）；不想自己画就传 `opts.closeButton: 'floating'`。Esc 始终有效。`content` 与 `path` 二选一，同传时忽略 `path` 并 warn。",
        "en": "**The close button yields to the caller** (2026-11-04): by default the dock draws none at panel level — file mode uses the one at the end of the breadcrumb row, `content` mode draws its own (on a headerless panel that is the caller’s call); pass `opts.closeButton: 'floating'` if you would rather have the dock draw it. Esc always works. `content` and `path` are mutually exclusive — passing both ignores `path` with a warning."
      },
      {
        "zh": "面包屑口径不变：路径所属工作区名作根名，其下按相对层级展开。▾ 下拉**根层置顶**（其余仍列各工作区）：POSIX 是一条「根目录」，**Windows 没有根目录这东西，列的是盘符**（`C:/`、`D:/`…，由宿主 `op:roots` 探出来）。点其他工作区 = 直接列该区根目录（不需要会话）。",
        "en": "Inside a workspace the breadcrumb starts at its name and the ▾ menu nests it there; outside it starts at the real root (`/` or a drive). A workspace root still appears in the real path, tagged “Workspace”."
      }
    ]
  },
  "explorer-install": {
    "id": "explorer-install",
    "heading": {
      "zh": "0. 装包",
      "en": "0. Install"
    },
    "code": [
      {
        "id": "explorer-install-code",
        "lang": "bash",
        "src": "pnpm add dsh-plugin-core"
      }
    ]
  },
  "explorer-usage": {
    "id": "explorer-usage",
    "heading": {
      "zh": "1. 接入示例",
      "en": "1. Usage"
    },
    "prose": [
      {
        "zh": "`connectHost(ctx)` 只收这一小块，不把整个 ctx 传进核心。",
        "en": "`connectHost(ctx)` takes just that one slice; the whole ctx never enters core."
      }
    ],
    "code": [
      {
        "id": "explorer-usage-code",
        "lang": "tsx",
        "src": "import { connectFs, openFilePreview, pickWorkspaceFile } from 'dsh-plugin-core/adv/explorer'\nimport { serveFsRoute } from 'dsh-plugin-core/host'\nimport { FS_PATH } from './paths'   // 你自己的常量：宿主与 client 必须用同一个\n\n// ── 宿主半边（apply）：挂一条只读文件路由（不限工作区；读文件/列目录都在它上面） ──\nserveFsRoute(ctx, { path: FS_PATH })\n\n// ── client 半边（apply）：接一次（connectHost 照旧负责工作区快照） ──\nconnectHost(ctx)\nconnectFs({ path: FS_PATH })\n\n// 右侧分栏预览（占宽度、挤窄主区）：一个落点 + 一个路径就够\nopenFilePreview({ mount: pageRowEl, path: '/abs/ledger' })      // 文件夹 ⇒ 目录树；文件 ⇒ 直接预览\nopenFilePreview({ mount: '#page-row', path: 'docs/README.md' })  // 落点也可以给选择器；相对路径也收（相对谁见下）\nopenFilePreview({ mount: '#page-row' })                          // 不给路径 ⇒ 根节点（工作区清单 + 盘符）\n\n// 锚定弹窗选文件（Promise 返回**绝对路径**，不自己挂 dock）\nconst r = await pickWorkspaceFile({ anchor, filter: { exts: ['md'] } })\nconst dir = await pickWorkspaceFile({ anchor, filter: { dirs: true } })  // 只选文件夹\n\n// 展开方位：默认 auto（下方优先、不够翻上方）；按钮贴着定宽区右边界时改向左展开\nawait pickWorkspaceFile({ anchor, placement: 'bottom-end' })   // 下方、右缘对齐\nawait pickWorkspaceFile({ anchor, placement: 'left-start' })   // 左侧、顶边齐平"
      }
    ]
  },
  "explorer-api": {
    "id": "explorer-api",
    "heading": {
      "zh": "API",
      "en": "API"
    },
    "api": [
      {
        "id": "explorer-api-table",
        "rows": [
          {
            "name": "openFilePreview(opts)",
            "type": "OpenFilePreviewOptions => FilePreviewHandle",
            "def": "—",
            "desc": {
              "zh": "在右侧分栏打开文件 / 文件夹预览，返回可关闭它的句柄。预览内容二选一：`path`（核心解析并渲染）或 `content`（由调用方给内容）。面板**默认不画关钮**：文件模式用面包屑行尾那枚，`content` 模式由内容自己画；不想自己画就传 `opts.closeButton`",
              "en": "Opens a file/folder preview in the right-side dock and returns a handle to close it. Body is one of two: `path` (resolved and rendered by core) or `content` (rendered from your own node). The panel draws **no close button by default**: file mode uses the one at the end of the breadcrumb row, `content` mode draws its own — pass `opts.closeButton` if you would rather have the dock draw it"
            }
          },
          {
            "name": "opts.mount",
            "type": "HTMLElement | string",
            "def": "—",
            "required": "是",
            "desc": {
              "zh": "页面里**包住主区**的那个元素，或指向它的选择器（`'#page-row'`）；不必自己写 flex（核心补成 flex 行并让主区伸展，关闭时还原）。选择器解析不到 ⇒ 返回 `null` 并 warn，不回落 body。不要传 `document.body`",
              "en": "The element wrapping the main area, or a selector pointing at it (`'#page-row'`); no flex needed (core turns it into a flex row, stretches the main area, and restores it on close). An unresolvable selector ⇒ `null` + a warning, never a `body` fallback. Never `document.body`"
            }
          },
          {
            "name": "opts.sessionId",
            "type": "string",
            "def": "—",
            "desc": {
              "zh": "**只在两种情况下需要**：① 相对路径的基准工作区；② Office 预览（转 PDF 要一条有效会话，缺省由核心取最近有会话的工作区）",
              "en": "Needed in exactly two cases: (1) the base workspace for a relative path; (2) Office preview (conversion needs one valid session; core falls back to the most recent workspace with one)"
            }
          },
          {
            "name": "opts.path",
            "type": "string",
            "def": "—",
            "desc": {
              "zh": "绝对路径或工作区相对路径（相对路径要有可解析的基准，否则返回 `null` 并 warn）；不传 ⇒ 根节点。与 `content` 二选一",
              "en": "Absolute or workspace-relative (a relative one needs a resolvable base, else `null` + a warning); omitted ⇒ the root node. Mutually exclusive with `content`"
            }
          },
          {
            "name": "opts.line",
            "type": "number",
            "def": "—",
            "desc": {
              "zh": "打开后定位到这一行（1 起；只对文本 / 源码态生效）。首屏没读到就自动续翻，最多 10 页；`content` 模式忽略。会话预览的 read 工具卡会把 `offset` 作为这一行传进来",
              "en": "Scroll to this line after opening (1-based; text/source view only). Auto-pages up to 10 pages when the line is beyond the first chunk; ignored in `content` mode. The session mirror passes a read tool’s `offset` here"
            }
          },
          {
            "name": "opts.content",
            "type": "() => ReactNode",
            "def": "—",
            "desc": {
              "zh": "自定义预览内容，塞进同一个右侧 dock；平时优先用领域入口（如 `openSessionReview`）。面板默认不出关钮 ⇒ 内容自己画 ✕（或用 `opts.closeButton` 让 dock 画）；与 `path` 二选一",
              "en": "Custom preview body rendered in the same dock; prefer a domain entry such as `openSessionReview` when one exists. No panel close button by default ⇒ the content draws its own ✕ (or use `opts.closeButton`); mutually exclusive with `path`"
            }
          },
          {
            "name": "opts.closeButton",
            "type": "'auto' | 'header' | 'floating' | 'none'",
            "def": "'none'",
            "desc": {
              "zh": "面板关钮位置。默认 `none` = 不在面板层画（文件模式用面包屑行尾、`content` 模式由内容画）；传 `floating` 让壳在右上角出一枚（占 28px，内容右上要让位）",
              "en": "Panel close-button placement. Default `none` = draw none at panel level (file mode uses the breadcrumb row, `content` mode draws its own); pass `floating` to have the dock put one at the top-right (occupies 28px — headerless content must leave room)"
            }
          },
          {
            "name": "opts.officeToPdf",
            "type": "OfficeToPdfFace",
            "def": "—",
            "desc": {
              "zh": "Office 转 PDF 能力；缺失则该格式走「不支持」而不是报错",
              "en": "Office→PDF capability; without it that format shows \"unsupported\" instead of erroring"
            }
          },
          {
            "name": "opts.rootName",
            "type": "string",
            "def": "—",
            "desc": {
              "zh": "兜底显示名（路径匹配不出工作区时用）",
              "en": "Fallback display name, used when no workspace matches the path"
            }
          },
          {
            "name": "pickWorkspaceFile(opts)",
            "type": "PickWorkspaceFileOptions => Promise<PickedPath | null>",
            "def": "—",
            "desc": {
              "zh": "锚定按钮弹出模态选文件，解析出 `{ path, isDir, workspaceRel?, workspace? }`；`path` 是**绝对路径**",
              "en": "Anchored modal picker resolving `{ path, isDir, workspaceRel?, workspace? }`; `path` is **absolute**"
            }
          },
          {
            "name": "opts.anchor",
            "type": "HTMLElement",
            "def": "—",
            "required": "是",
            "desc": {
              "zh": "模态贴着它弹",
              "en": "The modal anchors next to it"
            }
          },
          {
            "name": "opts.filter",
            "type": "PickFilter",
            "def": "—",
            "desc": {
              "zh": "`exts` 只要这些扩展名（目录仍可展开导航）；`dirs: true` 只允许选文件夹（文件不渲染）",
              "en": "`exts` limits files (folders still expand); `dirs: true` picks folders only (files hidden, plus a “Select this folder” action in the crumb bar)"
            }
          },
          {
            "name": "opts.placement",
            "type": "PickPlacement",
            "def": "'auto'",
            "desc": {
              "zh": "展开方位八档：`bottom-start` / `bottom-end`（下方，左缘 / 右缘对齐）、`top-start` / `top-end`（上方）、`right-start` / `right-end`（右侧，顶边 / 底边齐平）、`left-start` / `left-end`（左侧）；`auto` = 旧行为（下方优先、下方不够翻上方、横向夹紧）。方位是**优先**：该侧放得下就照它；放不下而对侧够 ⇒ **自动翻边**（bottom↔top、left↔right，对齐轴不变）；两侧都不够才夹紧进视口——按钮贴着定宽区右边界时用 `bottom-end` / `left-start`",
              "en": "Expansion side, eight values: `bottom-start` / `bottom-end` (below, left / right edge aligned), `top-start` / `top-end` (above), `right-start` / `right-end` (right of the trigger, top / bottom edge aligned), `left-start` / `left-end` (left of the trigger); `auto` = old behaviour (below first, flip above when short, clamp horizontally). The side is a **preference**: used when it fits; if it does not fit but the opposite side does, the panel **flips** (bottom↔top, left↔right, same start/end alignment); only when neither fits is it clamped into the viewport — use `bottom-end` / `left-start` when the trigger sits at the right edge of a fixed-width area"
            }
          }
        ]
      }
    ]
  },
  "foundation": {
    "id": "foundation",
    "heading": {
      "zh": "概览",
      "en": "Overview"
    },
    "prose": [
      {
        "zh": "零 React、无组件。装的是「值 + 注入机制」：token 变量表、注入器工厂、主题判据。",
        "en": "Zero React, no components. It ships values plus an injection mechanism: the token variable table, the injector factory, and the theme predicate."
      },
      {
        "zh": "只想统一配色/尺寸但自己写组件的插件，只引这一个就够。",
        "en": "A plugin that wants unified color/size but writes its own components needs only this subpath."
      }
    ]
  },
  "foundation-exports": {
    "id": "foundation-exports",
    "heading": {
      "zh": "导出",
      "en": "Exports"
    },
    "api": [
      {
        "id": "design-exports",
        "rows": [
          {
            "name": "createStyleKit(options)",
            "type": "",
            "def": "",
            "desc": {
              "zh": "领一套本插件专属的样式设施（必调）",
              "en": "Acquire a plugin-scoped styling kit (must call)"
            }
          },
          {
            "name": "DARK_THEME_SELECTOR",
            "type": "",
            "def": "",
            "desc": {
              "zh": "明暗判据选择器常量 `body[data-ds-dark-theme]`",
              "en": "Dark-mode predicate selector constant `body[data-ds-dark-theme]`"
            }
          },
          {
            "name": "type StyleKit / StyleKitOptions",
            "type": "",
            "def": "",
            "desc": {
              "zh": "类型",
              "en": "Types"
            }
          }
        ]
      }
    ]
  },
  "foundation-createStyleKit": {
    "id": "foundation-createStyleKit",
    "heading": {
      "zh": "createStyleKit(options)",
      "en": "createStyleKit(options)"
    },
    "api": [
      {
        "id": "createStyleKit-params",
        "rows": [
          {
            "name": "id",
            "type": "string",
            "required": "是",
            "def": "—",
            "desc": {
              "zh": "`<style>` 标签 id，多插件同页靠它互不覆盖，必须插件内唯一。空串抛错",
              "en": "The `<style>` tag id; on a page with multiple plugins it prevents overlaps and must be unique within the plugin. Empty string throws"
            }
          }
        ]
      }
    ]
  },
  "foundation-styleKit": {
    "id": "foundation-styleKit",
    "heading": {
      "zh": "返回的 StyleKit",
      "en": "Returned StyleKit"
    },
    "api": [
      {
        "id": "styleKit-members",
        "rows": [
          {
            "name": "id",
            "type": "string",
            "def": "—",
            "desc": {
              "zh": "回显",
              "en": "Echoed back"
            }
          },
          {
            "name": "tokensCss",
            "type": "string",
            "def": "—",
            "desc": {
              "zh": "已替换前缀的 token CSS 文本",
              "en": "Token CSS text with the prefix already substituted"
            }
          },
          {
            "name": "cssVar(name)",
            "type": "(name: string) => string",
            "def": "—",
            "desc": {
              "zh": "拼变量名：`cssVar('fg')` ⇒ `--acme-fg`",
              "en": "Build a var name: `cssVar('fg')` ⇒ `--acme-fg`"
            }
          },
          {
            "name": "registerStyle(domain, css)",
            "type": "(domain: string, css: string) => void",
            "def": "—",
            "desc": {
              "zh": "登记一个域的 CSS；同名重复登记 = 覆盖",
              "en": "Register a domain’s CSS; re-registering the same domain overwrites"
            }
          },
          {
            "name": "ensureStyles()",
            "type": "() => void",
            "def": "—",
            "desc": {
              "zh": "确保标签已挂载且内容最新（幂等；无 document 静默跳过）",
              "en": "Ensure the tag is mounted and current (idempotent; silently skips without document)"
            }
          },
          {
            "name": "applyStyle(domain, css)",
            "type": "(domain: string, css: string) => void",
            "def": "—",
            "desc": {
              "zh": "登记 + 立刻挂载",
              "en": "Register and mount immediately"
            }
          },
          {
            "name": "dispose()",
            "type": "() => void",
            "def": "—",
            "desc": {
              "zh": "撤掉标签并清空登记域（插件卸载 / HMR 时用）",
              "en": "Remove the tag and clear registered domains (on plugin unload / HMR)"
            }
          }
        ]
      }
    ]
  },
  "foundation-minimal": {
    "id": "foundation-minimal",
    "heading": {
      "zh": "最小可用",
      "en": "Minimal usage"
    },
    "code": [
      {
        "id": "design-minimal",
        "lang": "ts",
        "src": "import { createStyleKit } from 'dsh-plugin-core/design'\n\nconst kit = createStyleKit({ id: 'dsh-task-reminder-ui' })\nkit.applyStyle('tokens', kit.tokensCss)\n// 之后自己的样式域：\nkit.applyStyle('widget', '.widget{color:var(--dshpc-fg)}')"
      }
    ]
  },
  "foundation-tokens": {
    "id": "foundation-tokens",
    "heading": {
      "zh": "token 口径",
      "en": "Token conventions"
    },
    "prose": [
      {
        "zh": "token 覆盖颜色 / 尺寸 / 字号 / 层级，**含深色覆盖段**。取值一律走 `var(--dshpc-*)`，不在规则里写死颜色值。",
        "en": "Tokens cover color / size / font-size / elevation, **including the dark-mode override block**. Always read values via `var(--dshpc-*)`, never hard-code colors in rules."
      },
      {
        "zh": "完整清单与命名口径：前景 / 背景 / 边框 / 间距 / 字号 / 语义色七类，`--dshpc-` 前缀，含深色覆盖段。",
        "en": "Full inventory and naming: seven families (foreground / surface / border / spacing / font / semantic color / semantic surface), all `--dshpc-` prefixed, with a dark-mode override block."
      }
    ]
  },
  "foundation-customize": {
    "id": "foundation-customize",
    "heading": {
      "zh": "定制边界",
      "en": "Customization boundary"
    },
    "prose": [
      {
        "zh": "token 的**前缀固定 `dshpc`**（不参数化、不按插件改名）；token 的**内容**（有哪些变量、值是什么）是本包定的审美标准，消费方通过覆盖变量值来适配，不要改本包源码。",
        "en": "The token **prefix is fixed to `dshpc`** (not parameterized, not renamed per plugin); the token **content** (which variables exist, what values) is this package’s aesthetic standard — consumers adapt by overriding variable values, not by editing this package’s source."
      },
      {
        "zh": "要整套换肤：给同一批变量名赋新值即可，不需要 fork。",
        "en": "To reskin entirely: assign new values to the same variable names; no fork needed."
      }
    ]
  },
  "runtime": {
    "id": "runtime",
    "heading": {
      "zh": "概览",
      "en": "Overview"
    },
    "prose": [
      {
        "zh": "零 React、零界面：**持状态、建连接、有副作用，但不画东西**。装两样能力 —— **跨页通知**（发一条 / 收一条）与**状态容器**（`getState` / `setState` / `subscribe`），外加它们各自需要的跨 bundle 单例与传输小件。",
        "en": "Zero React and no UI: it holds state, opens connections and has side effects, but draws nothing. Two capabilities live here — **cross-page notifications** (send one / receive one) and a **state container** (`getState` / `setState` / `subscribe`), plus the per-bundle singletons and transport helpers they each need."
      },
      {
        "zh": "为什么单独一层：发跨页消息的既有 `ui` 侧（`ui/feedback/notify.ts` 的广播），也有 `adv/tasks` 侧的任务通知广播（终态 notify 经这里的 `notifyMessage` 发出）。放在任何一边都会让另一边形同反向依赖。这一层**不认识任务**，也不替任何消费方决定收到之后干什么 —— 弹 toast 是 `ui/feedback/notify-bridge.ts` 的选择。开放执行器注册表也在这里（`executors`），只做 kind→handler 的登记与查找。",
        "en": "Why a separate layer: both the `ui` side (`ui/feedback/notify.ts` broadcast) and task notification broadcasts from `adv/tasks` (terminal notifies go out through `notifyMessage` here) need cross-page messaging. Putting it in either one makes the other a reverse dependency. This layer **knows nothing about tasks** and never decides what a receiver should do — raising a toast is `ui/feedback/notify-bridge.ts`'s choice. The open executor registry (`executors`) also lives here, doing nothing but kind→handler registration and lookup."
      },
      {
        "zh": "单例口径：core 会被内联进每个插件 bundle，所以默认分组、事件总线、默认逻辑端都用 `Symbol.for` 收口，避免两个副本各建一份（先到者占坑、后者静默拿到错对象，只在多插件同页时复现）。**通道本身不单例**：`BroadcastChannel` 收不到自己 post 的消息，收口会让同页的第二个逻辑端永远收不到。",
        "en": "Singleton policy: core is inlined into every plugin bundle, so the default project, the event bus and the default scope are all claimed through `Symbol.for` — otherwise two copies each build their own (first one wins, the second silently gets the wrong object, and it only shows up when several plugins share a page). **The channel is deliberately not a singleton**: `BroadcastChannel` never delivers your own post, so collapsing it would leave a second logical endpoint on the same page permanently deaf."
      },
      {
        "zh": "import 期不访问 `window` / `document` / `BroadcastChannel`：通道在第一次收发时才开，Node 单测与 SSR 可以直接加载这个子包。",
        "en": "Nothing touches `window` / `document` / `BroadcastChannel` at import time — the channel opens on first use, so Node tests and SSR can load this subpath directly."
      }
    ]
  },
  "runtime-notify": {
    "id": "runtime-notify",
    "heading": {
      "zh": "跨页通知",
      "en": "Cross-page notifications"
    },
    "prose": [
      {
        "zh": "一条通知只出事件、**不进任何列表**：没有 id 可查、也不可结束，发完即止。要常驻、要能被结束的状态请用任务中心（`dsh-plugin-core/adv/tasks`）。",
        "en": "A notification is an event only and **never enters any list**: nothing to look up, nothing to end. For state that persists and can be settled, use the task hub (`dsh-plugin-core/adv/tasks`)."
      },
      {
        "zh": "`notifyMessage(title, options?)`：**标题是第一个参数，永远必填**（不混在可选项里）；`project` 缺省取 `setDefaultTaskProject()` 设的值，两者都没有直接抛错，不静默塞默认值；`group` 缺省 `default`，空串抛错；`level` 缺省 `info`；`detail` 收任意 JSON 值，入队前克隆一份私有副本，函数 / 类实例当场抛错。",
        "en": "`notifyMessage(title, options?)`: **the title is the first parameter and always required** (never buried in an options object). `project` falls back to `setDefaultTaskProject()`, and throws when neither exists instead of quietly inventing a default; `group` defaults to `default` and rejects empty strings; `level` defaults to `info`; `detail` takes any JSON value, cloned into a private copy on the way in, while functions and class instances throw immediately."
      },
      {
        "zh": "投递顺序固定：**先给本页订阅者**（`remote: false`），再发给同源其它页面（对端 `remote: true`）。所以本页不必再自己弹一次，判断 `remote` 就能避免重复。",
        "en": "Delivery order is fixed: **local subscribers first** (`remote: false`), then same-origin pages (`remote: true` on the receiving side). The sending page therefore never needs a second local toast — branch on `remote` to avoid duplicates."
      },
      {
        "zh": "没有默认行为：不订阅就没人显示，广播等于空放。现成的接收端是 `ui/feedback/notify-bridge.ts`（把消息翻成 toast 载荷），不想弹提示的插件根本不用引它。",
        "en": "There is no default behaviour: without a subscriber nothing is shown and the broadcast goes nowhere. The ready-made receiver is `ui/feedback/notify-bridge.ts` (turns a message into a toast payload); a plugin that wants no toasts simply never imports it."
      },
      {
        "zh": "**两种 id 不要混**：`getTabOrigin()` 是标签页身份（sessionStorage，刷新保留、换标签页各异），任务归属用它；`createNotifyScope().origin` / `NotifyWire.origin` 是逻辑端实例 id（每次加载随机），只用于 BroadcastChannel 的自过滤与消息 id。把两者合一会让刷新后的任务被当成「别的页面」而丢掉终态 toast，或让同页两个 scope 互吞消息。",
        "en": "**Do not mix the two ids**: `getTabOrigin()` is the tab identity (sessionStorage, kept across reloads, distinct per tab) used for task ownership; `createNotifyScope().origin` / `NotifyWire.origin` is the endpoint-instance id (random per load) used only for BroadcastChannel self-filtering and message ids. Merging them either drops a terminal toast after reload (the task looks like it came from another page) or makes two scopes on the same page swallow each other's messages."
      },
      {
        "zh": "消息字段刻意保持通用：**不带 `taskId`、不带 `outcome`**。runtime 不认识任务，只关心事情发生了；不认识任务 UI 的订阅方也能按自己的职责处理。任务层若要把终态语义带出来，只映射成通用 `level: 'success' | 'error'`——那是语义级别，不是任务结果本体；要拿完整结果请用任务层的 `onSettled`。",
        "en": "Message fields are deliberately generic: **no `taskId`, no `outcome`**. The runtime knows nothing about tasks, only that something happened, so a subscriber that never imports task UI can still act on it. The task layer maps terminal semantics to a generic `level: 'success' | 'error'` — a semantic level, not the task outcome itself; consumers that need the full result use the task-layer `onSettled`."
      }
    ],
    "api": [
      {
        "id": "runtime-notify-api",
        "rows": [
          {
            "name": "notifyMessage(title, options?)",
            "type": "(title: string, options?: NotifyMessageOptions) => NotifyMessage",
            "def": "—",
            "required": "title 必填",
            "desc": {
              "zh": "发一条：本页订阅者先收，再广播给同源其它页面；返回消息本体（含 id / at）",
              "en": "Send one: local subscribers first, then broadcast to same-origin pages; returns the message itself (with id / at)"
            }
          },
          {
            "name": "options.project",
            "type": "string",
            "def": "全局默认项目",
            "required": "二者必有一个",
            "desc": {
              "zh": "一级分组；不传则取 `setDefaultTaskProject()` 的值，都没有就抛错",
              "en": "First-level group; falls back to `setDefaultTaskProject()`, throws when neither exists"
            }
          },
          {
            "name": "options.group",
            "type": "string",
            "def": "'default'",
            "desc": {
              "zh": "二级分组；空串抛错",
              "en": "Second-level group; an empty string throws"
            }
          },
          {
            "name": "options.level",
            "type": "'info' | 'success' | 'warning' | 'error'",
            "def": "'info'",
            "desc": {
              "zh": "语义级别：核心只传数据，怎么显示由消费端决定",
              "en": "Semantic level: the core only carries the value, rendering is the consumer's call"
            }
          },
          {
            "name": "options.icon / iconSvg",
            "type": "string",
            "def": "—",
            "desc": {
              "zh": "图标标识 / 原始 SVG 源，核心只存不解释",
              "en": "Icon id / raw SVG source; stored verbatim, never interpreted"
            }
          },
          {
            "name": "options.detail",
            "type": "NotifyDetail",
            "def": "—",
            "desc": {
              "zh": "任意 JSON 值；克隆私有副本，函数 / DOM 节点 / 类实例当场抛错",
              "en": "Any JSON value; cloned into a private copy, while functions, DOM nodes and class instances throw"
            }
          },
          {
            "name": "subscribeNotifications(listener)",
            "type": "(listener: (message, remote: boolean) => void) => () => void",
            "def": "—",
            "desc": {
              "zh": "订阅默认逻辑端；返回退订函数。`remote` 表示是否来自别的页面",
              "en": "Subscribe to the default scope; returns an unsubscribe function. `remote` tells whether it came from another page"
            }
          },
          {
            "name": "setDefaultTaskProject(project)",
            "type": "(project: string | undefined) => void",
            "def": "—",
            "required": "app 入口调一次",
            "desc": {
              "zh": "设一级分组；空串抛错，传 `undefined` 清空（测试用）。挂在全局 symbol 上，同页所有副本共享",
              "en": "Sets the first-level group; blank strings throw and `undefined` clears it (tests). Lives on a global symbol so every copy on the page shares it"
            }
          },
          {
            "name": "getDefaultTaskProject()",
            "type": "() => string | undefined",
            "def": "undefined",
            "desc": {
              "zh": "读当前默认分组",
              "en": "Reads the current default group"
            }
          },
          {
            "name": "createNotifyScope(options?)",
            "type": "(options?: { channelName?: string; origin?: string }) => NotifyScope",
            "def": "默认通道 / 随机 origin",
            "desc": {
              "zh": "建一个独立逻辑端（同 `channelName` 的两个 scope 互收）；`dispose()` 关通道并清订阅者",
              "en": "Builds an independent endpoint (two scopes sharing a `channelName` hear each other); `dispose()` closes the channel and drops subscribers"
            }
          },
          {
            "name": "defaultNotifyScope()",
            "type": "() => NotifyScope",
            "def": "—",
            "desc": {
              "zh": "跨 bundle 单例的默认逻辑端：一条通道、一份订阅者名单",
              "en": "The cross-bundle singleton endpoint: one channel, one subscriber list"
            }
          },
          {
            "name": "getTabOrigin()",
            "type": "() => string",
            "def": "sessionStorage 持久化，无存储退内存",
            "desc": {
              "zh": "标签页身份：刷新前后同一个值、不同标签页各异；任务归属用它，不是 scope 的随机 origin",
              "en": "Tab identity: stable across reloads, distinct per tab; used for task ownership, not the scope's random origin"
            }
          },
          {
            "name": "resolveProject(project?)",
            "type": "(project?: string | null) => string | null",
            "def": "—",
            "desc": {
              "zh": "把「显式给 / 取默认」合成一个值；`null` 表示不按分组过滤（只有查询侧会传）",
              "en": "Folds explicit-or-default into one value; `null` means no group filter (query side only)"
            }
          },
          {
            "name": "normalizeGroup(group?)",
            "type": "(group?: string) => string",
            "def": "'default'",
            "desc": {
              "zh": "空串抛错，其余原样返回",
              "en": "Rejects blank strings, returns anything else verbatim"
            }
          },
          {
            "name": "NOTIFY_CHANNEL / NOTIFY_PROTOCOL",
            "type": "string / number",
            "def": "—",
            "desc": {
              "zh": "通道名与协议版本；协议升级时两者与几个 `NOTIFY_*_KEY` 一起换命名空间（跨副本 ABI，不能单方面改）",
              "en": "Channel name and protocol version; a protocol bump moves them and the `NOTIFY_*_KEY` symbols together (cross-copy ABI, never changed unilaterally)"
            }
          }
        ]
      }
    ],
    "code": [
      {
        "id": "runtime-notify-example",
        "lang": "ts",
        "src": "import { notifyMessage, setDefaultTaskProject, subscribeNotifications } from 'dsh-plugin-core/runtime'\n\n// app 入口设一次：一级分组（项目）。core 被内联进每个插件，所有副本看到同一个值\nsetDefaultTaskProject('dsh-task-reminder')\n\n// 订阅：本页自己发的收到 remote=false，同源其它页面收到 remote=true\nconst off = subscribeNotifications((message, remote) => {\n  if (remote) return                       // 本页那份已经处理过了\n  console.log(message.title, message.level) // 弹不弹、怎么弹由你决定，这里没有默认行为\n})\n\n// 第一个参数恒为标题（永远必填）；其余进可选项\nnotifyMessage('已保存', { group: 'notice', level: 'success', detail: { rows: 3 } })\n\n// 只发一句、不带任何字段\nnotifyMessage('同步完成')\n\noff()"
      },
      {
        "id": "runtime-scope-example",
        "lang": "ts",
        "src": "import { createNotifyScope } from 'dsh-plugin-core/runtime'\n\n// 一个 scope = 一个逻辑端（一条通道 + 一份订阅者名单 + 自己的消息序号）。\n// 同一个 channelName 的两个 scope 互收 —— 浏览器里两个标签页天然就是两个 scope。\nconst pageA = createNotifyScope({ channelName: 'probe', origin: 'page-a' })\nconst pageB = createNotifyScope({ channelName: 'probe', origin: 'page-b' })\n\npageB.subscribe((message, remote) => console.log(remote, message.title))\npageA.notifyMessage('cross page')   // pageB 收到 remote=true\n\npageA.dispose()\npageB.dispose()"
      }
    ]
  },
  "runtime-store": {
    "id": "runtime-store",
    "heading": {
      "zh": "状态容器",
      "en": "State container"
    },
    "prose": [
      {
        "zh": "全仓**唯一**接触 `zustand` 的地方：上层只认 `RuntimeStore`，将来换实现（换版本或自研）只改 `src/runtime/store.ts` 一个文件。接口故意只有四个方法，不给 selector / 中间件 / devtools —— 一暴露，上层就依赖 zustand 的具体形态，收口就白做了。",
        "en": "The **only** place in the repo that touches `zustand`: callers only see `RuntimeStore`, so swapping the implementation (version bump or hand-rolled) is a one-file change in `src/runtime/store.ts`. The interface is deliberately four methods — no selectors, middleware or devtools, because exposing them would leak zustand's shape and make the isolation pointless."
      },
      {
        "zh": "零 React：React 侧由消费方自己接 `useSyncExternalStore` 三参（现成例子是 `adv/tasks/TaskBar.ts` 的任务栏），和 `zustand/vanilla` 与 `zustand` 的分法一致。`subscribe` 只报「变了」，不带新旧值；需要派生数据在调用方算并自带缓存。",
        "en": "Zero React: the React side wires its own three-argument `useSyncExternalStore` (the working example is the task bar in `adv/tasks/TaskBar.ts`), mirroring the `zustand/vanilla` vs `zustand` split. `subscribe` only says \"it changed\" and carries no old or new value; derived data is computed and cached by the caller."
      }
    ],
    "api": [
      {
        "id": "runtime-store-api",
        "rows": [
          {
            "name": "createStore(initialState)",
            "type": "(initialState: T | (() => T)) => RuntimeStore<T>",
            "def": "—",
            "desc": {
              "zh": "建容器；传工厂可让模块级创建不在 import 期求值（与 zustand 一致）",
              "en": "Create the container; a factory keeps module-level creation from evaluating at import time (same as zustand)"
            }
          },
          {
            "name": "getState()",
            "type": "() => T",
            "def": "—",
            "desc": {
              "zh": "读当前状态；可直接作 `useSyncExternalStore` 的第二参",
              "en": "Read the current state; usable as the second `useSyncExternalStore` argument"
            }
          },
          {
            "name": "setState(next, replace?)",
            "type": "(next: T, replace?: boolean) => void",
            "def": "replace = false",
            "desc": {
              "zh": "缺省按 zustand 的合并语义；`replace: true` 整块替换（调用方保证传的是完整的 T）",
              "en": "Merges by default (zustand semantics); `replace: true` swaps the whole state, so the caller owns passing a complete T"
            }
          },
          {
            "name": "subscribe(listener)",
            "type": "(listener: () => void) => () => void",
            "def": "—",
            "desc": {
              "zh": "状态真变了才通知；返回退订函数",
              "en": "Notifies only on real changes; returns an unsubscribe function"
            }
          }
        ]
      }
    ],
    "code": [
      {
        "id": "runtime-store-example",
        "lang": "ts",
        "src": "import { createStore } from 'dsh-plugin-core/runtime'\nimport { useSyncExternalStore } from 'react'\n\nconst store = createStore({ open: false, count: 0 })\n\nstore.setState({ open: true })          // 缺省合并\nstore.setState({ open: false, count: 0 }, true) // replace=true 整块替换\n\nconst off = store.subscribe(() => {\n  // 只报「变了」，不带新旧值：要比较就在回调里自己读 store.getState()\n})\n\n// React 侧三参必须齐：第三参给 SSR / 非宿主环境的冻结快照\nconst server = store.getState()\nconst state = useSyncExternalStore(store.subscribe, store.getState, () => server)\n\noff()"
      }
    ]
  },
  "runtime-bus": {
    "id": "runtime-bus",
    "heading": {
      "zh": "事件总线",
      "en": "Event bus"
    },
    "prose": [
      {
        "zh": "一次性事实的通道：**不留存、不可重放**，没订阅时发的就丢了。与快照（状态容器）互不替代 —— 新页面没听过历史事件，要补历史只能读快照。",
        "en": "A channel for one-off facts: **no history, no replay** — anything emitted while nobody listens is gone. It never replaces a snapshot (the state container): a freshly opened page has heard no past events, so history can only come from the snapshot."
      },
      {
        "zh": "一个坏掉的监听者不许拖垮其它监听者，`emit` 逐个 `try`。跨 bundle 副本要用 `claimEventBus(key, isValid, create)` 收口：同一个 `key` 全局只有一个总线，已有值形状不对时直接抛错 —— 悄悄换一个会让事件分流且不报错。",
        "en": "One broken listener must not take the others down, so `emit` wraps each call in `try`. Cross-bundle copies converge through `claimEventBus(key, isValid, create)`: one bus per `key` globally, and a shape-mismatched existing value throws — silently replacing it would split events with no error at all."
      }
    ],
    "api": [
      {
        "id": "runtime-bus-api",
        "rows": [
          {
            "name": "createEventBus<E>()",
            "type": "<E>() => EventBus<E>",
            "def": "—",
            "desc": {
              "zh": "建一条多播总线：`emit(event)` / `subscribe(listener) => unsubscribe`",
              "en": "Create a multicast bus: `emit(event)` / `subscribe(listener) => unsubscribe`"
            }
          },
          {
            "name": "claimEventBus(key, isValid, create)",
            "type": "(key: symbol, isValid: (v: unknown) => boolean, create: () => EventBus<E>) => EventBus<E>",
            "def": "—",
            "desc": {
              "zh": "跨 bundle 单例收口；已有值不合法直接抛 `Incompatible dsh-plugin-core event bus`",
              "en": "Cross-bundle singleton claim; an invalid existing value throws `Incompatible dsh-plugin-core event bus`"
            }
          }
        ]
      }
    ]
  },
  "session": {
    "id": "session",
    "heading": {
      "zh": "会话预览",
      "en": "Session preview"
    },
    "prose": [
      {
        "zh": "把一次会话渲染成**只读弹窗**，观感与官方会话页一致。先用 `openSessionView` 建数据链得到 `view`（不可解析返回 `null`），再交给 `SessionViewModal`；**关闭时必须 `view.dispose()`**。",
        "en": "Renders one session as a **read-only dialog** that looks like the official session page. First `openSessionView` builds the chain and returns a `view` (`null` when unresolvable), then hand it to `SessionViewModal`; **call `view.dispose()` on close**."
      },
      {
        "zh": "归档态不需要调用方传：核心订阅官方 `workspaces.list` 快照的 `archivedSessionIds`（宿主 `domain/changed` → `workspace/follow` 增量推送），弹窗开着期间归档徽标与「继续对话」实时跟随；点击前还会用权威快照复核，不会直开已归档会话。前提是插件 client `apply` 调过一次 `connectHost(ctx)`。归档会话走同一条数据链，同样可读。",
        "en": "Archive state needs no prop: core subscribes to `archivedSessionIds` on the official `workspaces.list` snapshot (host `domain/changed` → `workspace/follow` increments), so the badge and \"Continue\" follow changes while the dialog stays open; the click re-checks the authoritative snapshot so an archived session is never opened directly. Call `connectHost(ctx)` once in the plugin client `apply`. Archived sessions use the same data chain and read fine."
      },
      {
        "zh": "「继续对话」始终保留：未归档是会话图标、点击直跳官方会话区；已归档换成开分支图标、点击先弹确认框（fork 出子会话再跳转）。按钮只在缺 `openHostSession` 时缺席；缺 `forkSession` 时确认框内如实说明能力未就位，不静默隐藏入口。",
        "en": "\"Continue\" is always kept: for an active session it shows the conversation icon and jumps straight to the official session; for an archived one it switches to the branch icon and opens a confirm dialog before forking into a child session. The button disappears only when `openHostSession` is absent; without `forkSession` the dialog states plainly that the capability is unavailable instead of silently hiding the entry."
      },
      {
        "zh": "新会话首轮：首个模型事件落盘前，用户提示词只在官方 `inbox` 投影与 `session.pendingSubmissions` 本地回显里，`chat.order` 还没有 user 节点。核心两路合并渲染（按 rpcId 去重），所以刚发完提示词就打开预览也能立刻看到自己发的话；投影与回显都缺席时不编造气泡。",
        "en": "First turn: before the first model event is durable, the user prompt lives only in the official `inbox` projection and the `session.pendingSubmissions` local echo — `chat.order` has no user node yet. Core merges both sources (deduped by rpcId), so opening the preview right after sending a prompt still shows what you wrote; nothing is invented when neither source is present."
      },
      {
        "zh": "快照只读，框内不能打字续聊。续聊 = `forkSession` 开分支 + `openHostSession` 跳官方会话区；暂存输入框的确定走 `onContinue`（fork + 发首轮 + 跳转）。",
        "en": "The snapshot is read-only, so you cannot type inside the dialog. Continuing means `forkSession` + `openHostSession`; the staging input’s confirm goes through `onContinue` (fork + first turn + navigate)."
      },
      {
        "zh": "**两类「等用户表态」的卡**画在底栏栈顶部（等价官方的输入框接管 / 题面板位置），有卡时底栏分隔线自动关掉（官方那里没有线）：`等待审批`卡的外观光挂官方 `ApprovalPanel.module.css` 类名，「拒绝 / 允许一次」直接调该审批对象自己的 `answer()`，答完自行消失；`待答题面板`按官方 `ui-user-questions` 的 `QuestionComposer` 1:1 复刻（题组标题 / 题干 / 选项行（序号或复选框、标签、推荐徽标、描述）/ 自定义答案框 / 分页 / 跳过 / 提交），点名、选中、作答都走官方载体自己的 `answer()` —— 与官方题面板同一条路（waterfall 或补答 RPC），答完两处一起收；取不到载体时退回只读投影，仍按同一形态画（有选项、不可点）。`uiSession` 是对象入参的**必填**项（宿主恒在的服务，官方 ui-approval / ui-user-questions 同样把它列为必需 inject），审批卡与题卡活体都从这里读；题卡还想要「被收起后能放回来」可再给 `questionPanels`（弹窗见「有题无载体」会自动调一次 `reveal`）。能力状态用 `Capability` 三态显式表达：`ready` + 面无值 = 此刻没待办，`absent/invalid` = 接线/契约问题（带原因，可在 `view.diagnostics` 查到），不再静默。四条边界：题卡若在客户端已彻底没有载体（官方只在 `continued` 态自建载体，`open` 题一旦失去座位 —— 刷新、后台委托 —— 就没有作答通道），预览只能如实只读；审批是**在线请求**（审计事件虽落会话日志，但没有「未决」投影），归档 / 已结束会话永远没有；题卡只有该会话此刻真在待答时才有；预览因此**可选地可写**（点按钮会真正作答，与官方视图先答者生效）。",
        "en": "**Two \"waiting for you\" cards** render at the top of the footer stack (the equivalent of the official composer takeover / question panel), and the footer divider hides itself while one is present (the official side has no line there): the `waiting for approval` card is styled purely by the official `ApprovalPanel.module.css` classes, and its \"Reject / Allow once\" buttons call that pending approval’s own `answer()`, so it vanishes once answered; the `pending question panel` is a 1:1 copy of the official `ui-user-questions` `QuestionComposer` (group header / question / option rows with number or checkbox, label, recommended badge and description / custom answer field / pager / skip / submit), and picking and submitting go through the official carrier’s own `answer()` — the same path the official panel uses (waterfall or reply RPC), so both close together; without the carrier it falls back to the read-only projection, drawn in the same shape (options visible, not clickable). `uiSession` is a **required** field of the object argument (an always-present host service, also a required inject of the official ui-approval / ui-user-questions); both cards read from it. The question card additionally takes `questionPanels` to be recoverable after being hidden (the dialog calls `reveal` once when it sees a question without a carrier). Capability states are explicit: `ready` with an empty face means no pending item now; `absent/invalid` mean a wiring/contract problem (with a reason, visible in `view.diagnostics`) and draw no card - never silent. Four limits: a question whose carrier is gone from the client (the official side only recreates carriers in the `continued` state, so an `open` question that lost its seat — reload, background delegation — has no answer channel) can only be shown read-only; approvals are **live requests** (the audit events do land in the session log, but nothing projects \"undecided\"), so archived / finished sessions never have one; a question card exists only while that session is really waiting for an answer; and the preview thus becomes **optionally writable** (clicking really answers; whoever answers first wins against the official view)."
      },
      {
        "zh": "**内容插槽**（都可选，都是 `ReactNode`，缺省不渲染 —— DOM 与不传时逐字一致）：`title` 换标题行（sessionId 副标题行仍在）；`header` 整块换左侧标题区（连 sessionId 行一起，归档徽标改挂动作区最前）；`headerActions` 追加在「继续对话」**左边**（继续对话与 ✕ 恒居右）；`bodyHeader` 落在会话滚动容器内最顶（自带固定下边距 `--dshpc-space-3`，不跟随相邻项的 margin）；`bodyFooter` 落在最后一条回复下方、交付文件 / 变更卡之后、复制 / 分支 / 用量操作行之上（末尾没有回复时退回流的末尾）。两个内容槽都随会话一起滚，加载中 / 空 / 出错 / 正常四态都渲染。槽内容由调用方自己渲染，核心不取数、不做数据注入；弹窗与调用方在同一文档内，槽里直接用 `--dshpc-*` token 与核心样式即可生效。标题是一整块 `ReactNode`，放链接 / 标签 / 按钮都行（点击不会冒泡关窗）；文字与徽标混排时用 `inline-flex` + `align-items:center` 包一层，否则徽标会贴基线显得下沉。",
        "en": "**Content slots** (all optional `ReactNode`s; absent means nothing is rendered — the DOM stays byte-identical): `title` replaces the title row (the sessionId subtitle stays); `header` replaces the whole left title area (including the sessionId row, moving the archived badge to the front of the header actions); `headerActions` is appended after \"Continue\" and before the close button; `bodyHeader` / `bodyFooter` sit at the very top / bottom inside the session scroller, scroll with the session, and render in all four states (loading / empty / error / normal). Slot content belongs to the caller — core fetches nothing and injects no data; the dialog shares the document, so `--dshpc-*` tokens and core styles just work inside a slot."
      },
      {
        "zh": "文件出口只有一个：工具卡路径、行内引用、交付卡都走 `onOpenFile`；不传则链接降级为纯文本（可以点但没有出口，不是坏了）。自己已有预览面的，在回调里调你自己的（核心一个 DOM 都不碰）；没有的，一行接上核心自带的右侧分栏：`onOpenFile: (path, sid) => openFilePreview({ mount: '#page-row', path, sessionId: sid })`——落点给元素或选择器都行，弹窗不需要任何遮罩参数。",
        "en": "There is exactly one file exit: tool-card paths, inline mentions and delivered cards all go through `onOpenFile`; without it links degrade to plain text (clickable-looking but no exit — not a break). If you already own a preview surface, call yours inside the callback (core touches no DOM); otherwise wire core’s dock in one line: `onOpenFile: (path, sid) => openFilePreview({ mount: '#page-row', path, sessionId: sid })` — the mount takes an element or a selector, and the dialog needs no mask props."
      },
      {
        "zh": "变更文件的审阅出口是 `onOpenReview`，落点用 `openSessionReview({ mount, locator })` 一行接上：`locator`（sessionId / seq / index / display）到 diff 的拼装归会话域，调用方不挑组件、不塞节点、不补 ✕。审阅面板是无头的，`openSessionReview` 已把关闭钮画在审阅头行尾（与换行钮同排），你什么都不用做。",
        "en": "The review exit for changed files is `onOpenReview`; wire it with one line, `openSessionReview({ mount, locator })`. Turning the locator (sessionId / seq / index / display) into a diff belongs to the session domain — pick no components, pass no nodes, add no ✕. The review panel is headerless, so `openSessionReview` already draws the close button at the end of the review header row (next to the wrap toggle); nothing left for you to do."
      },
      {
        "zh": "限制：官方样式未注入时回退自绘观感（功能不受影响）；长会话一次全渲染，用「加载更早记录」向前翻页；👍👎 反馈走官方 slots，弹窗没有该插槽。",
        "en": "Limits: without official styles injected, the self-drawn look applies (functionality unaffected); long sessions render whole, paged backward via \"load earlier\"; 👍👎 feedback goes through official slots, which this dialog lacks."
      }
    ],
    "api": [
      {
        "id": "session-view-target",
        "rows": [
          {
            "name": "openSessionView",
            "type": "(request: OpenSessionViewRequest) => SessionViewTarget | null",
            "def": "—",
            "required": "是",
            "desc": {
              "zh": "建数据链：retain → binding → open → target(chat)；不可解析返回 null。对象入参里 `uiSession` 必填（宿主恒在服务，审批/题卡活体都从它读），`questionPanels` 可选（题卡「放回座位」入口）",
              "en": "Builds the chain retain → binding → open → target(chat); null when unresolvable. Object argument: `uiSession` is required (always-present host service, source of live approval/question carriers); `questionPanels` optional (question card put-back entry)"
            }
          },
          {
            "name": "target",
            "type": "SnapshotFace<ChatViewFace | undefined>",
            "def": "—",
            "desc": {
              "zh": "chat 快照订阅面（供 useSyncExternalStore）",
              "en": "Chat snapshot surface (for useSyncExternalStore)"
            }
          },
          {
            "name": "session",
            "type": "SnapshotFace<SessionSnapshotFace>",
            "def": "—",
            "desc": {
              "zh": "会话自身快照（加载态 / 是否翻尽 / 本地提交回显）",
              "en": "Snapshot of the session itself (loading state, paged-out, local submission echoes)"
            }
          },
          {
            "name": "inbox",
            "type": "SnapshotFace<unknown>",
            "def": "—",
            "desc": {
              "zh": "官方 `inbox` 投影订阅面（faceOf(\"inbox\")）；首轮等待期用户消息的 host 侧真源，由 openSessionView 接好，调用方零接线",
              "en": "Official `inbox` projection surface (faceOf(\"inbox\")); the host-side source of first-turn user messages, wired by openSessionView — no caller setup"
            }
          },
          {
            "name": "canLoadOlder",
            "type": "boolean",
            "def": "—",
            "desc": {
              "zh": "宿主是否真给了 `session.loadOlder`；`hasMore=true` 但它缺席时为 false，UI 据此禁用「加载更早」并写诊断",
              "en": "Whether the host really provides `session.loadOlder`; false when `hasMore=true` but the method is missing, so the UI disables \"load older\" and records a diagnostic"
            }
          },
          {
            "name": "loadImage",
            "type": "MessageImageLoader | undefined",
            "def": "undefined",
            "desc": {
              "zh": "绑定本会话的官方 `uiConversation.imageUrl`；缺席时图片块降级成文本占位，不画空框",
              "en": "Official `uiConversation.imageUrl` bound to this session; when absent, images fall back to a text placeholder instead of an empty frame"
            }
          },
          {
            "name": "pendingApproval",
            "type": "Capability<PendingApprovalFace | undefined>",
            "def": "—",
            "desc": {
              "zh": "「等待审批」能力（`uiSession.sessionStatus` 派生）：`status=ready` 时 `face.getSnapshot()` 才表达「此刻有无待审批」；`absent/invalid` 带原因，不画卡但可诊断",
              "en": "Approval capability (from `uiSession.sessionStatus`): only `status=ready` exposes `face.getSnapshot()` for waiting-now; `absent/invalid` carry a reason and draw no card"
            }
          },
          {
            "name": "pendingQuestion",
            "type": "Capability<PendingQuestionFace | undefined>",
            "def": "—",
            "desc": {
              "zh": "「待答题面板」活体能力（kind=question）：`ready` 且面有值才能作答，`answer()` 是官方面板同一条路；`absent/invalid` 退回只读投影",
              "en": "Live pending-question capability (kind=question): answerable only when `ready` with a value; `answer()` is the official path; `absent/invalid` falls back to read-only projection"
            }
          },
          {
            "name": "revealPendingQuestion",
            "type": "((callId: string) => boolean) | null",
            "def": "null",
            "desc": {
              "zh": "把官方题面板放回 composer（官方 `userQuestionPanels.reveal`）：题卡被收起后载体会从 `pendingInteraction` 上消失，调它一次就能回来、预览里的面板随之可作答；null = 调用方没给该服务或 `reveal` 形状不合法（后者写 diagnostics）",
              "en": "Puts the official question panel back in the composer (official `userQuestionPanels.reveal`): a hidden card drops off `pendingInteraction`, and one call brings it back so the preview panel becomes answerable; null = service not passed or `reveal` is not a function (diagnosed)"
            }
          },
          {
            "name": "pendingQuestions",
            "type": "Capability<PendingQuestionSet | null>",
            "def": "—",
            "desc": {
              "zh": "「选择题卡」的只读兜底能力（官方 `userQuestions` 投影里的第一组待答）：活体缺席时用它按官方面板形态只读渲染（有选项、不可点）；absent = 宿主没注册该投影",
              "en": "Read-only fallback capability for the question card (first pending set in the official `userQuestions` projection): used only when the live carrier is absent, rendered in the official panel shape (options shown, not clickable); absent = projection not registered"
            }
          },
          {
            "name": "loadOlder",
            "type": "() => void",
            "def": "—",
            "desc": {
              "zh": "向前翻一页更早的历史",
              "en": "Page backward through older history"
            }
          },
          {
            "name": "diagnostics",
            "type": "readonly SessionDiagnostic[]",
            "def": "[]",
            "desc": {
              "zh": "能力 absent / invalid 以及首拍之后契约漂移的结构化原因（英文 reason，只进诊断不上界面文案），可供调用方展示或上报；随运行时漂移追加",
              "en": "Structured reasons for absent / invalid capabilities and post-first-read contract drift (English reason, diagnostics only, no UI copy); callers may display or report them; appended on runtime drift"
            }
          },
          {
            "name": "dispose",
            "type": "() => void",
            "def": "—",
            "desc": {
              "zh": "释放 retain 引用；弹窗关闭必调",
              "en": "Release the retain reference; call on close"
            }
          }
        ]
      },
      {
        "id": "session-view-modal",
        "rows": [
          {
            "name": "sessionId",
            "type": "string",
            "def": "—",
            "required": "是",
            "desc": {
              "zh": "要预览的会话",
              "en": "The session to preview"
            }
          },
          {
            "name": "view",
            "type": "SessionViewTarget",
            "def": "—",
            "required": "是",
            "desc": {
              "zh": "openSessionView 的返回值",
              "en": "What openSessionView returned"
            }
          },
          {
            "name": "onClose",
            "type": "() => void",
            "def": "—",
            "required": "是",
            "desc": {
              "zh": "关闭回调；由调用方在里面调 view.dispose()",
              "en": "Close callback; the caller calls view.dispose() inside it"
            }
          },
          {
            "name": "title",
            "type": "ReactNode",
            "def": "「会话预览」",
            "required": "否",
            "desc": {
              "zh": "标题行；通常传宿主 sessions.list 的 displayTitle，也可放任意节点（后面跟标签 / 按钮）。会话 id 仍在下方副标题行（等宽小字），不受影响",
              "en": "Title row; usually the displayTitle from the host sessions.list, or any node (tags / buttons after it). The session id stays on the monospace subtitle line below, unaffected"
            }
          },
          {
            "name": "heading",
            "type": "string",
            "def": "—",
            "required": "否",
            "desc": {
              "zh": "0.34 的旧名，等价 `title`（只收字符串）；两者都给以 `title` 为准",
              "en": "Legacy name from 0.34, equal to `title` (string only); `title` wins when both are given"
            }
          },
          {
            "name": "header",
            "type": "ReactNode",
            "def": "—",
            "required": "否",
            "desc": {
              "zh": "整块替换左侧标题区（标题行 + sessionId 行）：传了则 `title` / `heading` 不生效，归档徽标改挂到右侧动作区最前；「继续对话」与关闭 ✕ 不受影响",
              "en": "Replaces the whole left title area (title row + sessionId row): `title` / `heading` stop applying, and the archived badge moves to the front of the header actions; \"Continue\" and ✕ are unaffected"
            }
          },
          {
            "name": "headerActions",
            "type": "ReactNode",
            "def": "—",
            "required": "否",
            "desc": {
              "zh": "头部右侧追加动作：排在核心「继续对话」**左边**（「继续对话」与关闭 ✕ 恒居最右）",
              "en": "Extra header actions, placed to the **left** of core \"Continue\" (Continue and ✕ always stay rightmost)"
            }
          },
          {
            "name": "bodyHeader",
            "type": "ReactNode",
            "def": "—",
            "required": "否",
            "desc": {
              "zh": "会话内容最顶端（滚动容器内、所有节点与「加载更早」之前），自带固定下边距（`--dshpc-space-3`）；随会话一起滚，加载中 / 空 / 出错 / 正常四态都渲染",
              "en": "Very top of the session content (inside the scroller, before all nodes and \"load earlier\"), with a fixed bottom gap (`--dshpc-space-3`); scrolls with the session and renders in all four states (loading / empty / error / normal)"
            }
          },
          {
            "name": "bodyFooter",
            "type": "ReactNode",
            "def": "—",
            "required": "否",
            "desc": {
              "zh": "最后一条回复下方、交付文件 / 变更卡**之后**、复制 / 分支 / 用量操作行**之上**（末尾没有回复或没有尾操作行时落在流的末尾）；随会话一起滚，四态都渲染",
              "en": "Below the last reply, after the delivered-files / changed-files cards and **above** the copy / branch / usage action row (falls to the end of the flow when there is no trailing reply or action row); scrolls with the session and renders in all four states"
            }
          },
          {
            "name": "forkSession",
            "type": "(sessionId, atSeq?) => Promise<string>",
            "def": "—",
            "desc": {
              "zh": "开分支并返回子会话 id；已归档会话的「继续对话」始终渲染，缺它时确认框内如实说明能力未就位",
              "en": "Fork and resolve the child session id; \"Continue\" stays rendered for archived sessions, and the dialog states plainly when this capability is missing"
            }
          },
          {
            "name": "openHostSession",
            "type": "(sessionId: string) => void",
            "def": "—",
            "desc": {
              "zh": "跳官方会话区（uiWorkspace.openSession）",
              "en": "Jump into the official session area (uiWorkspace.openSession)"
            }
          },
          {
            "name": "onContinue",
            "type": "(message: string) => Promise<void>",
            "def": "—",
            "desc": {
              "zh": "暂存输入框的确定：调用方完成 fork + 发首轮 + 跳转；缺省 = 不渲染输入框",
              "en": "Staging input confirm: caller forks, sends the first turn, navigates; absent = no input rendered"
            }
          },
          {
            "name": "onOpenFile",
            "type": "(path: string, sessionId: string, options?: { line?: number }) => void",
            "def": "—",
            "desc": {
              "zh": "文件打开出口（工具卡 fileLink / 行内引用 / 交付卡共用）；第二参是文件所属会话 id，别拿别的会话去定位；第三参可带 `line`（read 工具卡的 `offset`，直接转给 `openFilePreview` 的 `opts.line`）；缺省 = 链接纯文本",
              "en": "File-open exit shared by fileLinks, mentions and delivered cards; the second arg is the owning session id — locate the file there, not elsewhere; the third may carry `line` (a read call’s `offset`, forward it to `openFilePreview`’s `opts.line`); absent = plain text"
            }
          },
          {
            "name": "onOpenReview",
            "type": "(locator: ChangedFileReviewLocator) => void",
            "def": "—",
            "desc": {
              "zh": "变更文件的审阅出口（等价官方 openReview）；落点用 `openSessionReview({ mount, locator })` 一行接上；缺省 = 变更卡整张不可点",
              "en": "Review exit for changed files (equals official openReview); wire it with `openSessionReview({ mount, locator })`; absent = the change card is not clickable"
            }
          },
          {
            "name": "t",
            "type": "Translate",
            "def": "内置",
            "desc": {
              "zh": "覆盖文案（内置字典已含全部会话文案，中英）",
              "en": "Override copy (the built-in dictionary has all session copy, zh+en)"
            }
          }
        ]
      }
    ],
    "code": [
      {
        "id": "session-usage",
        "lang": "tsx",
        "src": "import { openSessionView, openSessionReview, SessionViewModal } from 'dsh-plugin-core/adv/session'\n\n// 宿主服务由调用方注入：sessions ← dsh-api-session-controller、\n//   uiConversation ← dsh-client-ui-conversation、uiSession ← dsh-client-ui-session（宿主恒在）\nconst view = openSessionView({\n  sessions, uiConversation, sessionId,\n  uiSession,                              // 必填：审批卡 / 题卡活体的唯一数据源\n  retainSource: 'dsh-task-reminder',      // 写进宿主 retainedBy 的键\n  // questionPanels,                      // 可选：题卡被收起后的召回入口\n})\nif (view !== null) {\n  h(SessionViewModal, {\n    sessionId,\n    view,\n    title: '镜像升级日报',                      // 标题行，缺省「会话预览」\n    // 插槽（都可选，缺省不渲染 —— DOM 与不传时一致）：\n    // 标题行加节点，sessionId 行仍在；文字与徽标混排要用 inline-flex，否则徽标贴基线会下沉\n    // title: h('span', { style: { display: 'inline-flex', alignItems: 'center', gap: '6px' } },\n    //   '日报', h(Chip, { size: 'xs' }, '运行中')),\n    // header: h(TaskHead, { taskId }),         // 整块换左侧标题区（含 sessionId 行；归档徽标改挂动作区最前）\n    // headerActions: h(Button, null, '导出'),   // 排在「继续对话」左边（继续对话与 ✕ 恒居右）\n    // bodyHeader: h(ContextBar),               // 会话滚动容器内最顶，随会话滚\n    // bodyFooter: h(SessionSummary),           // 交付文件之后、复制/分支/用量操作行之上；没回复则在最底\n    onClose: () => { view.dispose(); setOpen(false) },   // 关闭必须 dispose\n    // 续聊（可选）：fork 开分支 → 跳官方会话区；缺 openHostSession 才不渲染该入口\n    forkSession: (id, atSeq) => sessions.fork({ sessionId: id, increaseTitle: true, atSeq }),\n    openHostSession: (id) => uiWorkspace.openSession(id),\n    // 暂存输入框（可选）：由调用方 fork + 发首轮 + 跳转\n    onContinue: async (message) => {\n      const child = await forkSession(sessionId)\n      await hostContinue(child, message)\n      openHostSession(child)\n    },\n    // 文件打开出口：给一个落点即可（元素或选择器），核心自带右侧分栏\n    onOpenFile: (path, sid, opts) => openFilePreview({ mount: '#page-row', path, sessionId: sid, line: opts?.line }),\n    // 变更文件审阅：一行打开那次改动的 diff（面板 / 关闭钮全归核心）\n    onOpenReview: (locator) => openSessionReview({ mount: '#page-row', locator }),\n    // 归档态不用传：核心订阅官方 workspaces 快照（apply 里 connectHost 接线一次即可）\n    t,                                          // 可选，覆盖文案\n  })\n}"
      },
      {
        "id": "session-data-chain",
        "lang": "ts",
        "src": "// 数据链（越往上越早）：\n//   sessions.retain(id, { source })  物化 scope\n//     → sessions.binding(id)         取绑定\n//     → session.open()               幂等拉历史尾页\n//     → uiConversation.binding(binding).target('chat')\n//                                     拿 ChatSnapshot：order + nodes（keyed 流）\n//     → session.projections.faceOf('inbox')\n//                                     首轮等待期用户消息（host 投影，冷读也拿得到）\n// 用完必须 view.dispose()，否则会话 scope 不回收。"
      }
    ]
  },
  "utils-overview": {
    "id": "utils-overview",
    "heading": {
      "zh": "概览",
      "en": "Overview"
    },
    "prose": [
      {
        "zh": "零 React、零 DOM、零 design 依赖。装的是「和界面无关的纯方法」。",
        "en": "Zero React, zero DOM, zero design dependency. Pure, UI-agnostic helpers."
      }
    ]
  },
  "date": {
    "id": "date",
    "heading": {
      "zh": "日期",
      "en": "Date"
    },
    "prose": [
      {
        "zh": "全部走本机时区；解析失败一律不抛错、按兜底返回，不编造时间。",
        "en": "All use the local timezone; parse failures never throw — they fall back as specified, never inventing a time."
      },
      {
        "zh": "relativePast 与 relativeFuture 是对偶的：调度表这类展示未来时间的场景必须用 relativeFuture——用 relativePast 会把「3 分钟后」显示成「刚刚」，直接丢语义。",
        "en": "`relativePast` and `relativeFuture` are duals: for future times (e.g. a schedule) you must use `relativeFuture`; using `relativePast` would render \"in 3 minutes\" as \"just now\", losing meaning."
      }
    ],
    "api": [
      {
        "id": "utils-date",
        "rows": [
          {
            "name": "pad2",
            "type": "(value: number | string) => string",
            "def": "—",
            "desc": {
              "zh": "`9` ⇒ `'09'`",
              "en": "`9` ⇒ `'09'`"
            }
          },
          {
            "name": "formatDateTime",
            "type": "(iso, opts?: { seconds?, fallback? }) => string",
            "def": "—",
            "desc": {
              "zh": "解析失败 ⇒ opts.fallback，缺省原串；seconds:true 补 :ss",
              "en": "On parse failure ⇒ opts.fallback (default: the original string); seconds:true appends :ss"
            }
          },
          {
            "name": "formatYmd",
            "type": "(iso, opts?: { fallback? }) => string",
            "def": "—",
            "desc": {
              "zh": "解析失败 ⇒ opts.fallback，缺省 —",
              "en": "On parse failure ⇒ opts.fallback (default —)"
            }
          },
          {
            "name": "formatClock",
            "type": "(iso: string | null | undefined, opts?: { fallback? }) => string",
            "def": "—",
            "desc": {
              "zh": "空值/解析失败 ⇒ opts.fallback，缺省 -",
              "en": "Null/parse failure ⇒ opts.fallback (default -)"
            }
          },
          {
            "name": "formatDurationHms",
            "type": "(ms: number) => string",
            "def": "—",
            "desc": {
              "zh": "不足 1 小时 ⇒ MM:SS；到小时 ⇒ HH:MM:SS（小时两位）；负数/NaN ⇒ -",
              "en": "Under 1h ⇒ MM:SS; with hours ⇒ HH:MM:SS (2-digit hours); negative/NaN ⇒ -"
            }
          },
          {
            "name": "sameCalendarDay",
            "type": "(a: Date, b: Date) => boolean",
            "def": "—",
            "desc": {
              "zh": "本机时区比年月日",
              "en": "Compares year/month/day in local tz"
            }
          },
          {
            "name": "relativePast",
            "type": "(iso, nowMs, translate?) => string",
            "def": "—",
            "desc": {
              "zh": "过去时间 ⇒ 「3 分钟前」；未来/解析失败 ⇒ 「刚刚」",
              "en": "Past ⇒ \"3 minutes ago\"; future/parse failure ⇒ \"just now\""
            }
          },
          {
            "name": "relativeFuture",
            "type": "(iso, nowMs, translate?) => string",
            "def": "—",
            "desc": {
              "zh": "未来时间 ⇒ 「3 分钟后」；解析失败回退 formatYmd",
              "en": "Future ⇒ \"in 3 minutes\"; parse failure falls back to formatYmd"
            }
          },
          {
            "name": "formatRange",
            "type": "(fromIso, toIso, opts?: { seconds? }) => string",
            "def": "—",
            "desc": {
              "zh": "同天 ⇒ 09:00 – 10:30；跨天两端带日期",
              "en": "Same day ⇒ 09:00 – 10:30; across days both ends show dates"
            }
          },
          {
            "name": "overlaps",
            "type": "(aFrom, aTo, bFrom, bTo) => boolean",
            "def": "—",
            "desc": {
              "zh": "半开区间 [from, to)；NaN ⇒ 不重叠",
              "en": "Half-open [from, to); NaN ⇒ no overlap"
            }
          }
        ]
      }
    ]
  },
  "text": {
    "id": "text",
    "heading": {
      "zh": "字符串",
      "en": "String"
    },
    "api": [
      {
        "id": "utils-text",
        "rows": [
          {
            "name": "baseNameOf",
            "type": "(path: string) => string",
            "def": "—",
            "desc": {
              "zh": "取末段；目录尾斜杠不会取成空串",
              "en": "Last segment; a trailing slash never yields empty"
            }
          },
          {
            "name": "safeTrim",
            "type": "(s: string) => string",
            "def": "—",
            "desc": {
              "zh": "去首尾空白",
              "en": "Trim surrounding whitespace"
            }
          },
          {
            "name": "truncateBytes",
            "type": "(s: string, maxBytes: number) => string",
            "def": "—",
            "desc": {
              "zh": "按 UTF-8 字节截断，不切半个字",
              "en": "Truncate by UTF-8 bytes without splitting a char"
            }
          }
        ]
      }
    ]
  },
  "number": {
    "id": "number",
    "heading": {
      "zh": "数字",
      "en": "Number"
    },
    "api": [
      {
        "id": "utils-number",
        "rows": [
          {
            "name": "formatBytes",
            "type": "(bytes: number) => string",
            "def": "—",
            "desc": {
              "zh": "`12 KB` / `3.4 MB`；0 与负数 ⇒ —",
              "en": "`12 KB` / `3.4 MB`; 0 and negatives ⇒ —"
            }
          },
          {
            "name": "formatCount",
            "type": "(n: number) => string",
            "def": "—",
            "desc": {
              "zh": "千分位",
              "en": "Thousands separator"
            }
          }
        ]
      }
    ]
  },
  "http": {
    "id": "http",
    "heading": {
      "zh": "HTTP",
      "en": "HTTP"
    },
    "api": [
      {
        "id": "utils-http",
        "rows": [
          {
            "name": "request",
            "type": "(url, opts?: RequestOptions) => Promise<Response>",
            "def": "—",
            "desc": {
              "zh": "带超时（默认 10s）与 AbortSignal",
              "en": "With timeout (default 10s) and AbortSignal"
            }
          },
          {
            "name": "requestJson",
            "type": "<T>(url, opts?) => Promise<T>",
            "def": "—",
            "desc": {
              "zh": "自动解析 JSON",
              "en": "Parses JSON automatically"
            }
          },
          {
            "name": "HttpError",
            "type": "class extends Error",
            "def": "—",
            "desc": {
              "zh": "带 status；超时抛 AbortError",
              "en": "Carries status; timeout throws AbortError"
            }
          }
        ]
      }
    ],
    "prose": [
      {
        "zh": "RequestOptions：{ timeoutMs?, signal?, method?, body?, headers? }。",
        "en": "`RequestOptions`: { timeoutMs?, signal?, method?, body?, headers? }."
      }
    ]
  },
  "i18n": {
    "id": "i18n",
    "heading": {
      "zh": "多语言",
      "en": "i18n"
    },
    "prose": [
      {
        "zh": "核心提供的固定提示语（控件错误、加载中、空态…）由本包内置中英字典管。",
        "en": "The fixed copy the core ships (control errors, loading, empty states…) is managed by this package’s built-in zh/en dictionary."
      },
      {
        "zh": "边界：插件自己界面的文案由插件自己管，本包不提供插件级 i18n 框架。想覆盖某条文案：给组件传 translate prop，或给自己的场景直接用 t + 自定义字典。",
        "en": "Boundary: a plugin’s own UI copy is the plugin’s responsibility; this package offers no plugin-level i18n framework. To override a string: pass a `translate` prop, or use `t` with your own dictionary."
      },
      {
        "zh": "语言默认跟随宿主：官方 locale 插件把生效语言写进 `<html lang>`（zh → `zh-CN`），本包直接读它 ⇒ 插件不必再接 locale 服务、也不必自己同步。`setLocale` 只是手动覆盖（测试 / 非宿主环境用），调过就不再跟随宿主，传 `null` 恢复跟随。",
        "en": "The language follows the host by default: the official locale plugin writes the active language into `<html lang>` (zh → `zh-CN`) and this package reads it directly, so a plugin needs neither the locale service nor its own sync. `setLocale` is only a manual override (tests / non-host environments); once called it stops following the host, and passing `null` resumes it."
      },
      {
        "zh": "可用 key 全集见 src/utils/i18n.ts 的 UtilMessageKey；要在宿主切语言时重渲组件，顶层调一次 `useLocale()`（ui 导出）。",
        "en": "Full key list: `UtilMessageKey` in `src/utils/i18n.ts`; to re-render on a host language switch, call `useLocale()` (exported from ui) once at the top of a component."
      }
    ],
    "api": [
      {
        "id": "utils-i18n",
        "rows": [
          {
            "name": "setLocale(locale)",
            "type": "('zh' | 'en' | null) => void",
            "def": "不调则跟随宿主",
            "desc": {
              "zh": "手动覆盖语言（测试 / 非宿主）；传 `null` 恢复跟随宿主 `<html lang>`",
              "en": "Manual override (tests / non-host); pass `null` to follow the host `<html lang>` again"
            }
          },
          {
            "name": "getLocale()",
            "type": "() => string",
            "def": "—",
            "desc": {
              "zh": "当前语言（默认跟随宿主）",
              "en": "Current locale (follows the host by default)"
            }
          },
          {
            "name": "t(key, vars?)",
            "type": "(key, vars?) => string",
            "def": "—",
            "desc": {
              "zh": "取文案；{n} 占位由 vars 填",
              "en": "Get copy; {n} placeholders filled by vars"
            }
          },
          {
            "name": "type Translate",
            "type": "(key, vars?) => string",
            "def": "—",
            "desc": {
              "zh": "组件都收这个参数供覆盖",
              "en": "Components accept this to override copy"
            }
          }
        ]
      }
    ]
  },
  "quickstart": {
    "id": "quickstart",
    "heading": {
      "zh": "从零接入",
      "en": "Integrate from scratch"
    },
    "prose": [
      {
        "zh": "从装包到用上各子包的完整路径，示例都是可直接粘贴的最小可用版。",
        "en": "The full path from install to every subpackage, with copy-paste-ready minimal examples."
      },
      {
        "zh": "§0 装包：`react` 是 optional peer，只用 `utils` / `design` 的插件不必装。",
        "en": "§0 Install: `react` is an optional peer — plugins using only `utils`/`design` need not install it."
      },
      {
        "zh": "§1 初始化样式（入口一次）：`id` 必须插件内唯一，多插件同页靠它互不覆盖；变量与类名固定 `dshpc` 前缀，不需传参。",
        "en": "§1 Initialize styles (once at entry): `id` must be unique within the plugin so co-mounted plugins don’t clobber; vars and classes use the fixed `dshpc` prefix, no parameter."
      },
      {
        "zh": "§2 用一个控件：通用 `Picker` 的选项由调用方给（示例里是 `priorities`，不是模型目录）。",
        "en": "§2 Use a control: a generic `Picker` takes its options from the caller (`priorities` in the example, not a model catalog)."
      },
      {
        "zh": "§2 附：选模型不要手搓数组 —— 宿主 `serveModelCatalog(ctx, { path })` 注册只读目录路由，client `connectHost(ctx, { modelsPath: path })` 用同一个 path 常量接上，再渲染 `ModelPicker`；首拉失败核心会退避重试 3 次，供应商 / 模型有增减时打开选择器或切回页面会自动补拉（30s 节流），要立刻刷新再调 `await refreshModelCatalog()`。漏了 `modelsPath` 就是空目录，且不会有报错。",
        "en": "§2a Model selection: never hand-roll a models array. Register `serveModelCatalog(ctx, { path })` on the host, call `connectHost(ctx, { modelsPath: path })` on the client with the same path constant, then render `ModelPicker`. The first load retries 3 times with backoff; opening the picker or returning to the page re-pulls when providers change (throttled to once per 30s), and `await refreshModelCatalog()` forces an immediate refresh. Omitting `modelsPath` leaves the catalog empty, silently."
      },
      {
        "zh": "§3 用通用方法",
        "en": "§3 Use helpers"
      },
      {
        "zh": "§4 接文件浏览：`mount` 必填（预览面板是布局成员，占宽挤窄主区），传页面那层 flex 行——元素或选择器都行，解析不到就放弃、不回落 body；数据面要在宿主 `serveFsRoute` + client `connectFs` 用同一个 path 常量接上，浏览本身不需要会话。",
        "en": "§4 Wire file browsing: `mount` is required (the preview panel is a layout member that takes width); pass the page’s flex row — an element or a selector, and an unresolvable selector abandons the open instead of falling back to `body`. Wire the data face with the same path constant on both sides (`serveFsRoute` / `connectFs`) — browsing itself needs no session."
      },
      {
        "zh": "§5 接会话预览：`openSessionView` 返回 `null` 表示该会话不可解析；拿到 view 后交给 `SessionViewModal`，关闭时记得 `dispose()`。",
        "en": "§5 Wire session preview: `openSessionView` returns `null` when the session cannot be resolved; hand the view to `SessionViewModal` and remember `dispose()` on close."
      },
      {
        "zh": "§6 卸载清理（可选）",
        "en": "§6 Teardown (optional)"
      }
    ],
    "code": [
      {
        "id": "integration-install",
        "lang": "bash",
        "src": "pnpm add dsh-plugin-core"
      },
      {
        "id": "integration-init-style",
        "lang": "ts",
        "src": "// 插件 client 入口\nimport { createStyleKit } from 'dsh-plugin-core/design'\nimport { setStyleKit } from 'dsh-plugin-core/ui'\n\nconst kit = createStyleKit({ id: 'dsh-task-reminder-ui' })\nsetStyleKit(kit)\n// 只需这一行：控件首次渲染时自注入自己那份 CSS，token 也一并登记。"
      },
      {
        "id": "integration-use-control",
        "lang": "tsx",
        "src": "import { Button, Input, Picker, showToast } from 'dsh-plugin-core/ui'\n\nh(Input, { value: name, onChange: setName, placeholder: '任务名', error: nameError })\nh(Button, { variant: 'primary', onClick: save }, '保存')\nh(Picker, {\n  options: priorities,             // [{ value, label }]：通用 Picker 的选项由调用方给\n  value: current,\n  onChange: (v) => setCurrent(v as string),\n  searchable: true,\n  clearable: true,\n})\nshowToast('已保存', { variant: 'success' })"
      },
      {
        "id": "integration-use-model-catalog",
        "lang": "tsx",
        "src": "// paths.ts —— 宿主与 client 共用同一个常量\nexport const MODELS_PATH = '/api/dsh-task-reminder/models'\n\n// 宿主 apply：注册只读模型目录路由\nimport { serveModelCatalog } from 'dsh-plugin-core/host'\nserveModelCatalog(ctx, { path: MODELS_PATH })\n\n// client apply：接同一个 path\nimport { connectHost, refreshModelCatalog, ModelPicker } from 'dsh-plugin-core/ui'\nconnectHost(ctx, { modelsPath: MODELS_PATH })\n\n// 三种形态共用同一份目录，onChange 一律发 provider/id\nh(ModelPicker, { variant: 'cascade', value: current, onChange: setCurrent })\nawait refreshModelCatalog()   // 供应商 / 模型有增减时重拉（Promise）"
      },
      {
        "id": "integration-use-utils",
        "lang": "ts",
        "src": "import { formatDateTime, relativeFuture, formatBytes } from 'dsh-plugin-core/utils'\n\nformatDateTime(task.runAt, { seconds: true })   // 2026-10-18 09:30:05\nrelativeFuture(task.runAt, Date.now())          // 3 分钟后（未来时间用这个）\nformatBytes(file.size)                          // 12 KB"
      },
      {
        "id": "integration-use-explorer",
        "lang": "tsx",
        "src": "import { connectFs, openFilePreview, pickWorkspaceFile } from 'dsh-plugin-core/adv/explorer'\nimport { serveFsRoute } from 'dsh-plugin-core/host'\nimport { FS_PATH } from './paths'   // 自己的常量，宿主与 client 共用\n\n// 宿主 apply：挂只读文件路由（列目录 / 读文件都在它上面，不限工作区）\nserveFsRoute(ctx, { path: FS_PATH })\n// client apply：接同一个常量（connectHost(ctx) 照旧负责工作区快照）\nconnectFs({ path: FS_PATH })\n\n// 预览某文件：右侧分栏（挤窄 row 左边的主区，不是浮在上面）；绝对 / 相对都收\n// 落点给元素或选择器都行（openFilePreview({ mount: '#page-row' })），不必存 ref\nopenFilePreview({ mount: pageRowEl, path: '/abs/ws/docs/requirements.md' })\n\n// 让用户选：锚定按钮旁弹模态，Promise 返回 { path: 绝对路径, isDir, workspaceRel?, workspace? }\nconst picked = await pickWorkspaceFile({ anchor: btn, filter: { exts: ['ts'] } })\nconst folder = await pickWorkspaceFile({ anchor: btn, filter: { dirs: true } })   // 只选文件夹"
      },
      {
        "id": "integration-use-session",
        "lang": "tsx",
        "src": "import { openSessionView, SessionViewModal } from 'dsh-plugin-core/adv/session'\n\n// sessions / uiConversation 同样从 ctx 取出（懒得取就用官方 client 服务）\nconst view = openSessionView({ sessions, uiConversation, sessionId, uiSession, retainSource: 'dsh-task-reminder' })\nif (view !== null) {\n  h(SessionViewModal, {\n    sessionId, view,\n    // 关闭必须释放 retain 引用\n    onClose: () => { view.dispose(); setOpen(false) },\n    // 文件出口：已经点开的那条会话 id 会作为第二参传进来（相对路径 / Office 都按它定位）\n    onOpenFile: (path, sid, opts) => openFilePreview({ mount: pageRowEl, path, sessionId: sid, line: opts?.line }),\n  })\n}"
      },
      {
        "id": "integration-cleanup",
        "lang": "ts",
        "src": "kit.dispose()   // 撤掉 <style> 标签并清空登记域（插件卸载 / HMR）"
      }
    ]
  },
  "reference": {
    "id": "reference",
    "heading": {
      "zh": "接入坑",
      "en": "Pitfalls"
    },
    "prose": [
      {
        "zh": "按踩频排序的常犯错误：",
        "en": "Common mistakes, ranked by frequency:"
      }
    ],
    "api": [
      {
        "id": "integration-pitfalls",
        "rows": [
          {
            "name": "忘了 setStyleKit 就渲染控件",
            "type": "现象：样式晚一帧或落到默认 style id",
            "def": "—",
            "desc": {
              "zh": "入口处先调，再渲染",
              "en": "Call it at entry, then render"
            }
          },
          {
            "name": "指望本包帮你引官方 @deepseek-ai/*",
            "type": "现象：Node 下 ERR_MODULE_NOT_FOUND",
            "def": "—",
            "desc": {
              "zh": "本包 ui 零官方依赖；要用官方件请自行处理平台模块",
              "en": "Our ui has zero official deps; handle platform modules yourself"
            }
          },
          {
            "name": "给 read 少传第三参 range",
            "type": "现象：远端拒：expected 3 business argument(s) … got 2",
            "def": "—",
            "desc": {
              "zh": "一律显式传 {}",
              "en": "Always pass {} explicitly"
            }
          },
          {
            "name": "用 relativePast 显示未来时间",
            "type": "现象：「3 分钟后」显示成「刚刚」",
            "def": "—",
            "desc": {
              "zh": "用 relativeFuture",
              "en": "Use relativeFuture"
            }
          },
          {
            "name": "给通用 Picker 手搓 models 数组",
            "type": "现象：候选写死 / 空目录",
            "def": "—",
            "desc": {
              "zh": "选模型走 ModelPicker + 宿主 serveModelCatalog / client connectHost(ctx, { modelsPath }) 两段式接线",
              "en": "Use ModelPicker with the two-sided serveModelCatalog / connectHost(ctx, { modelsPath }) wiring"
            }
          },
          {
            "name": "connectHost(ctx) 不带 modelsPath",
            "type": "现象：模型目录永远停在 loading，不报错",
            "def": "—",
            "desc": {
              "zh": "模型目录不是快照，必须传宿主注册的同一个 path",
              "en": "The model catalog is an HTTP route, not a snapshot: pass the same path registered on the host"
            }
          },
          {
            "name": "暗色不跟随宿主",
            "type": "现象：插件固守一种明暗",
            "def": "—",
            "desc": {
              "zh": "判据是 body[data-ds-dark-theme]，别用 prefers-color-scheme",
              "en": "Predicate is body[data-ds-dark-theme], not prefers-color-scheme"
            }
          }
        ]
      }
    ]
  },
  "ui-overview": {
    "id": "ui-overview",
    "heading": {
      "zh": "概览",
      "en": "Overview"
    },
    "prose": [
      {
        "zh": "依赖 design。装的是「用 token 搭出来的零件」，直接用，不再自己写原生控件。纯零件不自己取数：选项、当前值都经 props 给（数据通道是插件私有的）。",
        "en": "Depends on design. \"Parts built from tokens\" — use them instead of writing native controls. No self-fetching: options and value come via props (the data channel is plugin-private)."
      },
      {
        "zh": "入口零 `@deepseek-ai/*` 依赖（非宿主环境 import 不崩）。官方 primitives 走独立子路径 `dsh-plugin-core/ui/official`，封装一律从这条通路引。",
        "en": "The entry keeps zero `@deepseek-ai/*` deps (imports never crash outside the host). Official primitives come through the separate subpath `dsh-plugin-core/ui/official`; import them only from there."
      },
      {
        "zh": "定制边界：props 就是定制面，要改行为请组合 props，不要 fork 源码；追加 class/style 只允许补布局，皮肤走 token 覆盖；缺控件请先提需求。",
        "en": "Customization: props are the surface — compose them instead of forking source; appended class/style may only patch layout, skins go through token overrides; raise a request before writing a missing control yourself."
      },
      {
        "zh": "代码编辑走独立子路径 `dsh-plugin-core/ui/code-viewer`：`CodeViewer` 只读（文件预览源码态用的也是它），`CodeEditor` 可编辑，两者共用一份 CodeMirror 底座。只要编辑器可以从更窄的 `dsh-plugin-core/ui/code-editor` 引（同一个控件，不是另一份实现）。重依赖只挂在这两条子路径上，不进 `ui` 主入口，所以不用编辑器的插件不会背上它。",
        "en": "Code editing lives on the separate `dsh-plugin-core/ui/code-viewer` subpath: `CodeViewer` is read-only (also used by file preview source mode) and `CodeEditor` is editable; both share one CodeMirror surface. If you only need the editor, import it from the narrower `dsh-plugin-core/ui/code-editor` (same control, not a second implementation). The heavy dependency stays on these subpaths, off the main `ui` entry, so plugins that never edit code do not carry it."
      }
    ],
    "code": [
      {
        "id": "ui-setup",
        "lang": "ts",
        "src": "import { createStyleKit } from 'dsh-plugin-core/design'\nimport { setStyleKit } from 'dsh-plugin-core/ui'\n\nsetStyleKit(createStyleKit({ id: 'dsh-task-reminder-ui' }))\n// 控件样式不用你挂：每个控件首次渲染时自注入自己那份 CSS（幂等），\n// 用不到的控件其 CSS 也不会进你的包。"
      },
      {
        "id": "ui-code-editor",
        "lang": "ts",
        "src": "import { CodeEditor, CodeViewer } from 'dsh-plugin-core/ui/code-viewer'\n\n// 可编辑：值由调用方存，改一个字就把全文交回来\nh(CodeEditor, {\n  value: draft,\n  onChange: (next) => setDraft(next),\n  path: 'notes.md',\n})\n\n// 只读：原来的查看器（文件预览源码态用的也是它）\nh(CodeViewer, { text: draft, path: 'notes.md', t })"
      }
    ],
    "api": [
      {
        "id": "ui-code-editor-api",
        "rows": [
          {
            "name": "value",
            "type": "string",
            "def": "—",
            "desc": {
              "zh": "CodeEditor 受控文本；控件自己不存状态",
              "en": "Controlled text for CodeEditor; the control keeps no state of its own"
            }
          },
          {
            "name": "onChange",
            "type": "(value: string) => void",
            "def": "—",
            "desc": {
              "zh": "每次编辑回传全文，由调用方决定怎么保存",
              "en": "Emits the full text on every edit; the caller decides how to persist it"
            }
          },
          {
            "name": "path",
            "type": "string",
            "def": "''",
            "desc": {
              "zh": "按扩展名选语法高亮；不传即纯文本",
              "en": "Picks a language by extension; omitted means plain text"
            }
          },
          {
            "name": "height",
            "type": "string",
            "def": "'100%'",
            "desc": {
              "zh": "编辑器高度；无确定高度上下文传 auto 随内容撑高",
              "en": "Editor height; pass auto to grow with content when no fixed height exists"
            }
          },
          {
            "name": "lineNumbers",
            "type": "boolean",
            "def": "true",
            "desc": {
              "zh": "是否显示行号",
              "en": "Whether line numbers are shown"
            }
          },
          {
            "name": "focusLine",
            "type": "number",
            "def": "—",
            "desc": {
              "zh": "挂载 / 换文本后把这一行滚到视口中部",
              "en": "Scrolls this line into the centre after mount or a text change"
            }
          },
          {
            "name": "className / style",
            "type": "string / CSSProperties",
            "def": "—",
            "desc": {
              "zh": "透传给根 div，只补布局，皮肤走 token",
              "en": "Passed to the root div; layout only, skins go through tokens"
            }
          }
        ]
      }
    ]
  },
  "button": {
    "id": "button",
    "heading": {
      "zh": "Button / Segmented",
      "en": "Button / Segmented"
    },
    "prose": [
      {
        "zh": "Button 18 档外观（实心 / 线框 / 无底）。hover / active 走 token 派生色（不用 opacity）。扩展八色（purple/pink/cyan/teal/orange/indigo/rose/slate）为实心面，与 Chip/Card 同源。",
        "en": "Button offers 18 variant tiers (solid / outline / bare). hover/active use token-derived colors (no opacity). The eight extended tiers (purple/pink/cyan/teal/orange/indigo/rose/slate) are solid faces, same source as Chip/Card."
      },
      {
        "zh": "没有独立的图标钮控件：**不传 `children` 就是纯图标钮**，同一个 Button 自动变正方形（边长 = 同档高度，内距归零），此时 `label` 必填、当无障碍名。文字钮、纯图标钮共用一套 variant / size / dense / loading，没有第二套皮肤。（0.36.0 起 `IconButton` 已移除：旧写法 `<IconButton icon={…} label={…} />` 一律改成 `<Button variant=\"ghost\" icon={…} label={…} />`。）",
        "en": "There is no separate icon-button control: **omit `children` and the same Button becomes a square icon button** (side = height of its size step, padding zeroed), with `label` required as the accessible name. Text and icon buttons share one set of variant / size / dense / loading — no second skin."
      },
      {
        "zh": "`dense` 是紧凑图标档：`size` / 高度一律不变，图标放大一档（1em → 1.25em）、内距收紧（`--btn-pad` 从 10/12/14 收到 6），正方形宽高不动。给描边细、缩到 sm 看不清的图标用（如文件类型 / 语言图标）；默认 false，原有按钮外观不变。",
        "en": "`dense` is a compact-icon tier: `size` and height stay put while the icon grows one step (1em → 1.25em) and padding tightens (`--btn-pad` 10/12/14 → 6); the square box does not change. Use it for thin-stroke icons that vanish at `sm` (file-type / language glyphs). Defaults to false, so existing buttons are unchanged."
      },
      {
        "zh": "loading 语义统一：`onClick` 返回 Promise 就转圈（纯图标钮把图标位换成小圈，`aria-label` 不变、补 `aria-busy`），`onBusyChange` 把「在跑」报出去；受控 `loading` 与它取或 —— 别处刷新也能点亮同一颗按钮。转圈期间按钮自己的图标位（`icon` / `iconRight`）全部让位，只留转圈 + 文字。",
        "en": "One loading semantics: a Promise-returning `onClick` spins (an icon-only button swaps its icon for the spinner, keeps `aria-label` and adds `aria-busy`), `onBusyChange` reports \"running\", and the controlled `loading` prop is OR-ed in — an external refresh lights the same button too. While spinning, the button’s own icon slots (`icon` / `iconRight`) all step aside: spinner plus label only."
      },
      {
        "zh": "loading 会把前置圈插进按钮：无 icon 的按钮因此宽出 18px（圈 12 + 间距 6），把旁边的按钮挤开。要完全不跳有两条路：给 `width` 定宽（按最长文案 + 18px 留），或传 `loadingText={false}` 让 loading 时只剩一圈。",
        "en": "Loading inserts the spinner into the button, so a button without an icon grows 18px (12px spinner + 6px gap) and shoves its neighbours. To keep it rock-steady, either set `width` (longest label + 18px) or pass `loadingText={false}` so only the spinner remains while loading."
      },
      {
        "zh": "Segmented：`items`（必填）支持单选 / 多选，`size`（默认 lg；三档总高 24 / 28 / 32）、`bordered`（1px 外框，总高不变）、`multiple`（多选）。外观只有一套：灰底轨道 + 白色选中片，选中片的描边环与阴影由宿主 elevation token 提供（离线兜底值没有那圈环）。选中片配色只经 `tone`：传内置色名（与 Chip 同名的 business / success / warning / danger / purple / pink / cyan / teal / orange / indigo / rose / slate）时底与字由核心定、深浅两主题各自成立；传 `{ bg, fg }` 时两个主题都用调用方这一对颜色（对比度由调用方负责）。段内 `icon` 是前置图标槽（官方图标组件 / 数组 / 自绘节点均可），`label` 也可传节点；顺序固定为 icon → label → count。只有图标（无文字 / 计数 / 角标）时该段自动变正方形（宽 = 段高），读屏名用 `ariaLabel`，缺省退回 `tooltip`。段内 `count`（弱化灰字，选中段内自动跟着选中片字色提亮）/ `badge`（红角标）接受 `number | string`：数字 ≤0 不显示，字符串原样显示（如 `1K` / `99+`）。",
        "en": "Segmented: `items` (required) supports single or multiple selection; `size` (default lg; totals 24 / 28 / 32), `bordered` (1px outer frame, same total height), `multiple` (multi-select). One look only: grey track + white selected pill; its stroke ring and shadow come from the host elevation token (the offline fallback has no ring). The selected pill’s colors go through `tone` only: a built-in color name (business / success / warning / danger / purple / pink / cyan / teal / orange / indigo / rose / slate, same names as Chip) lets the core pick background and text per theme; `{ bg, fg }` uses that pair verbatim in both themes (contrast is the caller’s call). An item’s leading `icon` takes any node (official icon component, array, or custom); `label` also accepts a node; order is always icon → label → count. With only an icon (no label / count / badge) the segment squares itself (width = segment height), and the accessible name comes from `ariaLabel`, falling back to `tooltip`. An item’s `count` (muted text; auto-lightened to follow the selected pill’s text color while selected) and `badge` (red pill) take `number | string`: numbers ≤0 render nothing, strings render as given (e.g. `'1K'` / `'99+'`)."
      },
      {
        "zh": "多选（`multiple`）时每段的最小宽度等于该档段高：最窄也是正方形，文案更长则自然撑成横向长方形，不会出现宽比高还小的竖条；`weekday` 与只有图标的固定方块也由这条下限兜住。",
        "en": "In `multiple` mode every segment has a minimum width equal to its own segment height: the narrowest case is a square, longer labels grow it into a landscape rectangle, and no segment is ever taller than it is wide. Fixed-width squares (`weekday`, icon-only) are clamped by this floor too."
      }
    ],
    "api": [
      {
        "id": "ui-button",
        "rows": [
          {
            "name": "variant",
            "type": "上表 18 档（primary/secondary/danger/success/warning/info/outline/danger-outline/ghost/link + 扩展 purple/pink/cyan/teal/orange/indigo/rose/slate）",
            "def": "'outline'",
            "desc": {
              "zh": "外观档",
              "en": "Appearance tier"
            }
          },
          {
            "name": "size",
            "type": "'sm' | 'md' | 'lg'",
            "def": "'lg'",
            "desc": {
              "zh": "高度档（24 / 28 / 32，有边无边同高）",
              "en": "Height tier (24 / 28 / 32, same height with or without border)"
            }
          },
          {
            "name": "dense",
            "type": "boolean",
            "def": "false",
            "desc": {
              "zh": "**唯一放大档**：高度不变，图标放大、内距收紧；不要改成给图标传 size",
              "en": "**Only enlargement tier**: same height, larger icon and tighter padding; do not pass size to the icon instead"
            }
          },
          {
            "name": "icon",
            "type": "ReactNode",
            "def": "—",
            "desc": {
              "zh": "前置图标（官方图标组件 / 字符串均可）；尺寸由核心 CSS 的 1em 接管，不要传 size，要放大用 dense",
              "en": "Leading icon (official icon component or string); size is owned by the core 1em rule — do not pass size, use dense to enlarge"
            }
          },
          {
            "name": "iconRight",
            "type": "ReactNode",
            "def": "—",
            "desc": {
              "zh": "后置图标（展开箭头、外链）",
              "en": "Trailing icon (expand arrow, external link)"
            }
          },
          {
            "name": "children",
            "type": "ReactNode",
            "def": "—",
            "desc": {
              "zh": "文案 / 内容。**不传就是纯图标钮**（盒子自动正方形），常见搭配是 `variant=\"ghost\"` 无底、`info` 等实心档给底色",
              "en": "Label / content. **Omit it and the button becomes a square icon button**; `variant=\"ghost\"` gives a bare one, solid tiers such as `info` give it a fill"
            }
          },
          {
            "name": "label",
            "type": "string",
            "def": "—",
            "desc": {
              "zh": "无障碍名。只有图标、没有 children 时**必填**（漏了会告警一颗无名按钮）；有文字时可省，传了就覆盖文字名",
              "en": "Accessible name. **Required when there is no children**, otherwise the button has no name; optional with a label, where it overrides the text"
            }
          },
          {
            "name": "color",
            "type": "string",
            "def": "—",
            "desc": {
              "zh": "自定义主色：实心档作底色，线框 / 无底档作主色（字色 + 描边）",
              "en": "Custom main color: background for solid tiers, main color (text + border) for outline/bare"
            }
          },
          {
            "name": "background",
            "type": "string",
            "def": "—",
            "desc": {
              "zh": "自定义底色，与 `color` 正交：`color` 管字/图标/描边，它只管底。用于「浅色底 + 同色系图标」；hover / active 由该底与 `--dshpc-fg` 混出，明暗自动跟随。实心档同时给 `color` 时以它为准。实心档字色是反白，浅底请改用 `outline` / `ghost` + `color`",
              "en": "Custom background, orthogonal to `color` (which owns text/icon/border). Made for tinted fill plus same-hue icon; hover/active are mixed from it with `--dshpc-fg`, so both themes follow. Overrides a solid tier s `color`-as-fill when both are given"
            }
          },
          {
            "name": "loading",
            "type": "boolean",
            "def": "'false'",
            "desc": {
              "zh": "受控 loading：文案前显示同色小圈并自动 disabled（别处刷新也能点亮它）；与「点击自动 loading」取或",
              "en": "Controlled loading: same-color spinner before the label plus auto-disable (an external refresh can light it up too); OR-ed with automatic click loading"
            }
          },
          {
            "name": "loadingText",
            "type": "boolean",
            "def": "true",
            "desc": {
              "zh": "传 false：loading 时清掉文案、把按钮锁在「有文案时」的宽度上、只留一枚居中的圈；settle 后文案与自适应宽度一起还原。文案清掉后读屏靠 aria-label（字符串 children 自动补），首帧就是 loading 时锁不到宽，改用 width",
              "en": "Pass false to drop the label while loading, freeze the button at its labelled width and show a single centred spinner; label and auto width come back on settle. Screen readers fall back to aria-label (auto-filled for string children); a button that starts out loading has no labelled width to freeze — set width instead"
            }
          },
          {
            "name": "onClick",
            "type": "(...) => unknown",
            "def": "—",
            "desc": {
              "zh": "**返回 Promise 即自动 loading**：转圈 + 禁用 + 防连点，settle 后自己恢复；reject 也恢复并把错误打到控制台。同步返回值 = 老行为",
              "en": "**Returning a Promise enables loading automatically**: spinner, disabled, no double-clicks, restored on settle; a rejection also restores and logs the error. Sync return values behave as before"
            }
          },
          {
            "name": "onBusyChange",
            "type": "(busy: boolean) => void",
            "def": "—",
            "desc": {
              "zh": "把「这个按钮正在跑」报出去（配合 `Modal` / `SideSheet` 的 `busy` 锁死关闭），不改变按钮自身行为",
              "en": "Reports \"this button is running\" outward (pair with `busy` on `Modal` / `SideSheet` to lock closing); does not change the button itself"
            }
          },
          {
            "name": "block",
            "type": "boolean",
            "def": "'false'",
            "desc": {
              "zh": "撑满父宽",
              "en": "Fill parent width"
            }
          },
          {
            "name": "width",
            "type": "number | string",
            "def": "—",
            "desc": {
              "zh": "固定宽（px 或任意 CSS 宽度）；与 minWidth / maxWidth 互斥，一旦设定后两者自动失效",
              "en": "Fixed width (px or any CSS width); mutually exclusive with minWidth/maxWidth — once set, the other two are ignored"
            }
          },
          {
            "name": "minWidth",
            "type": "number | string",
            "def": "—",
            "desc": {
              "zh": "最小宽：width 未设时生效，内容不足此宽时以它为准",
              "en": "Minimum width: applies only when width is unset; content shorter than this still takes this width"
            }
          },
          {
            "name": "maxWidth",
            "type": "number | string",
            "def": "—",
            "desc": {
              "zh": "最大宽：width 未设时生效，文字超出折叠成省略号，hover 以跑马灯展开全名",
              "en": "Maximum width: applies only when width is unset; overflowing text collapses to an ellipsis and marquees on hover"
            }
          },
          {
            "name": "children",
            "type": "ReactNode",
            "def": "—",
            "desc": {
              "zh": "文案（由调用方按语言给：中文出中文、英文出英文，中英混排也支持）",
              "en": "Label (caller supplies per locale: zh shows zh, en shows en, mixed is supported)"
            }
          },
          {
            "name": "…rest",
            "type": "原生 button 属性",
            "def": "—",
            "desc": {
              "zh": "type / disabled / aria-* 等原样透传（onClick 见上面那行）；核心不渲染原生 title",
              "en": "type / disabled / aria-* and friends pass through (onClick is documented above); the core never renders a native title"
            }
          }
        ]
      }
    ]
  },
  "input": {
    "id": "input",
    "heading": {
      "zh": "Input 家族（Field.ts）",
      "en": "Input family (Field.ts)"
    },
    "api": [
      {
        "id": "ui-input",
        "rows": [
          {
            "name": "Input",
            "type": "value onChange(v) size(默认 sm) error disabled type icon placeholder inputRef onKeyDown onBlur aria-label hint",
            "def": "—",
            "desc": {
              "zh": "基础输入框；error 描红；hint 给字符串即自动挂标准问号提示；icon 是左侧图标槽（不吃点击，尺寸取 fieldMetricsOf(size).icon）；type=search 时聚焦且有内容才在右侧出清空钮",
              "en": "Basic input; error turns it red; passing hint as a string auto-attaches a standard question-mark hint; icon is the leading icon slot (does not swallow clicks; size from fieldMetricsOf(size).icon); with type=search a clear button appears on the right only while focused and non-empty"
            }
          },
          {
            "name": "PrefixedInput",
            "type": "同 Input + prefix: string",
            "def": "—",
            "desc": {
              "zh": "前置文案（https:// / C:\\）",
              "en": "Leading text (https:// / C:\\)"
            }
          },
          {
            "name": "NumberInput",
            "type": "value: number onChange(v) min max step(默认 1) inputWidth suffix label decreaseLabel increaseLabel hint",
            "def": "—",
            "desc": {
              "zh": "已 clamp；失焦回弹草稿",
              "en": "Already clamped; reverts to draft on blur"
            }
          },
          {
            "name": "Textarea",
            "type": "value onChange(v) placeholder error disabled rows spellCheck(默认关) aria-label hint",
            "def": "—",
            "desc": {
              "zh": "hint 的问号钉在右下角（单行控件则在行尾垂直居中）",
              "en": "hint’s question mark pins to the bottom-right (for single-line controls it centers at the row end)"
            }
          },
          {
            "name": "Checkbox",
            "type": "checked onChange(next) label accentColor disabled",
            "def": "—",
            "desc": {
              "zh": "—",
              "en": "—"
            }
          },
          {
            "name": "fieldMetricsOf(size)",
            "type": "→ { height, font, line, icon, gap }",
            "def": "—",
            "desc": {
              "zh": "自己搭同款输入框时对齐尺寸",
              "en": "Match dimensions when building your own same-style input"
            }
          }
        ]
      }
    ]
  },
  "picker": {
    "id": "picker",
    "heading": {
      "zh": "Picker / WorkspacePicker / ModelPicker",
      "en": "Picker / WorkspacePicker / ModelPicker"
    },
    "prose": [
      {
        "zh": "Picker：单 / 多选、上限、搜索、分组、空态，自绘。键盘：Esc 关、↑↓ 移游标、Enter 选。纯逻辑可单用：`toGroups` / `filterGroups` / `toggleValue` / `toFlatOptions` / `resolveMenuSizing`。`width` / `minWidth` / `maxWidth` 约束整个控件的占位宽度（落在根盒、触发器自动铺满）：定宽忽略另两者；宽度三轴与默认下限（120px）唯一由根盒持有，触发器只铺满、不自带下限，显式给的定宽或下限小于 120px 也按给的值生效，不会被默认值顶破；选中文字再长控件位置也不动，超长只省略号 + hover 跑马灯。菜单靠视口边缘会自动收窄并内收（左右各留 12px），消费方不必处理贴边。下拉内搜索框另走 `searchSizing`（同一套宽度三轴），不传就沿用 CSS 的 100% 铺满；菜单会随 `searchSizing` 的下限自动加宽，不会被菜单的 overflow:hidden 裁掉。菜单里的选项超长同样省略 + hover 跑马灯，不会把菜单撑出横向滚动条。",
        "en": "Picker: single/multiple selection, cap, search, grouping, empty state — self-drawn. Keyboard: Esc closes, ↑↓ move the cursor, Enter selects. Logic reusable standalone: `toGroups` / `filterGroups` / `toggleValue` / `toFlatOptions` / `resolveMenuSizing`. `width`/`minWidth`/`maxWidth` size the control box (the root; the trigger fills it): the root alone owns the triple and its 120px default lower bound, the trigger holds no bound of its own, and an explicit width or min below 120px is honoured verbatim, so a long label never shifts the control. Near a viewport edge the dropdown narrows and shifts back inside (12px on each side), so callers need no edge handling. The search box takes its own `searchSizing` (the same width/minWidth/maxWidth triple) and fills 100% by default; the menu widens with the search box lower bound so it is never clipped by overflow:hidden."
      },
      {
        "zh": "首屏分页：`limit` 按**选项条数**跨组切片，列表末尾「显示更多」（跟在最后一条后，像多一条选项）每点一次再追加 `limit` 条；搜索结果走同一套分页，换搜索词或重新展开都回到首屏。不传 `limit` 就是全量渲染。`PickerOption.keywords` 是可选的单个字符串（调用方自己拼），只和 `label` 拼起来参与大小写不敏感子串匹配，**绝不渲染**——适合任务 UUID 这种「用户能贴、但不该显示」的搜索词。纯逻辑另可单用 `sliceGroups`。",
        "en": "First-page paging: `limit` slices by **option count** across groups; \"Show more\" rendered as the last row of the list appends another `limit` each click. Search results use the same paging and reset to the first page on a new query or reopen. No `limit` means render everything. `PickerOption.keywords` is an optional single string (joined by the caller) that participates in case-insensitive substring matching together with `label` but is **never rendered** — for search terms like a task UUID that users paste but should not see. `sliceGroups` is also exported as pure logic."
      },
      {
        "zh": "WorkspacePicker：数据自带的领域选择器。在插件 apply 里调一次 `connectHost(ctx)`，组件即订阅官方 `workspaces` 快照。未接线 = 空态，不编造数据。控件与搜索框的宽度三轴（`width` / `minWidth` / `maxWidth` / `searchSizing`）与 Picker 同口径；`translate` 覆盖组件与下拉内的全部内置文案。值口径由 `valueKey` 定（默认 `id`，可换 `path` / `title`，自有数据按路径存的不必迁成 UUID）；`onChange` 第二参直接给完整工作区对象，要哪个字段自己取。",
        "en": "WorkspacePicker: a domain picker that brings its own data. Call `connectHost(ctx)` once in the plugin apply and it subscribes to the official `workspaces` snapshot. Unwired = empty state, never fabricated data. Control and search-box sizing (`width` / `minWidth` / `maxWidth` / `searchSizing`) matches Picker; `translate` overrides all built-in copy in the component and its dropdown. `valueKey` picks what the value speaks (default `id`, or `path` / `title`) so data already stored by path needs no migration to UUIDs; the second argument of `onChange` is the full workspace object — take whichever field you need."
      },
      {
        "zh": "ModelPicker：选择模型的完整封装，三种形态共用同一份宿主目录，`onChange` 一律发 `provider/id`：`grouped`（默认）= 一个下拉、供应商做组头；`flat` = 一个下拉、全部模型平铺成「厂商-模型」并带搜索，搜厂商名即可筛；`cascade` = 两个下拉联动，厂商框与模型框都带搜索，换厂商清空模型。**接线是两段式**：宿主 `serveModelCatalog(ctx, { path })` + client `connectHost(ctx, { modelsPath: path })` 用同一个 path 常量，漏了 `modelsPath` 目录永远停在 loading；供应商 / 模型有增减时 `await refreshModelCatalog()` 重拉。`width` / `minWidth` / `maxWidth` 管控件占位宽度（根盒；触发器铺满），`searchSizing` 管所有搜索框，`providerSizing` / `modelSizing` 让联动态两个框分别设宽。旧值已不在目录里时按真实值保留一项并如实提示「候选可能不完整」，不静默丢弃。宿主侧 `serveModelCatalog` 的 `getLlm` 只是可选取值覆盖，不传时核心自行收口（ctx 失活按不可用回 503），消费方不必各自防。首拉失败核心会退避重试 3 次（5xx / 429 / 网络错误；403、404 不重试），三次都失败就停在降级态；打开选择器 / 切回页面时按 30s 节流自动补拉，不需要自己轮询。",
        "en": "ModelPicker: the complete model selector. Three variants share one host catalog and always emit `provider/id`: `grouped` (default) groups models under provider headers in one dropdown; `flat` lists every model as `vendor-model` in one searchable dropdown; `cascade` links two searchable dropdowns (provider then model). **Wiring is two-sided**: `serveModelCatalog(ctx, { path })` on the host and `connectHost(ctx, { modelsPath: path })` on the client with the same path constant — without `modelsPath` the catalog stays `loading` forever; `await refreshModelCatalog()` re-pulls it when providers change. `width`/`minWidth`/`maxWidth` size the control box (root; trigger fills it), `searchSizing` sizes every search box, and `providerSizing`/`modelSizing` size the two cascade boxes separately. A controlled value no longer present in the catalog is retained as-is with an honest \"candidates may be incomplete\" hint instead of being silently dropped. The host-side `getLlm` on `serveModelCatalog` is only an optional override — the core handles a disposed ctx itself and answers 503, so consumers need not guard it. The first load retries up to 3 times with backoff (5xx / 429 / network only; 403 and 404 stop immediately) and then stays degraded; opening the picker or returning to the page re-pulls at most once per 30s, so no polling is needed."
      }
    ],
    "api": [
      {
        "id": "ui-picker",
        "rows": [
          {
            "name": "groups / options",
            "type": "PickerGroup[] / PickerOption[]",
            "def": "—",
            "desc": {
              "zh": "二选一；options 会被当成一个无标题组",
              "en": "One of the two; options is treated as a single untitled group"
            }
          },
          {
            "name": "value / defaultValue",
            "type": "string | string[]",
            "def": "—",
            "desc": {
              "zh": "给了 value 即受控；否则内部管",
              "en": "Passing value makes it controlled; otherwise it manages internally"
            }
          },
          {
            "name": "onChange",
            "type": "(v: string | string[]) => void",
            "def": "—",
            "desc": {
              "zh": "单选回 string，多选回 string[]",
              "en": "Single returns string, multiple returns string[]"
            }
          },
          {
            "name": "mode",
            "type": "'single' | 'multiple'",
            "def": "'single'",
            "desc": {
              "zh": "—",
              "en": "—"
            }
          },
          {
            "name": "max",
            "type": "number",
            "def": "—",
            "desc": {
              "zh": "多选上限；到上限其余项置灰 + 提示（不静默截断）",
              "en": "Multiple-select cap; at cap others grey out + a hint (no silent truncation)"
            }
          },
          {
            "name": "searchable",
            "type": "boolean",
            "def": "'false'",
            "desc": {
              "zh": "显示搜索框；展开菜单时自动聚焦搜索框",
              "en": "Shows a search box; auto-focuses it when the menu opens"
            }
          },
          {
            "name": "limit",
            "type": "number",
            "def": "—",
            "desc": {
              "zh": "首屏显示的选项条数（跨组计）；列表末尾「显示更多」每次再追加同样条数，搜索结果同样分页。不传 = 全量",
              "en": "Options shown on the first page (counted across groups); \"Show more\" appends the same amount each click, search results included. Omitted = all"
            }
          },
          {
            "name": "options[].keywords",
            "type": "string",
            "def": "—",
            "desc": {
              "zh": "只参与搜索、不渲染的额外关键词（单个字符串，调用方自行拼接）",
              "en": "Extra search-only keyword, never rendered (one string, joined by the caller)"
            }
          },
          {
            "name": "align",
            "type": "'left' | 'center'",
            "def": "'left'",
            "desc": {
              "zh": "触发器文字对齐",
              "en": "Trigger text alignment"
            }
          },
          {
            "name": "clearable",
            "type": "boolean",
            "def": "'false'",
            "desc": {
              "zh": "单选时列表顶部多一项「不选」",
              "en": "In single mode, adds a \"none\" item at the top of the list"
            }
          },
          {
            "name": "placeholder",
            "type": "string",
            "def": "内置「请选择」",
            "desc": {
              "zh": "—",
              "en": "—"
            }
          },
          {
            "name": "degraded",
            "type": "boolean",
            "def": "'false'",
            "desc": {
              "zh": "候选可能不完整 ⇒ 顶部如实提示，不编造",
              "en": "Candidates may be incomplete ⇒ honest top hint, no fabrication"
            }
          },
          {
            "name": "error",
            "type": "boolean",
            "def": "'false'",
            "desc": {
              "zh": "校验不通过：触发器描红（与 Input / Textarea 同口径，只描边框）",
              "en": "Validation failed: red trigger border (same treatment as Input / Textarea)"
            }
          },
          {
            "name": "size",
            "type": "'sm' | 'md' | 'lg'",
            "def": "'md'",
            "desc": {
              "zh": "—",
              "en": "—"
            }
          },
          {
            "name": "placement",
            "type": "'down' | 'up'",
            "def": "'down'",
            "desc": {
              "zh": "触发器靠近视口底部时用 up",
              "en": "Use up when the trigger is near the viewport bottom"
            }
          },
          {
            "name": "closeOnSelect",
            "type": "boolean",
            "def": "多选 false / 单选恒关",
            "desc": {
              "zh": "选中后是否收起",
              "en": "Whether to collapse after selection"
            }
          },
          {
            "name": "showLabels",
            "type": "boolean",
            "def": "'true'",
            "desc": {
              "zh": "多选时触发器列出已选项，而非只显示「已选 N 项」",
              "en": "In multiple mode the trigger lists selected items instead of just \"N selected\""
            }
          },
          {
            "name": "icon",
            "type": "ReactNode",
            "def": "—",
            "desc": {
              "zh": "触发器文字前的图标",
              "en": "Icon before the trigger text"
            }
          },
          {
            "name": "hint",
            "type": "string",
            "def": "—",
            "desc": {
              "zh": "问号提示文字：自动在触发器后挂标准 FieldHint",
              "en": "Hint text: auto-attaches a standard FieldHint after the trigger"
            }
          },
          {
            "name": "className",
            "type": "string",
            "def": "—",
            "desc": {
              "zh": "定制外边距 / 布局（宽度走 width 三轴）",
              "en": "Custom margin / layout (use the width axes for sizing)"
            }
          },
          {
            "name": "width",
            "type": "number | string",
            "def": "—",
            "desc": {
              "zh": "定宽（px 或任意 CSS 长度，含百分比 clamp）；给了即忽略 minWidth / maxWidth，控件根盒锁定此宽、触发器铺满；选中文字再长控件也不动，超长只省略 + hover 跑马灯",
              "en": "Fixed width (px or any CSS length, including percentage clamp); overrides minWidth/maxWidth and locks the control box; the trigger fills it and long labels never shift the control (overflow elides + hover marquee)"
            }
          },
          {
            "name": "minWidth",
            "type": "number | string",
            "def": "120px（控件默认）",
            "desc": {
              "zh": "最小宽（默认下限由根盒持有）；显式给的值小于默认值也生效，内容不到此宽控件不更窄",
              "en": "Minimum width (the root owns the default lower bound); an explicit value below the default is honoured, and the control never gets narrower than the result"
            }
          },
          {
            "name": "maxWidth",
            "type": "number | string",
            "def": "100%（CSS 默认）",
            "desc": {
              "zh": "最大宽；内容超过此宽则省略 + hover 跑马灯",
              "en": "Maximum width; overflow elides + hover marquee"
            }
          },
          {
            "name": "searchSizing",
            "type": "PickerSizing",
            "def": "—",
            "desc": {
              "zh": "下拉内搜索框宽度三轴 `{ width?, minWidth?, maxWidth? }`；不传铺满菜单宽度。菜单随设定下限自动加宽，不会被裁（纯逻辑 `resolveMenuSizing`）",
              "en": "Search-box sizing `{ width?, minWidth?, maxWidth? }`; omitted fills the menu. The menu widens with its lower bound so it is never clipped (`resolveMenuSizing`)"
            }
          },
          {
            "name": "ariaLabel",
            "type": "string",
            "def": "—",
            "desc": {
              "zh": "无障碍名",
              "en": "Accessible name"
            }
          },
          {
            "name": "translate",
            "type": "Translate",
            "def": "内置",
            "desc": {
              "zh": "覆盖文案",
              "en": "Override copy"
            }
          }
        ]
      },
      {
        "id": "ui-workspace-picker",
        "rows": [
          {
            "name": "valueKey",
            "type": "'id' | 'path' | 'title'",
            "def": "'id'",
            "desc": {
              "zh": "value / onChange 第一参用工作区的哪个字段：id = workspaceId、path = 宿主 realpath、title = 显示名。宿主没给该字段、或两个工作区撞值的那一行置灰保留（不静默丢，也不回落别的口径）",
              "en": "Which workspace field the first argument speaks: id = workspaceId, path = host realpath, title = display name. Rows whose field is missing or duplicated stay visible but disabled (never silently dropped, never falling back to another field)"
            }
          },
          {
            "name": "value / defaultValue / onChange(value, item)",
            "type": "第一参是该口径的字符串，'' = 「所有工作区」；第二参是该工作区的完整对象（title / path / sessionIds / updatedAt 都在），多选给数组且与第一参同序；「所有工作区」与清空给 undefined",
            "def": "—",
            "desc": {
              "zh": "想用哪个字段直接从对象取，不必自己回查快照；查不到的旧值不编造对象",
              "en": "Take whichever field you need straight from the object instead of re-querying the snapshot; a value absent from the snapshot yields no fabricated object"
            }
          },
          {
            "name": "allowDefault / defaultLabel",
            "type": "「所有工作区」默认项：默认提供、置顶、只在单选出现；选中发 ''；false 关掉",
            "def": "—",
            "desc": {
              "zh": "文案可改",
              "en": "Text is customizable"
            }
          },
          {
            "name": "mode / max",
            "type": "单选 / 多选 / 上限（到上限已选项仍可反选）",
            "def": "—",
            "desc": {
              "zh": "—",
              "en": "—"
            }
          },
          {
            "name": "placeholder",
            "type": "string",
            "def": "默认「工作区」",
            "desc": {
              "zh": "想叫「选择工作区」就传它",
              "en": "Pass it if you want \"选择工作区\""
            }
          },
          {
            "name": "ariaLabel",
            "type": "string",
            "def": "—",
            "desc": {
              "zh": "无障碍名（下拉自己没有可见标签时传它）",
              "en": "Accessible name when the dropdown has no visible label"
            }
          },
          {
            "name": "error",
            "type": "boolean",
            "def": "'false'",
            "desc": {
              "zh": "校验不通过：描红（与 Picker / Input 同口径）",
              "en": "Validation failed: red border, same as Picker / Input"
            }
          },
          {
            "name": "emptyLabel",
            "type": "string",
            "def": "内置「暂无可选」",
            "desc": {
              "zh": "宿主一个工作区都没有时的触发器文案；此时控件自动禁用（消费方拿不到候选数组，判不了空）",
              "en": "Trigger text when the host has no workspace; the control is disabled automatically since callers cannot see the candidate array"
            }
          },
          {
            "name": "icon",
            "type": "ReactNode",
            "def": "—",
            "desc": {
              "zh": "触发器前置图标：不传 = 默认文件夹；null = 不显示；传元素 = 自定义",
              "en": "Leading trigger icon: omitted = default folder; null = hidden; element = custom"
            }
          },
          {
            "name": "width / minWidth / maxWidth",
            "type": "number | string",
            "def": "—",
            "desc": {
              "zh": "控件宽度三轴（与 Picker 同名同义）",
              "en": "Control sizing, same as Picker"
            }
          },
          {
            "name": "searchSizing",
            "type": "PickerSizing",
            "def": "—",
            "desc": {
              "zh": "下拉内搜索框宽度三轴；菜单会跟着自动加宽",
              "en": "Search-box sizing; the menu widens with it"
            }
          },
          {
            "name": "translate",
            "type": "Translate",
            "def": "内置",
            "desc": {
              "zh": "覆盖组件与下拉内的全部内置文案",
              "en": "Overrides all built-in copy in the component and its dropdown"
            }
          }
        ]
      },
      {
        "id": "ui-model-picker",
        "rows": [
          {
            "name": "variant",
            "type": "'grouped' | 'flat' | 'cascade'",
            "def": "'grouped'",
            "desc": {
              "zh": "grouped = 一个下拉按供应商分组；flat = 一个下拉把全部模型平铺成「厂商-模型」并带搜索；cascade = 两个下拉联动、都带搜索（换供应商清空已选）",
              "en": "grouped = one grouped dropdown; flat = one dropdown listing every model as vendor-model with search; cascade = two linked searchable dropdowns (switching provider clears selection)"
            }
          },
          {
            "name": "width / minWidth / maxWidth",
            "type": "number | string",
            "def": "—",
            "desc": {
              "zh": "控件宽度三轴（与 Picker 同名同义）；cascade 的模型框也用它，除非给了 modelSizing",
              "en": "Control sizing, same as Picker; also sizes the cascade model box unless modelSizing is given"
            }
          },
          {
            "name": "searchSizing",
            "type": "PickerSizing",
            "def": "—",
            "desc": {
              "zh": "所有搜索框的宽度三轴；三种形态、cascade 两个框统一生效",
              "en": "Sizing for every search box in all three variants, including both cascade boxes"
            }
          },
          {
            "name": "providerSizing / modelSizing",
            "type": "PickerSizing",
            "def": "跟随 width / minWidth / maxWidth",
            "desc": {
              "zh": "cascade 的厂商框 / 模型框分别设宽；不传就跟随通用宽度",
              "en": "Separate sizing for the cascade provider / model box; omitted follows the common width"
            }
          },
          {
            "name": "allowDefault / defaultLabel",
            "type": "「默认模型」选项：默认提供；false 关闭；选中发 ''",
            "def": "—",
            "desc": {
              "zh": "文案可传 defaultLabel",
              "en": "Pass defaultLabel for the text"
            }
          },
          {
            "name": "placeholder",
            "type": "string",
            "def": "默认「模型」",
            "desc": {
              "zh": "icon：不传 = 默认星形；null = 不显示；传元素 = 自定义",
              "en": "icon: omitted = default star; null = hidden; element = custom"
            }
          },
          {
            "name": "className",
            "type": "string",
            "def": "—",
            "desc": {
              "zh": "组件根元素：grouped / flat 落在 Picker 根，cascade 落在两框外层 row",
              "en": "Root element: the Picker root for grouped/flat, the outer row for cascade"
            }
          },
          {
            "name": "rowClassName",
            "type": "string",
            "def": "—",
            "desc": {
              "zh": "cascade 外层 row 的附加类名（控制两框间距 / 布局）",
              "en": "Extra class for the cascade outer row (gap / layout)"
            }
          },
          {
            "name": "providerClassName / modelClassName",
            "type": "string",
            "def": "—",
            "desc": {
              "zh": "cascade 厂商框 / 模型框各自的类名",
              "en": "Class for the cascade provider / model box"
            }
          },
          {
            "name": "refreshModelCatalog()",
            "type": "(path?: string) => Promise<ModelCatalogState>",
            "def": "—",
            "desc": {
              "zh": "供应商 / 模型有增减时重拉目录；不传 path 用 connectHost 记下的那个；未接线则 reject",
              "en": "Re-pull the catalog when providers change; omit path to reuse the wired one; rejects if unwired"
            }
          },
          {
            "name": "透传 Picker",
            "type": "value / defaultValue / onChange / clearable / searchable / hint / size / placement / disabled / degraded / translate",
            "def": "—",
            "desc": {
              "zh": "同 Picker 同名参数",
              "en": "Same-named params as Picker"
            }
          }
        ]
      }
    ],
    "code": [
      {
        "id": "ui-workspacepicker-example",
        "lang": "tsx",
        "src": "import { WorkspacePicker, connectHost } from 'dsh-plugin-core/ui'\n\n// apply(ctx) 里：connectHost(ctx)\nh(WorkspacePicker, {\n  valueKey: 'path', // 值口径 = 工作区路径（默认 'id' = workspaceId）\n  value: curPath,\n  onChange: (path, ws) => {\n    setPath(path)\n    setTitle(ws?.title) // 第二参是完整工作区对象：title / path / sessionIds / updatedAt 随便取\n  },\n  clearable: true,\n})"
      },
      {
        "id": "ui-modelpicker-example",
        "lang": "tsx",
        "src": "// paths.ts —— 宿主与 client 共用同一个常量\nexport const MODELS_PATH = '/api/dsh-task-reminder/models'\n\n// 宿主 apply：注册只读模型目录路由\nimport { serveModelCatalog } from 'dsh-plugin-core/host'\nserveModelCatalog(ctx, { path: MODELS_PATH })\n\n// client apply：接同一个 path\nimport { connectHost, refreshModelCatalog, ModelPicker } from 'dsh-plugin-core/ui'\nconnectHost(ctx, { modelsPath: MODELS_PATH })\n\n// 三种形态共用同一份目录，onChange 一律发 provider/id\nh(ModelPicker, { variant: 'cascade', value: current, onChange: setCurrent })\nawait refreshModelCatalog()   // 供应商 / 模型有增减时重拉（Promise）"
      }
    ]
  },
  "split-group": {
    "id": "split-group",
    "heading": {
      "zh": "SplitGroup（组合选择框）",
      "en": "SplitGroup (combined selectors)"
    },
    "prose": [
      {
        "zh": "只做一件事：把两个控件在**外观上**焊成一体——外框、圆角、两格之间那条 1px 分隔、整体聚焦圈都由外壳画；内件仍是原来的控件（它们把边框、底色、圆角交出来）。形态随便换：滑块 + 下拉、下拉 + 下拉，外壳不变。",
        "en": "Does one thing: welds two controls into one **visually** — outer frame, corner radius, the 1px divider between the cells and the shared focus ring all come from the shell; the inner controls stay the original ones (they hand over border, background and radius). Swap the cells freely: segmented + dropdown, dropdown + dropdown — the shell does not change."
      },
      {
        "zh": "外壳**不持状态、不出联动回调**：联动就是让左格自己的 `onChange` 去改右格的数据源，两个控件原本怎么用，拼起来还怎么用。固定两格，不做多格。",
        "en": "The shell holds **no state and emits no linking callback**: linking means the left cell’s own `onChange` updates the right cell’s data. Each control behaves exactly as it does on its own. Exactly two cells, never more."
      },
      {
        "zh": "高度不写死：内件按自己的 `size`（sm 24 / md 28 / lg 32）撑开，外壳跟着长，两格传**同一个 size** 才逐像素等高。下拉菜单 portal 到 body，不受外壳 `overflow:hidden` 裁剪。",
        "en": "Height is never hard-coded: each cell grows to its own `size` (sm 24 / md 28 / lg 32) and the shell follows; give both cells the **same size** for pixel-identical heights. Menus portal to body, so the shell’s `overflow:hidden` never clips them."
      }
    ],
    "api": [
      {
        "id": "ui-split-group",
        "rows": [
          {
            "name": "children",
            "type": "ReactNode",
            "def": "—",
            "desc": {
              "zh": "两格内容（左、右）；元素顺序即布局顺序",
              "en": "Two cells (left, right); order is layout order"
            }
          },
          {
            "name": "label",
            "type": "string",
            "def": "—",
            "desc": {
              "zh": "无障碍组名（role=group）",
              "en": "Accessible group name (role=group)"
            }
          },
          {
            "name": "id / className / style",
            "type": "string / string / CSSProperties",
            "def": "—",
            "desc": {
              "zh": "锚点 / 只补布局，不覆盖皮肤",
              "en": "Anchor / layout-only additions, never skin overrides"
            }
          }
        ]
      }
    ],
    "code": [
      {
        "id": "ui-splitgroup-example",
        "lang": "tsx",
        "src": "import { SplitGroup, Segmented, Picker } from 'dsh-plugin-core/ui'\n\n// 两格焊成一体：外框 / 圆角 / 中间 1px 分隔 / 整体聚焦圈都由外壳画\n// 联动不归外壳管 —— 左格选完，在它自己的 onChange 里改右格的数据\nh(SplitGroup, null,\n  h(Segmented, { size: 'md', items: periods, value: period, onChange: (v) => { setPeriod(v); setBucket('') } }),\n  h(Picker, { size: 'md', options: bucketsOf(period), value: bucket, onChange: setBucket, clearable: true }),\n)\n\n// 两个下拉同样只是换内件，外壳不变\nh(SplitGroup, null,\n  h(Picker, { size: 'md', options: scopes, value: scope, onChange: setScope }),\n  h(Picker, { size: 'md', options: membersOf(scope), value: member, onChange: setMember, searchable: true }),\n)"
      }
    ]
  },
  "input-group": {
    "id": "input-group",
    "heading": {
      "zh": "InputGroup（组合输入框）",
      "en": "InputGroup (input with actions)"
    },
    "prose": [
      {
        "zh": "输入框 + 后置按钮组焊成一体，外观与 SplitGroup 同一套口径（外框 / 圆角 / 相邻 1px 分隔 / 整体聚焦圈都由外壳画，内件把自己的边框、圆角交出来）。区别是这里**持状态**：值受控于调用方，提交点与撤销栈在控件内部。",
        "en": "An input and a trailing button group welded into one shell, using the same skin rules as SplitGroup (frame, radius, 1px dividers and the focus ring all come from the shell; inner controls hand over their border and radius). The difference: this one **holds state** — the value is controlled by the caller, while commit points and the undo stack live inside."
      },
      {
        "zh": "按钮可以是任意多枚（返回 + 确定、图标 / 图文 / 纯文字）；`label` 是前置标题，与输入框同格灰底。`size` 三档（sm 24 / md 28 / lg 32），要别的就传 `height`（px），内件跟着撑满。",
        "en": "Any number of buttons (back + confirm; icon / icon+text / text only); `label` is a leading title sharing the cell with a sunken background. Three sizes (sm 24 / md 28 / lg 32); pass `height` in px for anything else and the inner controls fill it."
      },
      {
        "zh": "撤销口径：Enter / 失焦 / 点任一动作 = 一次提交，提交前的值进栈；点撤销弹回栈顶、栈空时按钮禁用。父级直接改 `value`（如外部清空）不算编辑，不进栈。",
        "en": "Undo semantics: Enter / blur / clicking any action is one commit, and the value before it is pushed; the undo button pops the top and is disabled while the stack is empty. A `value` change made directly by the parent (such as an external clear) is not an edit and never enters the stack."
      }
    ],
    "api": [
      {
        "id": "ui-input-group",
        "rows": [
          {
            "name": "value / onChange(v)",
            "type": "string / (v: string) => void",
            "def": "—",
            "desc": {
              "zh": "受控值",
              "en": "Controlled value"
            }
          },
          {
            "name": "label",
            "type": "string",
            "def": "—",
            "desc": {
              "zh": "前置标题（同格灰底）；同时作为整组无障碍名的兜底",
              "en": "Leading title in the same cell (sunken background); also the fallback accessible name for the group"
            }
          },
          {
            "name": "actions",
            "type": "InputGroupAction[]",
            "def": "—",
            "desc": {
              "zh": "{ icon?, label?, variant?, disabled?, width?, loadingText?, ariaLabel?, onClick }；只给 icon 就是同一个 Button 的正方形纯图标形态（ariaLabel 必给），给 label 就是文字钮；variant 默认 info，语义色就用 Button 现成的档（success / info / warning / danger），不另调色；**onClick 返回 Promise 时那枚按钮自动转圈禁用**，不用自己传 loading；转圈会把按钮撑宽并挤窄输入框，用 width 或 loadingText={false} 压住",
              "en": "{ icon?, label?, variant?, disabled?, width?, loadingText?, ariaLabel?, onClick }; icon-only is the same Button squared (pass ariaLabel), a label renders a text button; variant defaults to info — for a semantic colour pass Button’s own variant (success / info / warning / danger) instead of a custom colour; **a Promise-returning onClick spins and disables that button** — no loading prop to manage; spinning widens the button and squeezes the input, so hold it with width or loadingText={false}"
            }
          },
          {
            "name": "undoable / undoLabel",
            "type": "boolean / string",
            "def": "false / '撤销'",
            "desc": {
              "zh": "最前面加撤销钮，回到上一次提交前的值",
              "en": "Prepends an undo button returning to the value before the last commit"
            }
          },
          {
            "name": "size / height",
            "type": "'sm' | 'md' | 'lg' / number(px)",
            "def": "'lg' / —",
            "desc": {
              "zh": "height 给了就压过 size 档",
              "en": "height overrides the size preset"
            }
          },
          {
            "name": "error / disabled",
            "type": "boolean",
            "def": "—",
            "desc": {
              "zh": "error 描红整组；disabled 禁用输入与所有按钮",
              "en": "error turns the whole shell red; disabled disables the input and every button"
            }
          },
          {
            "name": "onSubmit(v)",
            "type": "(v: string) => void",
            "def": "—",
            "desc": {
              "zh": "Enter 提交（同时记一次撤销点）",
              "en": "Enter submit (also records an undo point)"
            }
          },
          {
            "name": "hint",
            "type": "string",
            "def": "—",
            "desc": {
              "zh": "整组后面挂标准 FieldHint",
              "en": "Attaches a standard FieldHint after the whole group"
            }
          },
          {
            "name": "placeholder / aria-label / id / className / style",
            "type": "string",
            "def": "—",
            "desc": {
              "zh": "占位 / 无障碍名 / 锚点 / 只补布局",
              "en": "Placeholder / accessible name / anchor / layout-only additions"
            }
          }
        ]
      }
    ],
    "code": [
      {
        "id": "ui-inputgroup-example",
        "lang": "tsx",
        "src": "import { InputGroup } from 'dsh-plugin-core/ui'\n\n// 输入框 + 按钮组焊成一体；label 是前置标题，undoable 在最前面加撤销钮\nh(InputGroup, {\n  label: '任务名',\n  value: name, onChange: setName,\n  undoable: true,\n  onSubmit: save,                       // Enter 提交（提交点也会进撤销栈）\n  actions: [\n    { label: '返回', variant: 'ghost', onClick: back },\n    { label: '确定', variant: 'success', onClick: save },   // 语义色直接传档，不自己调色\n  ],\n})\n\n// 按钮三形：纯图标（正方形，ariaLabel 给读屏）/ 图标 + 文字 / 纯文字；size 三档\nh(InputGroup, {\n  size: 'md', value: kw, onChange: setKw,\n  actions: [\n    { icon: h(IconRefreshOutlineRegular, null), ariaLabel: '重置', onClick: reset },\n    { icon: h(IconSearchOutlineRegular, null), label: '搜索', onClick: search },\n  ],\n})\n\n// 高度自定义：height 直接给 px，压过 size 档（内件跟着撑满）\nh(InputGroup, {\n  value: kw, onChange: setKw, height: 44,\n  actions: [{ label: '确定', onClick: save }],\n})"
      }
    ]
  },
  "datetime-picker": {
    "id": "datetime-picker",
    "heading": {
      "zh": "DateTimePicker（日期时间选择）",
      "en": "DateTimePicker (date & time)"
    },
    "prose": [
      {
        "zh": "一个控件覆盖全部诉求：`mode` 选 `single`（一个时刻）/ `range`（时间段——触发器是**一个整条**：两个日期区 + 中间样式画的灰隔条，点整条展开；弹层里左右两块独立日历分别选）；`precision` 选 `day` / `hour` / `minute` / `second`。值为本地 ISO（`YYYY-MM-DDTHH:mm:ss.SSS`），毫秒恒三位。",
        "en": "One control covers everything: `mode` picks `single` (one instant) or `range` (a span — the trigger is **one bar**: two date zones + a CSS-drawn grey separator, click anywhere to expand; two independent calendars side by side in the popup); `precision` picks `day` / `hour` / `minute` / `second`. Values are local ISO (`YYYY-MM-DDTHH:mm:ss.SSS`), milliseconds always three digits."
      },
      {
        "zh": "补全口径：起始端把未选单位归零（day ⇒ `00:00:00.000`），结束端拉满（day ⇒ `23:59:59.999`；hour ⇒ `H:59:59.999`；second 不动）。数据库只收到秒时 `23:59:59.999` 退化为「当天最后一秒」，语义不坏，无需特殊处理。",
        "en": "Fill rules: the start floors unselected units (day ⇒ `00:00:00.000`), the end ceils them (day ⇒ `23:59:59.999`; hour ⇒ `H:59:59.999`; second stays exact). If a DB stores seconds only, `23:59:59.999` degrades to \"last second of the day\" — semantics intact, nothing special to do."
      },
      {
        "zh": "显示口径：传出的数据恒是完整本地 ISO（到毫秒），但**显示只到 precision**——day 只出日期（不出现时分秒），hour / minute 到分，second 才出秒。调用方传的精度就是用户看到的精度。",
        "en": "Display rule: emitted data is always a complete local ISO (to milliseconds), but **display stops at the precision** — day shows the date only (no clock), hour/minute stop at minutes, second shows seconds. The precision you pass is exactly what the user sees."
      },
      {
        "zh": "弹层与 Picker 同机制（floating-ui 浮层、贴边翻转、点外关闭、无遮罩）：两个端框 + 两块独立月历（左开始、右结束，各选各的，不标跨度）+ 每端自己的时/分/秒步进（▲▼、直接键入、↑↓ 键——不用逐格点 60 分钟；**时间不强制先选日期**，「确定」时没选日期就不传数据）。快捷键：day 精度叫「今天」（只置日期），带时分秒的叫「现在」（日期 + 时间一起置，之后可再改）。草稿态，「确定」才 onChange；Esc / 点外 = 丢弃。日历键盘：方向键移动、PageUp/Down 换月、Home/End 月内首尾、Enter 选中。结束早于开始时「确定」置灰并提示。",
        "en": "The popup shares Picker’s mechanics (floating-ui layer, edge flip, outside-click close, no mask): two end boxes + two independent calendars (left = start, right = end, each picks its own, no span marking) + per-end hour/minute/second steppers (▲▼, direct typing, ↑↓ keys — no clicking through 60 minutes; **time never requires picking a date first** — on confirm, no date means no data emitted). Quick button: \"Today\" at day precision (date only), \"Now\" when hours/minutes/seconds are on (sets date + time together, editable afterwards). Draft state; onChange only on confirm; Esc / outside = discard. Calendar keys: arrows move, PageUp/Down change month, Home/End jump to month bounds, Enter selects. When end precedes start, confirm greys out with a hint."
      },
      {
        "zh": "`presets` 只在 range 生效：弹层拆成左区（两个端框 + 两块日历，同宽、上下对齐）与右侧一整列快捷按钮（从端框那行竖排到日历底部，一条竖线隔开，按钮多了自己滚）。**列宽固定容下英文缩写最长那档**（中文两字居中），列高严格等于左侧日历区，档位多了只在列内滚动、不把弹层撑高；按钮文字居中。快捷按钮（`size=\"sm\"`）与两个端框（`size=\"md\"`）**都复用核心 `Button`**（选中态走 `color` 轴），不另写皮肤、圆角与全站一致；`label` 由调用方给，给 `{ zh, en }` 双语对象即随 `setLocale` 自动切换（核心不内置文案）。`expr` 用 Grafana / Elasticsearch 的 date math 子集——`now/d` 今天、`now-1d/d` 昨天、`now/w` 本周、`now-1w/w` 上周、`now/M` 本月、`now-1M/M` 上月、`now/Q` 本季度、`now-1Q/Q` 上季度、`now/y` 今年、`now-1y/y` 去年（`Q` 季、`M` 月、`m` 分），`expr: null` 即清空起止。点一下只把两端填进弹层草稿、面板不关，当场看得见两端与日历一起变；**点「确定」才 onChange**（不点确定，外面那个触发器不变）。选中态只按当前起止与各项算出的起止逐一比对：撞上就亮，一个没撞上就整排不亮（不显示「自定义」）；每次渲染按当天重算，不用记状态。",
        "en": "`presets` applies to range only: the popup splits into a left zone (two end boxes + two calendars, same width and aligned) and one full-height shortcut column on the right (runs from the end-box row down past the calendars, separated by a vertical rule, scrolls when crowded). **Column width is fixed to fit the longest short English label** (two Chinese characters sit centered), its height exactly matches the left calendar zone, and extra items scroll inside the column without growing the popup; button text is centered. Shortcut buttons (`size=\"sm\"`) and both end boxes (`size=\"md\"`) **reuse the core `Button`** (active via the `color` axis) — no local skin, corner radius matches the rest of the kit; labels come from the caller, and a `{ zh, en }` object switches with `setLocale` (no built-in copy). `expr` uses the Grafana / Elasticsearch date math subset — `now/d` today, `now-1d/d` yesterday, `now/w` this week, `now-1w/w` last week, `now/M` this month, `now-1M/M` last month, `now/Q` this quarter, `now-1Q/Q` last quarter, `now/y` this year, `now-1y/y` last year (`Q` quarter, `M` month, `m` minute); `expr: null` clears both ends. A click only fills the draft inside the popup and keeps it open, so both ends and the calendars visibly jump together; **`onChange` fires on Confirm** (dismiss without confirming and the trigger stays as it was). The active state is pure value comparison against each preset’s resolved range: matches light up, no match leaves the whole column unlit (no \"Custom\" item). Ranges are recomputed against the current day on every render; no state is kept."
      },
      {
        "zh": "`value` 永远只放具体日期：短词只是「怎么算出这两个日期」的配方，不进值（与 Ant Design `presets` / MUI X `shortcuts` 同口径），因此不存在「这是时间点还是相对表达式」的字符串歧义。`width` 覆盖**整个触发器**（数字按 px、字符串按 CSS 长度原样），直接盖掉按 precision 写死的默认宽，核心不换算；两个日期区仍平分，过窄自动省略。不传 `presets` 就没有右侧快捷列与竖线；不传 `width` 时触发器仍按 precision 走默认宽。两个端框现已统一到核心 `Button` 皮肤，range 弹层外观与全站一致。",
        "en": "`value` always carries concrete dates only: the short expression is merely the recipe for computing those two dates and never enters the value (same shape as Ant Design `presets` / MUI X `shortcuts`), so there is no string ambiguity between an instant and a relative expression. `width` sizes the **whole trigger** (number = px, string = CSS length verbatim), overriding the precision-derived default with no conversion in core; the two date zones stay equally split and elide when too narrow. Without `presets` there is no shortcut column or rule; without `width` the trigger keeps its precision-derived default. Both end boxes now use the core `Button` skin, so the range popup matches the rest of the kit."
      }
    ],
    "api": [
      {
        "id": "ui-datetime-picker",
        "rows": [
          {
            "name": "mode",
            "type": "'single' | 'range'",
            "def": "'single'",
            "desc": {
              "zh": "single = 一个时刻；range = 一个整条触发器（两个日期区 + 灰隔条）",
              "en": "single = one instant; range = one-bar trigger (two date zones + grey separator)"
            }
          },
          {
            "name": "precision",
            "type": "'day' | 'hour' | 'minute' | 'second'",
            "def": "'day'",
            "desc": {
              "zh": "时间精度；day 不显示时分秒步进",
              "en": "Time precision; day hides the steppers"
            }
          },
          {
            "name": "value / defaultValue",
            "type": "single: string | null；range: [start, end] | null",
            "def": "—",
            "desc": {
              "zh": "本地 ISO；给了 value 即受控",
              "en": "Local ISO; passing value makes it controlled"
            }
          },
          {
            "name": "onChange",
            "type": "(v: string | [string, string] | null) => void",
            "def": "—",
            "desc": {
              "zh": "「确定」时提交；「清除」发 null",
              "en": "Emitted on confirm; clear emits null"
            }
          },
          {
            "name": "disabled / size / placeholder",
            "type": "boolean / 'sm' | 'md' | 'lg' / string",
            "def": "false / 'md' / 内置「请选择日期时间」",
            "desc": {
              "zh": "与 Picker 同名参数对齐",
              "en": "Aligned with Picker’s same-named params"
            }
          },
          {
            "name": "hint / className / ariaLabel / translate",
            "type": "string / string / string / Translate",
            "def": "—",
            "desc": {
              "zh": "同 Picker 同名参数",
              "en": "Same-named params as Picker"
            }
          },
          {
            "name": "presets",
            "type": "DateTimePreset[]（{ label: string | { zh, en }; expr: string | null }）",
            "def": "—",
            "desc": {
              "zh": "range 专用的弹层右侧竖列；列高严格等于左侧日历区，档位多了在列内滚动；label 给双语对象即随 setLocale 切换，**英文建议缩写**（如 `This Q`）以免撑宽弹层；expr 走 date math 子集（Q 季 / y 年），null = 清空；不传 = 无入口",
              "en": "Range-only right-hand shortcut column; its height equals the left calendar zone and extra items scroll inside the column; a bilingual label follows setLocale — **prefer short English labels** (e.g. `This Q`) so the popup stays narrow; expr uses the date math subset (Q quarter / y year), null clears; omitted = no entry"
            }
          },
          {
            "name": "width",
            "type": "number | string",
            "def": "按 precision 的默认宽",
            "desc": {
              "zh": "整个触发器总宽：数字 px / 字符串原样；覆盖默认宽、不做换算，过窄省略",
              "en": "Total trigger width: number = px, string = verbatim CSS length; overrides the default with no conversion, elides when narrow"
            }
          }
        ]
      }
    ],
    "code": [
      {
        "id": "ui-datetimepicker-example",
        "lang": "tsx",
        "src": "import { DateTimePicker } from 'dsh-plugin-core/ui'\n\n// 单个时刻，精确到分（起始端归零：14:30 ⇒ 14:30:00.000）\nh(DateTimePicker, { precision: 'minute', value: startAt, onChange: setStartAt })\n\n// 时间段：一个整条触发器（两个日期区 + 灰隔条 -），day 精度下结束端补到当天最后一刻\nh(DateTimePicker, {\n  mode: 'range',\n  precision: 'day',\n  value: range,\n  onChange: setRange, // → ['2026-10-24T00:00:00.000', '2026-10-24T23:59:59.999']\n})"
      }
    ]
  },
  "tooltip": {
    "id": "tooltip",
    "heading": {
      "zh": "FieldHint（问号提示）",
      "en": "FieldHint (hint)"
    },
    "prose": [
      {
        "zh": "独立组件，标题 / 输入框后随处可挂。气泡是官方 Tooltip 本体，启动时用 `setTooltipRenderer((p) => h(OfficialTooltip, p))` 注入，其余 props 透传。",
        "en": "Standalone — hang it after a title or input. The bubble is the official Tooltip, injected at startup via `setTooltipRenderer((p) => h(OfficialTooltip, p))`; other props pass through."
      },
      {
        "zh": "未注入 renderer 的环境只显示问号图标，不出气泡。",
        "en": "Without a renderer only the question-mark icon shows, no bubble."
      }
    ]
  },
  "surface": {
    "id": "surface",
    "heading": {
      "zh": "Surface（区域容器）",
      "en": "Surface (region container)"
    },
    "prose": [
      {
        "zh": "纯框容器：底 / 边框 / 圆角 / 内距四根轴，无业务语义。圆角固定 12（与 Button 同档），是全站容器圆角的唯一来源——要「一块一块的面」就用它，不要再自己写 border + border-radius。",
        "en": "A plain frame: background / border / radius / padding, nothing else. Radius is fixed at 12 (same tier as Button) and is the single source of container radii — use it instead of hand-rolling border + border-radius."
      }
    ],
    "api": [
      {
        "id": "ui-surface",
        "rows": [
          {
            "name": "tone",
            "type": "'plain' | 'raised' | 'sunken' | 'subtle'",
            "def": "'plain'",
            "desc": {
              "zh": "底色档（surface-1 / raised / sunken / chip 底）",
              "en": "Background tier (surface-1 / raised / sunken / chip)"
            }
          },
          {
            "name": "border",
            "type": "true | 'faint' | 'none' | 'dashed'",
            "def": "true",
            "desc": {
              "zh": "none 保留 1px 透明占位，换外观不跳高；dashed 为虚线占位框",
              "en": "'none' keeps a transparent 1px placeholder so heights stay stable; 'dashed' draws a dashed placeholder frame"
            }
          },
          {
            "name": "radius",
            "type": "'sm' | 'md' | 'lg' | 'none'",
            "def": "'md'",
            "desc": {
              "zh": "md = 12，与控件同档",
              "en": "md = 12, same tier as controls"
            }
          },
          {
            "name": "padding",
            "type": "'none' | 'sm' | 'md' | 'lg'",
            "def": "'md'",
            "desc": {
              "zh": "内距档：0 / 8 / 12 / 16",
              "en": "Inner padding tiers: 0 / 8 / 12 / 16"
            }
          },
          {
            "name": "className / style",
            "type": "—",
            "def": "—",
            "desc": {
              "zh": "追加类 / 样式",
              "en": "Append class / style"
            }
          }
        ]
      }
    ],
    "code": [
      {
        "id": "ui-surface-example",
        "lang": "tsx",
        "src": "import { Surface, Card } from 'dsh-plugin-core/ui'\n\n// 纯框：底 / 边框 / 圆角 / 内距四根轴。圆角固定 12，与 Button 同档。\nh(Surface, { tone: 'sunken', padding: 'md' }, h('div', null, '任意内容'))\n\n// 下游自己建「一块面」时用它，不要再写 border + border-radius：\nh(Surface, { border: 'faint', padding: 'lg' }, h(Card, null, '框里再放卡'))\n\n// 虚线占位框也走它，不要自己写 1px dashed：\nh(Surface, { tone: 'sunken', border: 'dashed', padding: 'lg' }, '还没做的东西')"
      }
    ]
  },
  "card": {
    "id": "card",
    "heading": {
      "zh": "Card / StripCard",
      "en": "Card / StripCard"
    },
    "prose": [
      {
        "zh": "两种外观，两个组件：Card = Surface 外框（底 + 1px 边框 + 圆角 12）+ 色条（方位与间距可配）；StripCard = 同色浅底 + 占位边框 + 方角 + 通高左缘色条。",
        "en": "Two appearances, two components: Card = Surface frame (background + 1px border + 12px radius) + rail (side and spacing configurable); StripCard = same-hue light background + placeholder border + square corners + full-height left rail."
      },
      {
        "zh": "头部整体垂直居中，`action` 里裸放一个元素即居中。颜色全走 token，明暗跟随宿主。",
        "en": "The header centers vertically as a whole; drop a bare element into `action` and it centers. Colors come from tokens, so light/dark follows the host."
      },
      {
        "zh": "`hoverable` 开启后悬停变色、同时把光标改成 `pointer`，统一吃 `--dshpc-card-hover`（亮 7% 蓝 / 暗 13% 蓝）；默认跟随 `onClick`（给了点击回调即自动开），可显式传 `false` 关掉；`filled` 切底色，默认有底（Card = surface-1，StripCard = accent 浅底），`false` 时底透明但边框仍在。两根轴都只改 `--surface-bg`，插件不用再自己写 `:hover` 规则。",
        "en": "`hoverable` changes the fill on hover and switches the cursor to `pointer`, using `--dshpc-card-hover` (7% blue light / 13% blue dark). It defaults to on when `onClick` is provided, and can be turned off explicitly. `filled` (default on) controls the background — Card uses surface-1, StripCard the accent tint; `false` makes it transparent but keeps the border. Both axes only rewrite `--surface-bg`, so plugins no longer need their own `:hover` rules."
      },
      {
        "zh": "展开的卡片用 `hoverScope` 选作用域，默认 `'head'`：根节点零内距并统一裁圆角，`__body` 作为「上面那一整块」独立承担内距、边到边变色；展开态不改内距，上下两圈留白对称，两块之间的间隔也属于头部区、跟着一起变色；`__panel` 是它的兄弟节点，不铺背景、不画分隔线、不参与 hover；默认作用域下鼠标在展开区里操作既不变色也不触发点击（点击契约见下段）；需要分隔线时由调用方在 `panel` 内容里自绘。展开区的 `margin-top` 与 `padding-top` 都是 0，自绘线紧贴头部区下沿、中间不夹不变色的带子；四根 `--card-pad-t/r/b/l` 是内距唯一真源，`style.padding` 会摊成这四根轴，头部区与展开区左右始终对称。StripCard 的通高色条相对根节点定位，展开后仍贯穿整卡（包括展开区）。想要整卡含展开区一起变色，才显式传 `'card'`。**展开内容必须放进 `panel`**（`children` 属于头部区），核心才有分区信号。",
        "en": "For expandable cards, `hoverScope` selects the scope. The default `'head'` gives the root zero padding and clips the radius, while `__body` — the header block owning all padding — changes color edge to edge; expanding keeps its top and bottom padding symmetric, so the gap between the two blocks changes color too. `__panel` is a sibling with no background, no divider and no hover, so in the default scope operating inside the expanded area neither changes color nor triggers a click (see the click contract below); draw a divider inside `panel` content yourself when you need one. Both `margin-top` and `padding-top` on the expanded area are 0, so a caller-drawn line sits flush against the header with no uncoloured strip between them. The four `--card-pad-t/r/b/l` axes are the single source of padding truth: `style.padding` expands into them, keeping the header and expanded area symmetric. The StripCard rail is positioned against the root and stays full-height across the expanded area. Pass `'card'` explicitly to include it. **Expandable content must go into `panel`**; `children` belongs to the header block."
      },
      {
        "zh": "`onClick` 让整块卡片可点，命中范围与 `hoverScope` 完全一致：默认 `head` 时点击层是 `__body`（内距圈四边都在里面），展开区 `__panel` 是它的兄弟节点、不绑任何事件，里面拖选复制也不受影响；显式 `card` 时点击层上提到根节点，整卡含展开区都响应。点击层拿 `role=\"button\"`、`tabIndex=0` 与 Enter / Space，并有键盘焦点环；刻意不渲染成 `<button>`，因为调用方要在里面放按钮。`action` 与 `onToggle` 折叠箭头同在右侧槽，一层挡住冒泡，不会连带触发。不传 `onClick` 时外观与行为完全不变。",
        "en": "`onClick` makes the whole card clickable over exactly the same area as `hoverScope`: with the default `head`, the hit layer is `__body` (all four padding edges included), while `__panel` is its sibling with no handlers at all, so text selection inside the expanded area is untouched. With explicit `card`, the hit layer moves up to the root and the expanded area responds too. The hit layer gets `role=\"button\"`, `tabIndex=0`, Enter / Space and a keyboard focus ring. It is deliberately not a `<button>`, because callers put buttons inside. `action` and the `onToggle` arrow share the right-hand slot, which stops propagation so they never trigger the card. Without `onClick`, appearance and behaviour are unchanged."
      },
      {
        "zh": "`loading` 表示这一条正在运算：只有色条在原有颜色上呼吸（系统开启「减少动态效果」时退化为常亮），不改底色、不改点击或禁用行为；哪几条在运算由调用方按数据自行维护。两种卡片共用同一个最外层类名 `dshpc-card--loading`（`loading` 属性就是挂它），想直接在最外层 `className` 上写这个名字也一样生效。",
        "en": "`loading` marks this row as in progress: only the rail breathes in its existing color (static when reduced motion is enabled), with no change to the background or to click/disabled behaviour; the caller decides which rows are in progress. Both cards share the same root class `dshpc-card--loading` (that is what the `loading` prop adds); writing that name directly in the root `className` works too."
      }
    ],
    "api": [
      {
        "id": "ui-card",
        "rows": [
          {
            "name": "accent",
            "type": "13 档 or 任意 CSS 色值（business/success/warning/danger/neutral + 扩展 purple/pink/cyan/teal/orange/indigo/rose/slate）",
            "def": "'business'",
            "desc": {
              "zh": "档位映射到 design 的 token；也可传 '#f59e0b' 这类自定义值",
              "en": "Tiers map to design tokens; also accepts custom values like '#f59e0b'"
            }
          },
          {
            "name": "bar",
            "type": "'left' | 'right' | 'top' | 'bottom' + size / inset / gap / length",
            "def": "side 'left'",
            "desc": {
              "zh": "色条方位与几何：inset = 距卡片边缘、gap = 距内容、length = 上下方位时的条长（默认跟内容同宽）",
              "en": "Rail side and geometry: inset = distance to card edge, gap = distance to content, length = rail length for top/bottom (defaults to content width)"
            }
          },
          {
            "name": "expanded",
            "type": "boolean",
            "def": "'false'",
            "desc": {
              "zh": "展开态（箭头朝向 + panel 显隐）",
              "en": "Expanded state (arrow direction + panel show/hide)"
            }
          },
          {
            "name": "onToggle",
            "type": "() => void",
            "def": "—",
            "desc": {
              "zh": "传了才显示右侧折叠箭头；展开状态由调用方管",
              "en": "Only shows the right collapse arrow if provided; caller owns the expanded state"
            }
          },
          {
            "name": "action",
            "type": "ReactNode",
            "def": "—",
            "desc": {
              "zh": "右上角操作区",
              "en": "Top-right action area"
            }
          },
          {
            "name": "children",
            "type": "ReactNode",
            "def": "—",
            "desc": {
              "zh": "主内容，排版随你",
              "en": "Main content, layout is yours"
            }
          },
          {
            "name": "panel",
            "type": "ReactNode",
            "def": "—",
            "desc": {
              "zh": "展开后才显示的额外内容；必须放这里，核心才能把展开区与头部区分开",
              "en": "Extra content shown only when expanded; must live here so the core can separate it from the header"
            }
          },
          {
            "name": "onClick",
            "type": "() => void",
            "def": "—",
            "desc": {
              "zh": "传了才让卡片可点：命中范围同 hoverScope，点击层挂 role=button / tabIndex / Enter·Space；action 与折叠箭头不连带触发；hover 默认跟着开",
              "en": "Makes the card clickable. Hit area follows hoverScope; the hit layer gets role=button, tabIndex and Enter/Space; action and the collapse arrow never bubble into it; hover turns on by default"
            }
          },
          {
            "name": "hoverable",
            "type": "boolean",
            "def": "跟随 onClick",
            "desc": {
              "zh": "悬停变色 + 光标变 pointer，统一 --dshpc-card-hover；可显式传 false 关掉",
              "en": "Hover color plus a pointer cursor, using --dshpc-card-hover; defaults to on when onClick is set, pass false to disable"
            }
          },
          {
            "name": "hoverScope",
            "type": "'head' | 'card'",
            "def": "'head'",
            "desc": {
              "zh": "'head'（默认）只有头部区变色并可点、展开区完全不受影响；'card' 整卡含展开区一起变色、一起可点。变色只在 hover 开时生效",
              "en": "'head' (default) limits both color and clicks to the header block, leaving the expanded area untouched; 'card' includes it in both. Color applies only when hover is on"
            }
          },
          {
            "name": "filled",
            "type": "boolean",
            "def": "'true'",
            "desc": {
              "zh": "是否带底色；false 时底透明、边框仍在。默认有底（Card = surface-1 / StripCard = accent 浅底）",
              "en": "Background fill; false makes it transparent while keeping the border. Default on (Card = surface-1 / StripCard = accent tint)"
            }
          },
          {
            "name": "loading",
            "type": "boolean",
            "def": "'false'",
            "desc": {
              "zh": "运算中：色条在原色上呼吸，减少动效时常亮；仅视觉，不改点击 / 禁用行为",
              "en": "In progress: the rail pulses in its existing color and stays static under reduced motion; visual only, no click/disabled change"
            }
          },
          {
            "name": "className / style",
            "type": "—",
            "def": "—",
            "desc": {
              "zh": "追加类 / 样式；`style.padding` 摊成四根内距轴，同步头部区与展开区",
              "en": "Append class / style; `style.padding` expands into the four padding axes so the header and expanded area stay aligned"
            }
          }
        ]
      }
    ],
    "code": [
      {
        "id": "ui-card-example",
        "lang": "tsx",
        "src": "import { Card, Chip, StripCard } from 'dsh-plugin-core/ui'\n\nh(Card, {\n  accent: 'warning',\n  bar: { side: 'left', inset: 12, gap: 12 },   // 色条可放 left / right / top / bottom\n  // 传 onClick 才让卡片可点；hover 默认跟着它开，不用再手写光标与 :hover\n  onClick: () => openTask(id),\n  action: h(Button, { size: 'sm', variant: 'ghost' }, '跳过'),\n},\n  h('div', null, '标题'),\n  h(Chip, null, '#npm'),\n)\n\nh(StripCard, {\n  accent: 'success',\n  hoverable: true, filled: false,              // 底色关掉 = 透明（默认有底）\n  // hoverScope 默认 'head'：只有上面头部区变色，展开区完全不受影响\n  // 要连展开区一起变色才显式写 hoverScope: 'card'\n  expanded: open, onToggle: () => setOpen(!open),\n  panel: h('div', null, '展开详情'),           // 展开内容放 panel，别塞进 children\n}, h('div', null, '标题 + 元信息'))\n\n// 运算中：只让色条在原色上呼吸，状态由调用方按数据维护\nh(Card, { accent: 'warning', loading: running }, h('div', null, '正在计算…'))"
      }
    ]
  },
  "list-row": {
    "id": "list-row",
    "heading": {
      "zh": "ListRow（一行一条）",
      "en": "ListRow (one item per line)"
    },
    "prose": [
      {
        "zh": "一行代表一个可选 / 可点的对象（文件、任务、候选项）：常态就带底色，鼠标移上去按 Button 灰色档加深一档；选中换成 slate 的极浅蓝灰单色背景，不描边、不画竖条。左主内容、右侧一组小操作，点右侧不连带触发整行。两个槽都自带垂直居中，主内容包成 `inline-flex` 也不会按基线偏上；内部怎么横排仍由调用方定。底 / 边 / 圆角复用 Surface，颜色全走 token，插件不写第二套皮肤。",
        "en": "One line per selectable / clickable object (file, task, candidate): a visible background at rest that darkens one step on hover using the same grey tokens as Button; selected rows swap to a single pale slate-blue-grey background — no border, no rail. Main content on the left, a group of small actions on the right that never trigger the row. Both slots are vertically centered by the core, so even an `inline-flex` main-content wrapper does not ride high on the baseline; its internal horizontal layout is still yours. Background / border / radius come from Surface and colors from tokens, so plugins write no second skin."
      },
      {
        "zh": "默认中号（min-height 28，与 Button md 同档），不设 size 轴；四边内距 8px 等距；默认字号 13px / 行高 20px 由核心给（`--dshpc-font-md` / `--dshpc-line-md`，与 Table 同档），调用方不必自己设、可用内联 style 覆盖。`bordered` 切带边 / 不带边，无边档仍是 1px 透明占位，两档同高。`selected` 只改外观，状态由调用方管。",
        "en": "One medium tier by default (min-height 28, same as Button md); no size axis; equal 8px padding on all four sides. The core sets a default 13px / 20px type scale (`--dshpc-font-md` / `--dshpc-line-md`, same as Table) — callers need not set it and can override it inline. `bordered` switches the edge on/off — the borderless tier keeps a transparent 1px placeholder so heights stay equal. `selected` only changes appearance; the caller owns the state."
      },
      {
        "zh": "`hoverable` 默认跟随「整行可点」（可点行开、纯展示行关，与 Table 的 hover 口径一致），可显式开关；hover 取 `--dshpc-listrow-hover-bg`，只比常态深一点点（亮 9% 黑 / 暗 10% 白），不会把整行内容和文字对比度一起改掉；选中取 `--dshpc-listrow-selected-bg`（由 `--dshpc-slate` 派生，亮色 14% / 暗色 26% 两档，暗色不发黑）。整行不是 `<button>`：调用方要往里放 Button，嵌 button 是非法 HTML；键盘走 Enter / Space，右侧操作槽挡住冒泡。",
        "en": "`hoverable` follows row clickability by default (on for clickable rows, off for static ones, matching Table), and can be forced on/off. Hover uses `--dshpc-listrow-hover-bg`, only a touch deeper than the resting row (9% black light / 10% white dark), so it does not repaint the whole row or shift text contrast; selected uses `--dshpc-listrow-selected-bg` (derived from `--dshpc-slate`, 14% light / 26% dark, so the dark theme never goes black). The row is not a `<button>`: callers put Buttons inside it and nested buttons are invalid HTML. Keyboard uses Enter / Space; the actions slot stops propagation."
      }
    ],
    "api": [
      {
        "id": "ui-list-row",
        "rows": [
          {
            "name": "children",
            "type": "ReactNode",
            "def": "—",
            "desc": {
              "zh": "主内容：槽自带垂直居中，图标 / 名字 / 标签 / 左右分区自己排",
              "en": "Main content: the slot centers vertically on its own; icons, labels, tags and left/right layout are yours"
            }
          },
          {
            "name": "actions",
            "type": "ReactNode",
            "def": "—",
            "desc": {
              "zh": "右侧操作槽；核心挡住事件冒泡，不连带整行",
              "en": "Right-side actions; the core stops propagation so the row is not triggered"
            }
          },
          {
            "name": "onClick",
            "type": "() => void",
            "def": "—",
            "desc": {
              "zh": "给了才让整行可点（role=button / tabIndex / Enter·Space）",
              "en": "Only makes the row clickable when provided (role=button / tabIndex / Enter·Space)"
            }
          },
          {
            "name": "selected",
            "type": "boolean",
            "def": "'false'",
            "desc": {
              "zh": "选中态：slate 极浅蓝灰单色背景（明暗各一档），不描边 / 不画竖条，压在 hover 之上",
              "en": "Selected: a single pale slate-blue-grey background (separate light / dark tiers), no border or rail, above hover"
            }
          },
          {
            "name": "bordered",
            "type": "boolean",
            "def": "'false'",
            "desc": {
              "zh": "带边 / 不带边，两档同高",
              "en": "Bordered / borderless; both tiers share the same height"
            }
          },
          {
            "name": "hoverable",
            "type": "boolean",
            "def": "自动",
            "desc": {
              "zh": "hover 灰态加深开关；默认跟随整行可点",
              "en": "Grey-state hover switch; defaults to row clickability"
            }
          },
          {
            "name": "className / style",
            "type": "—",
            "def": "—",
            "desc": {
              "zh": "追加类 / 样式，只允许补布局",
              "en": "Append class / style, layout patches only"
            }
          }
        ]
      }
    ],
    "code": [
      {
        "id": "ui-listrow-example",
        "lang": "tsx",
        "src": "import { ListRow, Button, Chip } from 'dsh-plugin-core/ui'\n\n// 一行一条：常态带底，点整行打开 / 选中，右侧小操作不连带触发整行\nh(ListRow, {\n  onClick: () => openFile(entry),\n  selected: entry.path === currentPath,\n  actions: h(Button, {\n    size: 'sm', variant: 'ghost', onClick: () => removeEntry(entry),\n  }, '移除'),\n},\n  h('div', { style: { display: 'flex', alignItems: 'center', gap: 8 } },\n    h(Chip, null, 'TS'),\n    h('span', null, entry.name),\n  ),\n)\n\n// 带边 / 关掉 hover / 纯展示（不可点）\nh(ListRow, { bordered: true, hoverable: false }, '只读的一行')"
      }
    ]
  },
  "chip": {
    "id": "chip",
    "heading": {
      "zh": "Chip",
      "en": "Chip"
    },
    "prose": [
      {
        "zh": "小标签。`tone`：neutral（默认）/ business / success / warning / danger；`size`：sm（默认）/ md（12px）。传 `onClick` 才可点。",
        "en": "A small tag. `tone`: neutral (default) / business / success / warning / danger; `size`: sm (default) / md (12px). Pass `onClick` to make it clickable."
      },
      {
        "zh": "边界：只做「胶囊标签」。纯图标的小按钮请用 Button 不传 children（自动正方形），别拿 Chip 当图标底板。",
        "en": "Boundary: pill tags only. For an icon-only button use Button without children (it squares itself); never use Chip as an icon baseplate."
      }
    ],
    "api": [
      {
        "id": "ui-chip",
        "rows": [
          {
            "name": "tone",
            "type": "'neutral' | 'business' | 'success' | 'warning' | 'danger' | 'purple' | 'pink' | 'cyan' | 'teal' | 'orange' | 'indigo' | 'rose' | 'slate'",
            "def": "'neutral'",
            "desc": {
              "zh": "语义色（neutral 灰面，其余为实心信号面；扩展八色同上）",
              "en": "Semantic color (neutral grey; others are solid signal faces; eight extended tiers as above)"
            }
          },
          {
            "name": "size",
            "type": "'sm' | 'md' | 'xs'",
            "def": "'sm'",
            "desc": {
              "zh": "尺寸档",
              "en": "Size tier"
            }
          },
          {
            "name": "width",
            "type": "number | string",
            "def": "—",
            "desc": {
              "zh": "固定宽（px 或任意 CSS 宽度）；与 minWidth / maxWidth 互斥，一旦设定后两者自动失效",
              "en": "Fixed width (px or any CSS width); mutually exclusive with minWidth/maxWidth — once set, the other two are ignored"
            }
          },
          {
            "name": "minWidth",
            "type": "number | string",
            "def": "—",
            "desc": {
              "zh": "最小宽：width 未设时生效，内容不足此宽时以它为准",
              "en": "Minimum width: applies only when width is unset; content shorter than this still takes this width"
            }
          },
          {
            "name": "maxWidth",
            "type": "number | string",
            "def": "—",
            "desc": {
              "zh": "最大宽：width 未设时生效，文字超出折叠成省略号，hover 以跑马灯展开全名",
              "en": "Maximum width: applies only when width is unset; overflowing text collapses to an ellipsis and marquees on hover"
            }
          },
          {
            "name": "onClick",
            "type": "() => void",
            "def": "—",
            "desc": {
              "zh": "传了才渲染成 <button>（可点），否则是 <span>",
              "en": "When given, renders as <button> (clickable); otherwise a <span>"
            }
          },
          {
            "name": "className",
            "type": "string",
            "def": "—",
            "desc": {
              "zh": "追加 class（只允许补布局，不许覆盖皮肤）",
              "en": "Extra class (layout only, never overrides the skin)"
            }
          },
          {
            "name": "children",
            "type": "ReactNode",
            "def": "—",
            "desc": {
              "zh": "标签内容（maxWidth + 纯文字时自动接跑马灯）",
              "en": "Tag content (auto-marqueed when maxWidth + plain text)"
            }
          }
        ]
      }
    ]
  },
  "flip-text": {
    "id": "flip-text",
    "heading": {
      "zh": "FlipText（翻牌文本）",
      "en": "FlipText"
    },
    "prose": [
      {
        "zh": "一行文字，换一句翻一次牌：旧的上移出、新的从下进。**只给文本，动效自己放** —— `text` 变了就翻，没变不动（同一句重复设置不重播）。**空串 = 没有文案**：不渲染、不占位，同一块地方复用时靠它把上一句清干净；清空后再给值是直接出现，不从下方翻上来。",
        "en": "One line of text that flips on every change: the old line slides up and out, the new one comes in from below. **Give it text; it owns the motion** — a changed `text` flips, an unchanged one does nothing (setting the same line twice does not replay). **An empty string means no line at all**: nothing rendered, no space taken, which is how a reused spot gets cleared; the next value then appears outright instead of sliding in."
      },
      {
        "zh": "溢出与 MarqueeText 同一套：单行、放不下三点省略，鼠标移上去跑马灯（复用同一个实现，不重复测宽）。高度恒为一行，永不换行。",
        "en": "Overflow behaves exactly like MarqueeText: one line, an ellipsis when it does not fit, marquee on hover (same implementation, no second width measurement). Height stays at one line and it never wraps."
      },
      {
        "zh": "宽度三档同 Button / Chip：`width` 优先，`width` 未设时 `minWidth` / `maxWidth` 生效；三者都不传 = 随父容器（flex 子项自然伸缩，弹窗底栏就是这么用的）。要放进弹窗底栏左侧**不要自己包**，直接用 `Modal` / `ConfirmModal` / `AlertModal` / `SideSheet` 的 `notice`。",
        "en": "Widths follow Button / Chip: `width` wins; `minWidth` / `maxWidth` apply only when it is unset; none of the three means \"follow the parent\" (a flex child stretches naturally — that is how the dialog footer uses it). To put it on the left of a dialog footer, use the `notice` prop on `Modal` / `ConfirmModal` / `AlertModal` / `SideSheet` rather than wrapping it yourself."
      },
      {
        "zh": "`sweep` = 常驻扫光：一道斜光每 1.8s 从文字上扫过，甚至文案一直不变也看得出「还在干活」。**默认关**；`Modal` / `SideSheet` 的 `notice` 默认打开（确认框与过程提示的场景）。光只落在字形上（`background-clip:text`），不会在底栏的空白区显出一条白光；亮色主题用 70% 白光掺字色提亮，不会白成一片；暗色主题用更深的中性灰把光带压暗一档（不带色相）；亮带占渐变的 24%、中段是高亮平台，明暗两种主题都有明度差；`prefers-reduced-motion` 下与翻牌一起关掉。",
        "en": "`sweep` is a persistent sheen: a slanted highlight crosses the text every 1.8s, so an unchanged line still reads as \"still working\". **Off by default**; the `notice` prop on `Modal` / `SideSheet` turns it on (confirm dialogs and progress hints). The light is clipped to the glyphs (`background-clip:text`), so it never shows as a white bar across the empty part of a footer; light theme mixes 70% white with the text colour so the band never becomes solid white, while dark theme uses a deeper neutral grey that darkens the band (no colour cast). The band spans 24% of the gradient with a highlight plateau, giving contrast in both themes. It is turned off together with the flip under `prefers-reduced-motion`."
      }
    ],
    "api": [
      {
        "id": "ui-flip-text",
        "rows": [
          {
            "name": "text",
            "type": "string",
            "def": "—（必填）",
            "desc": {
              "zh": "当前文本；变了就翻一次牌。**空串 = 没有文案**：不渲染、不占位（同一块地方复用靠它清场）；清空后再给值是直接出现，不从下方翻上来",
              "en": "Current text; a change flips it once. **An empty string means no line at all**: nothing rendered, no space taken (that is how a reused spot is cleared); the next value appears outright instead of sliding in"
            }
          },
          {
            "name": "width",
            "type": "number | string",
            "def": "—",
            "desc": {
              "zh": "固定宽（px 或任意 CSS 宽度）；与 minWidth / maxWidth 互斥，一旦设定后两者自动失效",
              "en": "Fixed width (px or any CSS width); mutually exclusive with minWidth/maxWidth — once set, the other two are ignored"
            }
          },
          {
            "name": "minWidth",
            "type": "number | string",
            "def": "—",
            "desc": {
              "zh": "最小宽：width 未设时生效",
              "en": "Minimum width: applies only when width is unset"
            }
          },
          {
            "name": "maxWidth",
            "type": "number | string",
            "def": "—",
            "desc": {
              "zh": "最大宽：width 未设时生效，文字超出折叠成省略号，hover 以跑马灯展开",
              "en": "Maximum width: applies only when width is unset; overflowing text collapses to an ellipsis and marquees on hover"
            }
          },
          {
            "name": "sweep",
            "type": "boolean",
            "def": "false",
            "desc": {
              "zh": "常驻扫光：每 1.8s 一道斜光扫过文字，文案不变也能看出在动。`Modal` / `SideSheet` 的 `notice` 默认传 true",
              "en": "Persistent sheen: a slanted highlight crosses the text every 1.8s so a static line still reads as active. The `notice` prop on `Modal` / `SideSheet` passes true by default"
            }
          },
          {
            "name": "className",
            "type": "string",
            "def": "—",
            "desc": {
              "zh": "追加 class（只补字体 / 颜色这类皮肤，布局归组件自己）",
              "en": "Extra class (font / colour skin only; layout belongs to the component)"
            }
          }
        ]
      }
    ],
    "code": [
      {
        "id": "ui-flip-text-example",
        "lang": "tsx",
        "src": "import { FlipText } from 'dsh-plugin-core/ui'\n\n// 换文案 = 改 text，动效自己放（旧的上移出、新的从下进）\nconst [step, setStep] = useState('正在扫描工作区…')\nh(FlipText, { text: step })\n\n// 溢出：放不下三点省略，hover 跑马灯\nh(FlipText, { text: step, maxWidth: 220 })\n\n// 宽度三档：width 优先，其次 minWidth / maxWidth\nh(FlipText, { text: step, width: 200 })\n\n// 常驻扫光：文字不变也在动（默认关；弹窗 / 抽屉底栏的 notice 默认开）\nh(FlipText, { text: step, sweep: true })"
      }
    ]
  },
  "table": {
    "id": "table",
    "heading": {
      "zh": "Table（表格）",
      "en": "Table"
    },
    "prose": [
      {
        "zh": "第一档外观 Plain：轻量表格 —— 表头默认是中性灰底（`--dshpc-surface-sunken`，与通栏同一层灰）+ 下边线，双行分组表头也清楚；通栏标题反而用更实的表面色（亮 #f6f8fa / 暗 #151b23）；数据行只保留极淡底线，**默认没有一条竖线**；可点行悬浮是极淡的中性灰（亮色 ≈1.5% 淡黑、暗色 ≈3% 淡白），选中行淡蓝底 + 左侧 3px 蓝条。",
        "en": "First skin, Plain: a lightweight table — the header defaults to a neutral grey (--dshpc-surface-sunken, the same wash the banner uses) with a bottom rule that keeps two-row grouped headers legible, while the banner title uses a firmer surface tone (light #f6f8fa / dark #151b23); data rows keep only a very faint bottom line and, by default, **no vertical lines at all**; clickable rows hover to an extremely faint neutral grey (a ~1.5% light black wash in light mode, a ~3% light white wash in dark), and the selected row gets a blue tint plus a 3px blue bar on the left."
      },
      {
        "zh": "三个表级开关：density 三档（compact / default / comfortable，改行高与水平内距 —— default 行高 44 / 48、水平内距 12px，compact 36 / 36 与 8px，comfortable 52 / 60 与 16px）、striped（偶数行淡底斑马纹）、borders（**默认 y**：只留上下两条、没有左右边；all 四边 = 带全框；x 只留左右两条；none 全不要）。",
        "en": "Three table-level switches: `density` (compact / default / comfortable — row height and horizontal padding; default is 44 / 48 rows with 12px padding, compact 36 / 36 with 8px, comfortable 52 / 60 with 16px), `striped` (a faint tint on even rows), and `borders` (**y by default**: top and bottom only, no left/right edges; all for a full frame; x for left+right only; none for nothing)."
      },
      {
        "zh": "列级配置：align 居中 / 右对齐，divider=true 才在该列左缘画竖线（**默认不画**，首列恒不画 —— 「列间不要线」是默认值，要线才开；分组列自己不写时跟随它第一个子列，组头与子列的竖线才连成一条），padding 单独调该列水平内距（px），headerTone 给该列表头换语义色（business / success / warning / danger / 扩展八色，全部映射 token，暗色自动跟随）。",
        "en": "Per-column config: `align` for centring / right alignment; `divider=true` draws the divider on that column’s left edge (**off by default**, and the first column never draws one — “no lines between columns” is the default, opt in for lines; a group column that omits it follows its first child, so the header and child dividers line up); `padding` adjusts that column’s horizontal padding in px; `headerTone` recolours that column’s header from the semantic palette (business / success / warning / danger and the eight extended tones — all mapped to tokens, so dark mode follows automatically)."
      },
      {
        "zh": "数据驱动、组件不取数：columns 可嵌套 children 形成多行分组表头（colSpan / rowSpan 由组件算）；rows 是 { key, cells }，cells 按叶子列 key 取内容。单元格有两种写法 —— 直接给任意 ReactNode（头像 + 姓名 + 编号这种多内容排版、状态胶囊、行尾按钮都由调用方塞），或给 { content, colSpan, rowSpan, align } 对象做跨列 / 跨行。跨行时下一行不要给该列 key（缺 key = 该格不渲染、让位给上一行；要空单元格请显式传 null）。传 onRowClick 才可点。",
        "en": "Data-driven, never self-fetching: columns may nest children for a multi-row grouped header (colSpan / rowSpan are computed); rows are { key, cells } looked up by leaf-column key. A cell is either any ReactNode (multi-line layouts such as avatar + name + ID, status pills, row-end buttons are all the caller’s) or a { content, colSpan, rowSpan, align } object for column/row spanning. When spanning rows, the next row must omit that column’s key (a missing key renders nothing and yields the slot to the previous row; pass null explicitly for an empty cell). Rows are clickable only with onRowClick."
      },
      {
        "zh": "通栏分组：传 groups（与 rows 二选一）就能在一个表格里放下多个板块 —— 每组渲染成「一行横跨所有列的通栏标题 → 这一组自己的表头 → 这一组的任务行」，组与组之间用一条实线隔开。典型场景是多个工作区的任务：仍是一张表，不会拆成两张、也不会出现两个互不相干的表头挤在一起；分组模式下没有 <thead>，表头跟着每组走。组内任务行与普通表一样，给 `selectedKeys` / `onRowClick` 就有选中与悬浮（不给就是静态表）。通栏标题由 `SectionHead` 装进通栏并带上它的固定标签（4px 圆头短竖线）：颜色用 `groupAccent` 换（内置语义色名映射 token、也可直接给 CSS 色值），传 `false` 整条不画。",
        "en": "Banner groups: pass groups (instead of rows) to hold several sections in one table — each group renders as a full-width banner row spanning every column → that group’s own header → that group’s rows, with a solid rule between groups. The canonical case is tasks across several workspaces: it stays one table rather than two tables with unrelated headers. Group mode has no thead; the header travels with each group. Rows inside a group behave like ordinary rows: pass `selectedKeys` / `onRowClick` for selection and hover (omit them for a static table). The banner title is rendered through `SectionHead`, carrying its fixed 4px rounded bar: recolour it with `groupAccent` (a built-in semantic name mapped to tokens, or a raw CSS colour), or pass `false` to drop it entirely."
      },
      {
        "zh": "外观分档 = 分组件 + 分文件，没有 variant：Table 只 import 自己那份皮肤 CSS；后续 TableGrid（网格线）/ TableZebra（斑马纹）是同族独立组件，各自 import 各自皮肤。消费方引哪个就只打包哪个 —— 引一个表格不会把另一档的 CSS 也带进包里。",
        "en": "Skins are separate components and separate files — no variant: Table imports only its own skin CSS; future TableGrid (grid lines) / TableZebra (zebra stripes) are sibling components importing their own skins. Importing one packs only that one — choosing a table never drags the other skin into the bundle."
      },
      {
        "zh": "边界：不负责取数 / 排序 / 虚拟滚动；横向滚动容器与圆角裁剪归调用方；表头不做吸顶（分组表头是多行，统一 top:0 会在滚动时互相盖住）。分页可选：给 `pagination` 就让表格自己切片并在表下摆页码（详见 Pagination 一节），不给就完全不分页。没有数据时显示内置空态（emptyText 可覆盖）。加载态两种，都只放图标、不显示文案：首屏一条数据都没有时用 `loading`（居中三块加载动画、最大号，较高占位，不遮挡已有数据），已有数据翻下一页时用 `loadingMore`（底部一行、中号三块动画；整行通栏，与上方数据行之间补一条实线，左右两条在 borders=all / x 时由表级外框兜住、y / none 本来就没有，且 y / none 时状态行下方那条表底线也一起去掉，只留上方一条实线）；滚动加载由 `onLoadMore` 本身当开关 —— 传了就监听底部、滚到附近自动调一次，到底（`hasMore: false`）显示「没有更多数据」（`noMoreText` 换文案 / `false` 不渲染）。滚动加载与 `pagination` 互斥；`groups` 模式可用，底部状态行与哨兵排在最后一组之后。",
        "en": "Boundaries: no fetching / sorting / virtual scrolling; the horizontal scroll container and rounded clipping are the caller’s; headers do not stick (the grouped header spans multiple rows, and a single top:0 would overlap itself while scrolling). Paging is optional: pass `pagination` and the table slices rows itself and renders the pager underneath (see the Pagination section); omit it and nothing pages. With no rows, a built-in empty state shows (override with emptyText). Two loading states, icon only with no visible copy: `loading` for a first load with no rows at all (centred three-block loader at the largest size, a taller placeholder that never covers existing rows), and `loadingMore` when appending the next page (one full-width bottom row with the middle-size three-block loader; a solid rule is added above it, while the left/right edges come from the table frame when borders=all / x and are absent for y / none — and for y / none the bottom table rule under the status row is dropped too, so only the rule above it remains). Scroll loading uses `onLoadMore` itself as the switch: pass it and the table watches the bottom and calls it once when you get near; at the end (`hasMore: false`) it shows “No more data” (`noMoreText` to change the copy / `false` to render nothing). Scroll loading is mutually exclusive with `pagination`; it works in `groups` mode, with the status row and sentinel placed after the last group."
      }
    ],
    "api": [
      {
        "id": "ui-table",
        "rows": [
          {
            "name": "columns",
            "type": "TableColumn[]",
            "def": "—",
            "required": "必填",
            "desc": {
              "zh": "列定义；children 非空即分组表头（自动算 colSpan / rowSpan），叶子 key 用来取单元格；width 数字按 px；align 对齐；divider=true 才画该列左竖线（默认不画）；padding 该列水平内距（px）；headerTone 该列表头语义色",
              "en": "Column definitions; non-empty children makes a group header (colSpan / rowSpan computed); leaf keys select cells; numeric width means px; align sets alignment; divider=true draws that column’s left divider (off by default); padding sets its horizontal padding (px); headerTone recolours its header"
            }
          },
          {
            "name": "rows",
            "type": "TableRow[]",
            "def": "—",
            "desc": {
              "zh": "行数据 { key, cells }（与 groups 二选一）：key 兼作选中标识与 React key；cells 按叶子列 key 给内容（ReactNode 或 { content, colSpan, rowSpan, align }）；缺 key = 不渲染、给上一行 rowSpan 让位",
              "en": "Row data { key, cells } (either this or groups): key doubles as selection id and React key; cells map leaf-column key to content (ReactNode or { content, colSpan, rowSpan, align }); a missing key renders nothing and yields to the previous row’s rowSpan"
            }
          },
          {
            "name": "groups",
            "type": "TableGroup[]",
            "def": "—",
            "desc": {
              "zh": "分组数据 { key, title, rows }（与 rows 二选一，传了就忽略 rows）：每组 = 一行横跨全部列的通栏标题 + 自己的表头 + 自己的数据行，多组连续排布、组间一条实线；用于「一个表格展示多个工作区 / 板块」",
              "en": "Group data { key, title, rows } (instead of rows; when given, rows is ignored): each group is a banner row spanning every column + its own header + its own rows, with groups stacked and separated by a solid rule — for showing several workspaces / sections in one table"
            }
          },
          {
            "name": "groupAccent",
            "type": "SectionHeadAccent | false",
            "def": "'default'",
            "desc": {
              "zh": "通栏标题前固定标签（4px 圆头短竖线，由 SectionHead 绘制）的颜色（只对 groups 生效）：内置语义色名映射 token，也可直接给 CSS 色值；不传 / default = 主题默认（浅色深灰、深色浅灰），false = 整条不画",
              "en": "Colour of the fixed bar before each banner title (4px rounded, drawn by SectionHead; groups only): a built-in semantic name maps to tokens, or pass any CSS colour; omitted / default = theme default (dark grey in light, light grey in dark), false = no bar"
            }
          },
          {
            "name": "density",
            "type": "'compact' | 'default' | 'comfortable'",
            "def": "'default'",
            "desc": {
              "zh": "行密度：行高与水平内距 —— default 44 / 48 与 12px，compact 36 / 36 与 8px，comfortable 52 / 60 与 16px",
              "en": "Row density: height and horizontal padding — default 44 / 48 with 12px, compact 36 / 36 with 8px, comfortable 52 / 60 with 16px"
            }
          },
          {
            "name": "striped",
            "type": "boolean",
            "def": "false",
            "desc": {
              "zh": "偶数行淡底斑马纹（hover / 选中仍优先）",
              "en": "Faint tint on even rows (hover / selection still win)"
            }
          },
          {
            "name": "borders",
            "type": "'all' | 'x' | 'y' | 'none'",
            "def": "'y'",
            "desc": {
              "zh": "外框范围：y 只上下（默认，左右没有边）/ all 四边全框 / x 只左右 / none 全不要",
              "en": "Outer border: y for top+bottom only (default, no left/right) / all for a full frame / x for left+right only / none for nothing"
            }
          },
          {
            "name": "selectedKeys",
            "type": "(string | number)[]",
            "def": "—",
            "desc": {
              "zh": "选中行 key 列表（高亮样式由皮肤决定）；有 rowSpan 跨行时，块内任一行的 key 都让整块高亮（不用调用方自己展开）",
              "en": "Keys of selected rows (the highlight is the skin’s call); with a rowSpan block, a key of any row in it highlights the whole block (no expansion needed on the caller side)"
            }
          },
          {
            "name": "onRowClick",
            "type": "(row, index) => void",
            "def": "—",
            "desc": {
              "zh": "传了行才可点：获得指针光标与 Enter / 空格激活",
              "en": "Only when given are rows interactive: pointer cursor plus Enter / Space activation"
            }
          },
          {
            "name": "emptyText",
            "type": "ReactNode",
            "def": "内置字典",
            "desc": {
              "zh": "空态文案；不传走核心字典（随 setLocale 中英切换）",
              "en": "Empty-state copy; defaults to the core dictionary (follows setLocale)"
            }
          },
          {
            "name": "pagination",
            "type": "TablePaginationConfig",
            "def": "—",
            "desc": {
              "zh": "内建分页（与 Pagination 同参数，total 可省）：不传 total = 本地切片，给了 total = 服务端分页（不切片）；groups 模式忽略本项",
              "en": "Built-in paging (same params as Pagination, total optional): omit total to slice locally; pass total for server-side paging (no slicing); ignored in groups mode"
            }
          },
          {
            "name": "loading",
            "type": "boolean",
            "def": "false",
            "desc": {
              "zh": "整表加载中（首屏一条数据都没有时用）：主体换成较高占位（居中三块加载动画，最大号，只有图标没有文案）；已有数据时不遮挡数据",
              "en": "Whole-table loading (first load with no rows): swaps the body for a taller placeholder (centred three-block loader at the largest size, icon only); never covers existing rows"
            }
          },
          {
            "name": "loadingHeight",
            "type": "number",
            "def": "160",
            "desc": {
              "zh": "整表加载占位区高度（px）",
              "en": "Height (px) of the whole-table loading placeholder"
            }
          },
          {
            "name": "loadingMore",
            "type": "boolean",
            "def": "false",
            "desc": {
              "zh": "底部「加载更多」中（已有数据、正在取下一页）：数据行下方插一行中号三块加载动画（只有图标没有文案），整行通栏并在上方补一条实线；只在给了 onLoadMore 时生效",
              "en": "Bottom “loading more” (rows exist, fetching the next page): inserts one full-width row with the middle-size three-block loader (icon only) and a solid rule above it; only effective when onLoadMore is given"
            }
          },
          {
            "name": "hasMore",
            "type": "boolean",
            "def": "true",
            "desc": {
              "zh": "是否还有下一页；false 时底部显示「没有更多数据」（noMoreText 可换，false 整行不渲染）。只在给了 onLoadMore 时生效",
              "en": "Whether another page exists; false shows “No more data” (change with noMoreText, false renders nothing). Only effective when onLoadMore is given"
            }
          },
          {
            "name": "noMoreText",
            "type": "ReactNode",
            "def": "内置字典",
            "desc": {
              "zh": "到底文案；不传走核心字典，传 false 则到底时整行不渲染",
              "en": "End-of-list copy; defaults to the core dictionary, false renders nothing at the end"
            }
          },
          {
            "name": "onLoadMore",
            "type": "() => void",
            "def": "—",
            "desc": {
              "zh": "滚动到底自动加载下一页：这个 props 本身就是开关 —— 传了就装底部哨兵并监听，不传完全不监听；加载中 / 到底不重复触发。与 pagination 互斥；groups 模式可用（状态行排在最后一组之后）",
              "en": "Auto-load the next page when scrolled near the bottom: this prop is the switch — pass it to install the sentinel and watch, omit it and nothing listens; guarded while loading or at the end. Mutually exclusive with pagination; works in groups mode (status row after the last group)"
            }
          },
          {
            "name": "ariaLabel",
            "type": "string",
            "def": "—",
            "desc": {
              "zh": "表格无障碍名（没有可见标题时请务必给）",
              "en": "Accessible name for the table (give it when there is no visible caption)"
            }
          },
          {
            "name": "translate",
            "type": "Translate",
            "def": "—",
            "desc": {
              "zh": "覆盖内置文案翻译（插件自带 i18n 时用）",
              "en": "Override built-in copy translation (for plugins with their own i18n)"
            }
          },
          {
            "name": "className / style",
            "type": "string / CSSProperties",
            "def": "—",
            "desc": {
              "zh": "只允许补布局，不许覆盖皮肤",
              "en": "Layout only; never override the skin"
            }
          }
        ]
      }
    ],
    "code": [
      {
        "id": "ui-table-example",
        "lang": "tsx",
        "src": "import { Table, Chip } from 'dsh-plugin-core/ui'\n\nconst columns = [\n  { key: 'id', title: 'Patient ID', width: 140 },\n  {\n    key: 'patient', title: 'Patient', headerTone: 'business',\n    children: [\n      // divider:true ⇒ 这一列左缘画竖线（默认不画 —— 表格默认只有横线）\n      // 分组列自己不写时跟随第一个子列 ⇒ 组头与子列的竖线连成一条\n      { key: 'name', title: 'Name', width: 200, padding: 12, divider: true },\n      { key: 'age', title: 'Age / Sex', width: 100, align: 'center', divider: true },\n    ],\n  },\n  { key: 'status', title: 'Status', width: 130, headerTone: 'success', divider: true },\n]\n\nconst rows = [{\n  key: 'S-2418',\n  cells: {\n    id: 'S-2418',\n    // 单元格可以装任意 ReactNode：头像 + 名字 + 编号的多行排版由调用方决定\n    name: h('div', null, h('strong', null, 'Chen, Wei'), h('div', null, 'MRN-88214')),\n    age: '62 / M',\n    status: h(Chip, { tone: 'success', size: 'xs' }, 'Reviewed'),\n  },\n}, {\n  // 跨列：对象写法占 id + name 两格\n  key: 'S-2420',\n  cells: { id: { content: 'S-2420 · escalated', colSpan: 2 }, age: null, status: 'Pending' },\n}]\n\nh(Table, {\n  columns, rows,\n  density: 'compact',   // compact / default / comfortable\n  striped: true,        // 偶数行淡底\n  borders: 'all',       // y 只上下（默认，无左右边）/ all 四边 / x 只左右 / none\n  selectedKeys: [picked],\n  onRowClick: (row) => setPicked(row.key),\n})\n\n// 通栏分组：一个表格里放多个工作区（groups 与 rows 二选一）\n// 每组 = 横跨全部列的通栏标题 → 这一组自己的表头 → 这一组的任务行，组间一条实线\nh(Table, {\n  columns: [\n    { key: 'task', title: 'Task', width: 260 },\n    { key: 'state', title: 'Status', width: 120, align: 'center' },\n  ],\n  groups: [\n    { key: 'ws-a', title: '工作区 A', rows: [\n      { key: 'a1', cells: { task: '修表格斑马纹', state: '进行中' } },\n    ] },\n    { key: 'ws-b', title: '工作区 B', rows: [\n      { key: 'b1', cells: { task: '补通栏文档', state: '已完成' } },\n    ] },\n  ],\n  // 通栏标题前的固定标签（短竖线）：由 SectionHead 绘制，4px 圆头、高 ≈ 字号；\n  // 默认随主题（浅色深灰 / 深色浅灰）；groupAccent 换色（内置色名或任意色值，如 '#7c3aed'），\n  // false 整条关掉。Table 只负责把标题装进通栏，样式走 SectionHead 那一份。\n  groupAccent: 'business',\n  // 组内任务行与普通表一样：给 selectedKeys / onRowClick 就有选中与悬浮\n  selectedKeys: [picked],\n  onRowClick: (row) => setPicked(row.key),\n  ariaLabel: 'Tasks by workspace',\n})\n\n// 第二档外观是另一个组件、另一份 CSS（预留）：引 TableGrid / TableZebra 时\n// 只打包它自己那份皮肤，不会把 Table 的皮肤一起带上。"
      }
    ]
  },
  "pagination": {
    "id": "pagination",
    "heading": {
      "zh": "Pagination（分页）",
      "en": "Pagination"
    },
    "prose": [
      {
        "zh": "通行口径（Ant Design / MUI / Element Plus 一致）：调用方只给 `page`（当前页，1 起）、`pageSize`（每页条数，默认 10）、`total`（总条数，不是总页数），总页数 `ceil(total / pageSize)` 与页码序列都由控件算 —— 消费方不自己算页数、不自己写渲染循环。受控组件：页码由调用方 state 持有，控件只发 `onChange(page, pageSize)`；越界的 page 会被夹回有效范围，不会渲染出空页。",
        "en": "Shared convention (Ant Design / MUI / Element Plus agree): you pass `page` (1-based current page), `pageSize` (default 10) and `total` (row count, not page count), and the control derives `ceil(total / pageSize)` plus the whole page sequence — you never compute pages or write a render loop. Fully controlled: your state owns the page; the control emits `onChange(page, pageSize)` and clamps out-of-range pages so an empty page is never rendered."
      },
      {
        "zh": "省略号窗口：首尾各固定 `boundaryCount` 页、当前页两侧各留 `siblingCount` 页（默认 1 / 1，最多 7 个位置，与 Element Plus 的 pager-count:7 等价）。间隔正好 1 页时直接显示那个页号、不画省略号（各家共同的细节，否则会出现「1 2 … 4」）。上一页 / 下一页恒在，到边界置灰而非隐藏。",
        "en": "Ellipsis window: `boundaryCount` pages pinned at each end and `siblingCount` pages around the current one (default 1 / 1 — at most 7 slots, equivalent to Element Plus pager-count:7). When the gap is exactly one page the number itself is shown instead of an ellipsis (a detail every library shares, otherwise you get “1 2 … 4”). Prev / Next are always present and grey out at the ends rather than disappearing."
      },
      {
        "zh": "四个可选能力都是开关（不传就不出现）：`pageSizeOptions` 出「每页条数」下拉（切换时页码回到第 1 页，与 antd / MUI 同口径）、`showTotal` 出总数文案（`true` 走内置字典，也可给函数自定义）、`hideOnSinglePage` 单页时整条不渲染、`simple` 只留「‹ 2 / 36 ›」。位置由 `align` 决定：left / center / right，**默认 right**。",
        "en": "Four optional bits are switches (omit them and they vanish): `pageSizeOptions` adds a rows-per-page select (changing it resets to page 1, same as antd / MUI), `showTotal` adds the total copy (`true` uses the built-in dictionary, or pass a renderer), `hideOnSinglePage` drops the whole bar when there is a single page, and `simple` keeps only “‹ 2 / 36 ›”. Placement comes from `align`: left / center / right, **right by default**."
      },
      {
        "zh": "无障碍：根节点是 `nav`（`aria-label` 默认走内置字典「分页」，可覆盖），当前页带 `aria-current=\"page\"`，每个页码按钮有「第 n 页」的可读名，上一页 / 下一页的文案与禁用态都由控件负责 —— 调用方不用补 aria。",
        "en": "Accessibility: the root is a `nav` (its `aria-label` defaults to the built-in “Pagination”, overridable), the current page carries `aria-current=\"page\"`, every page button has a readable “Page n” name, and prev/next labels plus disabled states are the control’s job — callers add no aria."
      },
      {
        "zh": "与 Table 两种接法：① 独立控件，自己摆在表格下方 / 工具栏（表格不传 `pagination`）；② 内建 —— 给 `Table` 传 `pagination`，它先按当前页切片 `rows` 再渲染，并把分页条排在表格下方（`total` 缺省 = `rows.length` 本地分页；给了 `total` 则不切片，按服务端分页只摆页码）。`groups` 通栏模式与分页互斥，传了 groups 就忽略 pagination。",
        "en": "Two ways to wire it to Table: ① standalone — place it yourself under the table or in a toolbar (Table gets no `pagination`); ② built in — pass `pagination` to Table and it slices `rows` by the current page before rendering, with the pager placed underneath (omit `total` for local paging where total = rows.length; pass `total` for server-side paging where rows are not sliced and only the pager is rendered). The `groups` banner mode is mutually exclusive: when groups are given, pagination is ignored."
      }
    ],
    "api": [
      {
        "id": "ui-pagination",
        "rows": [
          {
            "name": "page / total",
            "type": "number / number",
            "def": "—",
            "required": "必填",
            "desc": {
              "zh": "当前页（1 起，越界自动夹回）/ 总条数（不是总页数）",
              "en": "Current page (1-based, clamped) / row count (not page count)"
            }
          },
          {
            "name": "pageSize",
            "type": "number",
            "def": "10",
            "desc": {
              "zh": "每页条数；总页数由它算出来",
              "en": "Rows per page; the page count derives from it"
            }
          },
          {
            "name": "onChange",
            "type": "(page, pageSize) => void",
            "def": "—",
            "required": "必填",
            "desc": {
              "zh": "切页与切每页条数都走它；切条数时页码回到 1",
              "en": "Fires for page changes and rows-per-page changes; the latter resets to page 1"
            }
          },
          {
            "name": "align",
            "type": "'left' | 'center' | 'right'",
            "def": "'right'",
            "desc": {
              "zh": "分页条位置（默认放右边）",
              "en": "Pager placement (right by default)"
            }
          },
          {
            "name": "siblingCount / boundaryCount",
            "type": "number / number",
            "def": "1 / 1",
            "desc": {
              "zh": "当前页两侧页数 / 首尾固定页数；1/1 合计最多 7 个位置",
              "en": "Pages beside the current one / pages pinned at each end; 1/1 gives at most 7 slots"
            }
          },
          {
            "name": "pageSizeOptions",
            "type": "number[]",
            "def": "—",
            "desc": {
              "zh": "传了才出现「每页条数」下拉",
              "en": "Only then does the rows-per-page select appear"
            }
          },
          {
            "name": "size",
            "type": "'sm' | 'md' | 'lg'",
            "def": "'md'",
            "desc": {
              "zh": "「每页条数」下拉的尺寸档位；页码按钮固定 md",
              "en": "Size of the rows-per-page select; page buttons stay md"
            }
          },
          {
            "name": "showTotal",
            "type": "boolean | (total, from, to) => ReactNode",
            "def": "—",
            "desc": {
              "zh": "总数文案：不传 = 不显示（默认关），传 true 走内置字典，传函数可自定义",
              "en": "Total copy: omitted = hidden (off by default), true uses the dictionary, a renderer customises it"
            }
          },
          {
            "name": "hideOnSinglePage",
            "type": "boolean",
            "def": "false",
            "desc": {
              "zh": "只有一页时整条不渲染",
              "en": "Render nothing when there is a single page"
            }
          },
          {
            "name": "simple",
            "type": "boolean",
            "def": "false",
            "desc": {
              "zh": "简洁模式：只留「‹ 2 / 36 ›」",
              "en": "Simple mode: only “‹ 2 / 36 ›”"
            }
          },
          {
            "name": "disabled / ariaLabel / translate",
            "type": "boolean / string / Translate",
            "def": "false / 内置「分页」/ —",
            "desc": {
              "zh": "整条禁用 / 无障碍名 / 覆盖内置文案",
              "en": "Disable the bar / accessible name / override built-in copy"
            }
          },
          {
            "name": "Table · pagination",
            "type": "TablePaginationConfig",
            "def": "—",
            "desc": {
              "zh": "同上参数，total 可省：不传 = 本地切片，给了 = 服务端分页（不切片）",
              "en": "Same params, total optional: omit to slice locally, pass it for server-side paging (no slicing)"
            }
          }
        ]
      }
    ],
    "code": [
      {
        "id": "ui-pagination-example",
        "lang": "tsx",
        "src": "import { Pagination, Table } from 'dsh-plugin-core/ui'\n\n// 独立控件：只给当前页 / 每页条数 / 总条数 —— 总页数与省略窗口由控件算，\n// 消费方永远不自己算页数、也不自己渲染页码\nh(Pagination, {\n  page, pageSize, total: 86,\n  onChange: (nextPage, nextSize) => { setPage(nextPage); setPageSize(nextSize) },\n  align: 'right',                 // left / center / right（默认 right）\n  pageSizeOptions: [10, 20, 50],  // 传了才出现「每页条数」下拉\n  size: 'sm',                     // 该下拉的尺寸：sm / md / lg（默认 md）\n  showTotal: true,                // 传了才出现「第 1-10 条，共 86 条」\n  siblingCount: 1,                // 当前页两侧留几页（默认 1）\n  boundaryCount: 1,               // 首尾各固定几页（默认 1；1/1 合计最多 7 个位置）\n  hideOnSinglePage: true,         // 只有一页时整条不渲染\n})\n\n// 简洁模式：只留上一页 / 下一页与「2 / 36」\nh(Pagination, { page, pageSize, total: 86, simple: true, onChange })\n\n// Table 内建：不传 total = 本地分页（rows 是全量，表格自己按当前页切片，页码排在表下）\nh(Table, {\n  columns, rows,\n  pagination: { page, pageSize, showTotal: true, onChange },\n})\n\n// 服务端分页：给了 total 就不切片（rows 只放当前页那几条），表格只负责摆页码\nh(Table, {\n  columns, rows: currentPageRows,\n  pagination: { page, pageSize, total: 86, onChange },\n})\n\n// 加载态（滚动加载，与分页二选一）：onLoadMore 本身就是开关 —— 传了就监听底部\nh(Table, {\n  columns, rows: [],\n  loading: true,                  // 首屏一条数据都没有：整表高占位（默认 160px）\n  loadingHeight: 160,\n})\n\nh(Table, {\n  columns, rows,\n  loadingMore: true,              // 正在取下一页：底部一行小转圈\n  hasMore: true,                  // false ⇒ 底部「没有更多数据」；noMoreText: false 可关\n  onLoadMore: () => fetchNextPage(),   // 滚到接近底部自动触发一次\n})"
      }
    ]
  },
  "feedback": {
    "id": "feedback",
    "heading": {
      "zh": "反馈件",
      "en": "Feedback"
    },
    "prose": [
      {
        "zh": "底层是 Sonner。toast 宿主是 globalThis 单例（`Symbol.for('dsh-plugin-core/toast-host')`）：首个副本建容器，其余把 payload 交它渲染。",
        "en": "Backed by Sonner. The toast host is a singleton on globalThis (`Symbol.for('dsh-plugin-core/toast-host')`): the first copy mounts the container, the rest hand their payload to it."
      },
      {
        "zh": "三条取舍（照用别改）：① 样式取首个副本；② position 全局共享；③ 不做卸载回收。无 document 的环境静默跳过。",
        "en": "Three trade-offs (accept them): ① styling comes from the first copy; ② position is shared per screen; ③ no unload reclamation. Environments without document skip silently."
      },
      {
        "zh": "`Loader` 是通用加载**图标**：只画图标，不带背景、不带内距、不带定位 —— 胶囊 / 圆角面这类背景、按钮内 / 标签内 / 漂浮这类位置，全归调用方自己包。两轴正交：`variant`（`ring` 默认开口弧旋转 / `blocks` 三块脉动）× `size`（`xs` 12 / `sm` 16 / `md` 24 / `lg` 32 / `xl` 48），几何画在 24×24 viewBox 里随尺寸等比缩放，描边与方块的视觉重量各档一致。颜色走 `currentColor`，跟着所在文字自动变色。默认 `aria-hidden`（纯装饰，语义由旁边文字或外层 `role=\"status\"` 承担）；要它自己播报就传 `label`。新形态加在库里（枚举 + 一段 CSS），不要在插件里另造一套转圈。",
        "en": "`Loader` is the generic loading **icon**: it draws the icon and nothing else — no background, no padding, no positioning. Pills / rounded surfaces belong to you, and so does placement (inside a button, inside a tag, floating). Two orthogonal axes: `variant` (`ring` default — a rotating open arc / `blocks` — three pulsing squares) × `size` (`xs` 12 / `sm` 16 / `md` 24 / `lg` 32 / `xl` 48). The geometry lives in a 24×24 viewBox and scales proportionally, so stroke and square weights match across tiers. Colour is `currentColor`, inheriting the surrounding text. It is `aria-hidden` by default (pure decoration — semantics come from nearby text or an outer `role=\"status\"`); pass `label` to have it announce itself. New variants go into the library (one enum value plus one CSS block), never a second spinner built in a plugin."
      },
      {
        "zh": "同族还有一个**具象** loading，边界与 `Loader` 一样（只画图形，背景与定位归调用方）：`LoaderBar` 是胶囊不定进度 —— 蓝色半截固定不动、只有它上面的细斜纹单向流动（0.55 秒走一个条纹周期），不表示任何百分比；尺寸档按**高度**给、宽固定 4:1。要停住（截图 / 打印）传 `animated={false}`。",
        "en": "One **concrete** loader in the same family, with the same boundary as `Loader` (graphics only — background and placement belong to the caller): `LoaderBar` is a capsule indeterminate bar — the blue half stays put while the thin stripes on it flow in one direction (one stripe period every 0.55s), encoding no percentage; sizes set the **height**, width is a fixed 4:1. Pass `animated={false}` to freeze it (screenshots / print)."
      },
      {
        "zh": "加载提示两种样式：`LoadingToast` 横排卡（转圈在左、文字在右，灰底与 notify 的 info 卡同色）、`LoadingBlock` 方块卡（转圈在上、文字在下，内距更大）。默认文案走内置字典「数据加载中」/「Loading」，传 `text` 覆盖。",
        "en": "Two loading styles: `LoadingToast` — a horizontal card (spinner left, text right, same grey as the notify info card) — and `LoadingBlock` — a square card (spinner above text, roomier padding). The default copy comes from the built-in dictionary (“数据加载中” / “Loading”); pass `text` to override."
      },
      {
        "zh": "命令式 `showLoading(opts)` 同样是 globalThis 单例（`Symbol.for('dsh-plugin-core/loading-host')`）：**屏幕上永远只有一张卡**，任何插件、任何屏位、多少次调用都一样 —— 后一次直接顶掉前一次，被顶掉那次的句柄再 `close()` 是空操作。**不自动消失**，收起只能自己调 `close()`。屏位默认 `bottom-center`（与 Toast 同屏位），`position` 可选 `top-left` / `top-center` / `top-right` / `center` / `bottom-left` / `bottom-center` / `bottom-right`。`mask` 默认 false（后面照常可点）；开了遮罩 `maskOpacity` 默认 0（全透明，但仍挡住点击）。要放进自己的空间（表格、卡片…）就就地渲染 `LoadingToast` / `LoadingBlock`——它们只管外观，位置与遮罩归调用方。",
        "en": "The imperative `showLoading(opts)` is another globalThis singleton (`Symbol.for('dsh-plugin-core/loading-host')`): **only one card ever exists** — across plugins, placements and call counts alike. A later call replaces the previous one, and the superseded handle’s `close()` is a no-op. It **never dismisses itself**; only your own `close()` removes it. Placement defaults to `bottom-center` (the Toast slot); `position` takes `top-left` / `top-center` / `top-right` / `center` / `bottom-left` / `bottom-center` / `bottom-right`. `mask` defaults to false (the page stays clickable); when enabled, `maskOpacity` defaults to 0 (fully transparent, still blocking clicks). To keep it inside your own area (table cell, card…), render `LoadingToast` / `LoadingBlock` in place — they are appearance only; placement and masking belong to the caller."
      },
      {
        "zh": "Modal 是自绘 overlay，不走 react-dom portal。",
        "en": "Modal is a self-drawn overlay, not a react-dom portal."
      },
      {
        "zh": "遮罩右边界读 `--dshpc-page-inset-right`（多个 dock 求和），自动让开右侧分栏，弹窗在**剩余区域**居中。弹窗无需任何遮罩参数；也别自己量分栏宽度（挂载异步，恒为 0）。",
        "en": "The mask’s right edge reads `--dshpc-page-inset-right` (summed across docks) and yields to the right column, centering the dialog in the **remaining** area. The dialog needs no mask props; never measure the column yourself (mounting is async, it always reads 0)."
      },
      {
        "zh": "命令式 `confirmModal(opts)` / `alertModal(opts)` 返回 Promise：前者 resolve `true`（确定）或 `false`（取消 / 遮罩 / Esc），后者关闭即 resolve。回调返回 Promise 时对应按钮自己转圈、整框锁死，settle 后才关。要「锁定期间留取消钮」传 `lockExceptions`（`confirmModal` 收 `['cancel']`、`alertModal` 收 `true`）；该能力只在 core 皮肤生效，`skin:\"host\"` 传了会告警并回落 core，不静默吞掉。host 皮肤本身只转交 `title` / `message` / `confirmText` / `cancelText` / `danger`，其余字段（回调、`notice`、`size`、宽度、`loadingText`、`closeOnMask`、`tone: warning` 等）传了同样告警并回落 core。",
        "en": "The imperative `confirmModal(opts)` / `alertModal(opts)` return a Promise: the former resolves `true` (confirmed) or `false` (cancel / mask / Esc), the latter resolves on close. When a callback returns a Promise, its button spins and the dialog locks until it settles. To keep the cancel button clickable while locked, pass `lockExceptions` (`confirmModal` takes `['cancel']`, `alertModal` takes `true`); it only works on the core skin — `skin:\"host\"` warns and falls back to core instead of swallowing it silently."
      },
      {
        "zh": "回调的返回值决定关不关：**只有 `false`**（同步返回，或 resolve 成 `false`）表示这次没成 —— 框留着让人重试；`true` / `undefined` / 其他返回值照常关；reject 也不关（错误打到控制台）。失败提示由回调自己出，调用点不必包 `try/catch`。",
        "en": "The callback’s return value decides whether it closes: **only `false`** (returned directly, or resolved to `false`) means it did not succeed — the dialog stays for a retry; `true` / `undefined` / anything else closes as usual; a rejection also keeps it open (the error is logged). The callback owns its failure message, so call sites need no `try/catch`."
      },
      {
        "zh": "**要「整框谁都别动」就传 `locked`**，别拿按钮 loading 顶替 —— 两者是两件事：loading 只管那一颗按钮转圈，`locked` 管整块面板。做法是**控件各自按自己的禁用态渲染**（Button / Input / Textarea / Checkbox / Segmented / Picker / 日期选择 / 分页 都会自己变灰并真的禁用，Tab 自然跳过），面板整块关掉**指针命中**（`pointer-events:none`），鼠标落到遮罩上 —— 遮罩在锁定时不是关闭路径，所以点它既不关窗也不穿透页面；不压任何灰色遮罩（蒙灰会让人以为坏了）。Tab 整个吃掉、锁定瞬间把面板里的活动焦点 blur 掉。它**只做「或」、从不写回**任何 `disabled`；受控项，不传 = 未锁，关掉重开自然复位。命令式那两个函数的回调会收到 `ctl`（`{ setLocked(bool) }`）；框关掉之后再调是空操作。",
        "en": "**When the whole dialog must be untouchable, pass `locked`** — do not fake it with button loading: loading only spins that one button, while `locked` covers the whole panel. **Each control renders its own disabled state** (Button / Input / Textarea / Checkbox / Segmented / Picker / date picker / pagination all dim themselves and are genuinely disabled, so Tab skips them), and the panel as a whole drops pointer hit-testing (`pointer-events:none`) so the mask catches the pointer — the mask is not a close path while locked, so clicking it neither closes nor falls through to the page; no dim veil (a veil reads as \"the app broke\"). Tab is swallowed and whatever was focused inside is blurred on lock. It **only ORs and never writes back** any `disabled`; controlled and stateless — omitted means unlocked. The imperative dialogs hand their callbacks a `ctl` (`{ setLocked(bool) }`); calling it after close is a no-op."
      },
      {
        "zh": "**锁定期留一个例外控件**（长任务提交后想先收起、活继续跑）：把任意 ReactNode（按钮 / 输入框 / 自绘都行，1~N 个）放进 `lockExceptions`，只有这一块仍可点、可 Tab，核心控件在里面也不自我禁用；其余按钮照灰、✕ / Esc / 点遮罩三条关闭路径仍封死。**该 prop 固定渲染在面板末尾**（footer 之后）；要放到头部 / footer / 正文等其他位置，用同包导出的 `ModalLockExempt` 就地包裹：`<ModalLockExempt><Button … /></ModalLockExempt>`，同一套机制。`useModalBackground()` 在例外子树里拿到收起出口 —— 你的收起钮 `onClick={useModalBackground()}` 即可；核心只发这个事件，**不结算、不隐藏**：你在这个回调里登记后台任务（如 `handle.background()`）并把 `backgrounded` 置 true。",
        "en": "**Keep one exception control interactive while locked** (collapse a long-running submit while the work continues): put any ReactNode (button / input / custom, 1~N) into `lockExceptions` — only that block stays clickable and Tab-reachable, and core controls inside do not self-disable; everything else stays dimmed and ✕ / Esc / mask still cannot close. **This prop always renders at the end of the panel** (after the footer); to place it in the header / footer / body, wrap it in place with the exported `ModalLockExempt`: `<ModalLockExempt><Button … /></ModalLockExempt>` — same mechanism. `useModalBackground()` yields the collapse outlet from inside the exception subtree — wire your collapse button as `onClick={useModalBackground()}`. The core only emits this event; it **neither settles nor hides**: in that callback you register the background job (e.g. `handle.background()`) and set `backgrounded` to true."
      },
      {
        "zh": "**收起 / 呼回**靠受控 `backgrounded`：true 时整窗用 `visibility:hidden` 隐藏（**DOM 不卸载**，输入内容 / 进度 / 滚动位置原样保留），同时撤掉 Tab / Esc 监听（看不见的弹窗不吞键、不被 Esc 关掉）；从后台列表还原就是把 `backgrounded` 置回 false —— 同一棵树原位回来，不重画、不重置。核心**不碰后台池**：登记 / 还原 / 跨页同步都是调用方用现成的 `task-notifications` 事件接（收起走 `backgrounded` 事件、呼回走 `restored` 事件），`ui` 不依赖 `adv.*`。刷新 / 切页后原树不在了，就明说做不到，别画个空壳冒充还原。",
        "en": "**Collapse / restore** is the controlled `backgrounded` prop: true hides the whole window with `visibility:hidden` (**DOM stays mounted** — input, progress and scroll position are preserved) and detaches the Tab / Esc listeners (an invisible dialog neither swallows keys nor closes on Esc); restoring from a background list is just setting `backgrounded` back to false — the same tree returns in place, no repaint, no reset. The core **does not touch the task pool**: registration / restore / cross-page sync are wired by the caller through the existing `task-notifications` events (collapse via the `backgrounded` event, restore via `restored`), `ui` never imports `adv.*`. After a refresh / page change the original tree is gone — say so plainly instead of drawing an empty shell that pretends to restore."
      },
      {
        "zh": "**边界：有 `locked` 不等于一定能留例外。** 不传例外 = 全封，这是设计。例外只豁免「可交互」，**不豁免三条关闭路径**（✕ / Esc / 遮罩仍封死），也不替你结算 Promise。`ConfirmModal` / `AlertModal` 是按钮封闭的封装，它们的 `lockExceptions` 只接受**内置按钮名**（`ConfirmModal` 收 `cancel` / `confirm`，`AlertModal` 收布尔），不照搬 `Modal` 的任意 ReactNode 槽；将来开放自定义按钮时再用 `ModalLockExempt`。`skin:'host'` 皮肤由宿主原生弹窗渲染，**不支持例外**（也拿不到 `useModalBackground`），需要例外就用 core 皮肤。",
        "en": "**Boundary: having `locked` does not mean an exception is always available.** Omitted exceptions = everything locked, by design. An exception only exempts *interaction* — it **never opens the three close paths** (✕ / Esc / mask stay blocked) and never settles a Promise for you. `ConfirmModal` / `AlertModal` are button-sealed wrappers: their `lockExceptions` accepts only **built-in button names** (`ConfirmModal` takes `cancel` / `confirm`, `AlertModal` takes a boolean) rather than `Modal`'s arbitrary ReactNode slot; when custom buttons are opened up later, use `ModalLockExempt`. The `skin:'host'` skin is rendered by the host native dialog and **does not support exceptions** (nor `useModalBackground`); use the core skin when you need them."
      }
    ],
    "api": [
      {
        "id": "ui-feedback",
        "rows": [
          {
            "name": "showToast(message, opts?)",
            "type": "",
            "def": "",
            "desc": {
              "zh": "官方 Sonner 原味（轻量原生观感；demo 统一用 notify）。只投递，界面由 `mountToasts()` 挂。opts: `{ variant?, durationMs?, color?, onDismiss?, position? }`，6 向定位，明暗跟随宿主",
              "en": "Raw official Sonner flavour (lightweight, native look; the demo standardises on notify). Delivers only — `mountToasts()` owns the UI. opts `{ variant?, durationMs?, color?, onDismiss?, position? }`, 6-way placement, theme follows host"
            }
          },
          {
            "name": "notify(message, opts?)",
            "type": "",
            "def": "",
            "desc": {
              "zh": "默认用这个。纯投递、不碰 DOM：opts: `{ variant?, description?, durationMs?, position?, actions? }`，actions 用自带 Button（1–2 个）；`{ broadcast: true }` 时不能带 actions",
              "en": "Use this by default. Pure delivery, no DOM: opts `{ variant?, description?, durationMs?, position?, actions? }`, actions use our own Button (1–2); `{ broadcast: true }` cannot carry actions"
            }
          },
          {
            "name": "mountToasts()",
            "type": "",
            "def": "",
            "desc": {
              "zh": "挂上提示界面：唯一容器 + Toaster，并订阅投递队列。页面加载调一次（apply 里），无 DOM 环境自动跳过",
              "en": "Mounts the toast UI: one container + Toaster subscribed to the queue. Call once per page (in apply); skipped without a DOM"
            }
          },
          {
            "name": "connectToasts()",
            "type": "",
            "def": "",
            "desc": {
              "zh": "接上广播接收端（纯逻辑、零 DOM）：此后别的页面广播的提示进入投递队列。页面加载调一次",
              "en": "Wires the broadcast receiver (pure logic, no DOM): toasts broadcast by other pages land in the queue. Call once per page"
            }
          },
          {
            "name": "showHostToast(message, opts?)",
            "type": "",
            "def": "",
            "desc": {
              "zh": "宿主原生 Toast，走 `dsh-plugin-core/ui/host-toast` 子路径。opts: `{ tone?, holdMs?, actions?, onDismiss? }`",
              "en": "Host-native Toast from the `dsh-plugin-core/ui/host-toast` subpath. opts `{ tone?, holdMs?, actions?, onDismiss? }`"
            }
          },
          {
            "name": "showLoading(opts?)",
            "type": "",
            "def": "",
            "desc": {
              "zh": "全局加载提示（全局唯一一处），返回 `{ close() }`。opts: `{ text?, variant?: 'toast' | 'block', position?, mask?, maskOpacity?, translate? }`；position 默认 bottom-center",
              "en": "Global loading hint (one spot globally) returning `{ close() }`. opts `{ text?, variant?: 'toast' | 'block', position?, mask?, maskOpacity?, translate? }`; position defaults to bottom-center"
            }
          },
          {
            "name": "Loader({ variant?, size?, label?, className? })",
            "type": "",
            "def": "",
            "desc": {
              "zh": "通用加载图标：variant 两形态 × size 五档；无背景无定位，颜色走 currentColor",
              "en": "Generic loading icon: two variants × five sizes; no background or positioning, colour via currentColor"
            }
          },
          {
            "name": "LoaderBar({ size?, animated?, label?, className? })",
            "type": "",
            "def": "",
            "desc": {
              "zh": "胶囊不定进度：蓝色段固定、斜纹单向流动；尺寸按高度给，宽固定 4:1",
              "en": "Capsule indeterminate bar: the blue segment stays put while its stripes flow; sizes set height, width is a fixed 4:1"
            }
          },
          {
            "name": "LoadingToast({ text? })",
            "type": "",
            "def": "",
            "desc": {
              "zh": "就地渲染的横排加载卡（转圈在左）",
              "en": "In-place horizontal loading card (spinner left)"
            }
          },
          {
            "name": "LoadingBlock({ text? })",
            "type": "",
            "def": "",
            "desc": {
              "zh": "就地渲染的方块加载卡（转圈在上、文字在下）",
              "en": "In-place square loading card (spinner above text)"
            }
          },
          {
            "name": "Loading({ anchorId? })",
            "type": "",
            "def": "",
            "desc": {
              "zh": "贴到主内容容器右下角的加载指示；anchorId 默认 dshpc-main",
              "en": "Loading indicator pinned to the main container’s bottom-right; anchorId defaults to dshpc-main"
            }
          },
          {
            "name": "RunningBlocks()",
            "type": "",
            "def": "",
            "desc": {
              "zh": "运行中的占位块",
              "en": "Placeholder blocks while running"
            }
          },
          {
            "name": "SectionHead({ icon?, title, right?, accent?, flush? })",
            "type": "",
            "def": "",
            "desc": {
              "zh": "分区标题：标签（可选，画出来的短竖线）/ icon + 标题 + 右侧控件。accent = 标签颜色（内置色名 / 任意色值 / default / false 不画）；flush = 去底边距",
              "en": "Section heading: optional drawn bar / icon + title + right controls. accent = bar colour (built-in name / raw value / default / false for none); flush = no bottom margin"
            }
          },
          {
            "name": "MarqueeText({ text, style?, className? })",
            "type": "",
            "def": "",
            "desc": {
              "zh": "超长省略、hover 滚动",
              "en": "Ellipsis on overflow, scroll on hover"
            }
          },
          {
            "name": "LiveText({ render, style? })",
            "type": "",
            "def": "",
            "desc": {
              "zh": "定时重渲染（相对时间这类）",
              "en": "Periodic re-render (for relative time etc.)"
            }
          },
          {
            "name": "useLocale()",
            "type": "",
            "def": "",
            "desc": {
              "zh": "当前语言，并在宿主切语言（`<html lang>` 变化）时重渲；内置文案本来就跟随宿主，这个 hook 只补「切完刷新」",
              "en": "Current locale, re-rendering when the host switches language (`<html lang>` change); built-in copy already follows the host, this hook only adds the post-switch refresh"
            }
          },
          {
            "name": "startResizeLayoutWidth(opts)",
            "type": "",
            "def": "",
            "desc": {
              "zh": "拖拽调整布局宽度（root 不传则回落 #dshpc-root）",
              "en": "Drag to resize layout width (falls back to #dshpc-root if root omitted)"
            }
          }
        ]
      },
      {
        "id": "ui-modal",
        "rows": [
          {
            "name": "title",
            "type": "ReactNode",
            "def": "—",
            "desc": {
              "zh": "标题",
              "en": "Title"
            }
          },
          {
            "name": "subtitle",
            "type": "ReactNode",
            "def": "—",
            "desc": {
              "zh": "标题**下方**的副标题行（等宽小字；会话 id 这类标识放这里，别塞正文）",
              "en": "Subtitle line **under** the title (monospace caption; put identifiers such as a session id here, not in the body)"
            }
          },
          {
            "name": "headerExtra",
            "type": "ReactNode",
            "def": "—",
            "desc": {
              "zh": "标题**同一行**右侧的小块（徽标 / 计数）：紧跟标题，不跨标题与副标题两行居中",
              "en": "Small block (badge / count) on the **same line** as the title: it sits right after the title, never centered across the title and subtitle lines"
            }
          },
          {
            "name": "headerActions",
            "type": "ReactNode",
            "def": "—",
            "desc": {
              "zh": "头部右侧动作区（关闭钮之外）",
              "en": "Header actions area (besides the close button)"
            }
          },
          {
            "name": "onClose",
            "type": "() => void",
            "def": "—",
            "desc": {
              "zh": "不传则不显示关闭钮",
              "en": "No close button if omitted"
            }
          },
          {
            "name": "closeOnMask",
            "type": "boolean",
            "def": "'true'",
            "desc": {
              "zh": "点遮罩关闭；误触代价大的场景设 false",
              "en": "Close on mask click; set false where mis-clicks are costly"
            }
          },
          {
            "name": "escClose",
            "type": "boolean",
            "def": "'true'",
            "desc": {
              "zh": "Esc 关闭",
              "en": "Close on Esc"
            }
          },
          {
            "name": "busy",
            "type": "boolean",
            "def": "false",
            "desc": {
              "zh": "有异步在跑（footer 里的 `Button` 正在 loading）：遮罩 / Esc / ✕ 三条关闭路径一起失效，内容照常。否决项，不替代 closeOnMask / escClose",
              "en": "Async work in flight (a footer `Button` is loading): mask / Esc / ✕ all stop closing while content keeps rendering. A veto, not a replacement for closeOnMask / escClose"
            }
          },
          {
            "name": "locked",
            "type": "boolean",
            "def": "false",
            "desc": {
              "zh": "**锁死全部交互**（与 loading 解耦）：面板里的核心控件各自按**自己的禁用态**渲染（灰掉、点不动、Tab 跳过），面板整块关掉指针命中（pointer-events:none），鼠标落到遮罩上 —— 锁定时遮罩不是关闭路径，点它不关窗也不穿透；**不压任何灰色遮罩**。Tab 整个吃掉、锁定瞬间把面板里的活动焦点 blur 掉；三条关闭路径同时失效。自绘原生表单元素顺带**近似变灰**（特异性 0，只写 opacity / cursor，可被你的规则或 `--dshpc-lock-dim: 1` 覆盖）。只做「或」、不写回调用方的 `disabled`。受控项（关掉重开自然回到未锁）",
              "en": "**Locks every interaction** (decoupled from loading): core controls render in **their own disabled state** (dimmed, unclickable, skipped by Tab), and the panel drops pointer hit-testing so the mask catches the pointer — the mask is not a close path while locked, so clicking it neither closes nor falls through; **no dim veil**. Tab is swallowed and focus inside is blurred on lock; all three close paths stop working. Self-drawn native form elements get an **approximate dim** (zero specificity, opacity / cursor only, overridable by your rule or `--dshpc-lock-dim: 1`). Only ORs, never writes back `disabled`. Controlled and stateless"
            }
          },
          {
            "name": "lockExceptions",
            "type": "ReactNode",
            "def": "—",
            "desc": {
              "zh": "锁定期间的例外控件（1~N 个任意节点），**固定渲染在面板末尾**：只有这一块仍可点、可 Tab，核心控件在其中不自我禁用；其余按钮照灰、三条关闭路径仍封死。要放其他位置用 `ModalLockExempt` 就地包裹。不传则 locked 一刀切",
              "en": "Interactive exceptions while locked (1~N arbitrary nodes), **always rendered at the end of the panel**: only this block stays clickable / Tab-reachable and core controls inside do not self-disable; everything else stays dimmed, all three close paths still blocked. Wrap in place with `ModalLockExempt` to place it elsewhere. Omit for all-or-nothing locking"
            }
          },
          {
            "name": "ModalLockExempt",
            "type": "ReactNode",
            "def": "—",
            "desc": {
              "zh": "（同包导出）在面板任意位置声明一个例外域：`<ModalLockExempt><Button … /></ModalLockExempt>`。与 `lockExceptions` 同一套机制，适合放进 `headerActions` / `footer` / 正文。只豁免交互，不放开三条关闭路径",
              "en": "(same package export) Declares an exemption region anywhere in the panel: `<ModalLockExempt><Button … /></ModalLockExempt>`. Same mechanism as `lockExceptions`; use it inside `headerActions` / `footer` / body. Only exempts interaction, never the three close paths"
            }
          },
          {
            "name": "onBackground",
            "type": "() => void",
            "def": "—",
            "desc": {
              "zh": "收起出口，例外子树内也可经 `useModalBackground()` 取到。核心只发事件，不结算、不隐藏；在回调里登记后台任务并置 `backgrounded`",
              "en": "Collapse outlet, also reachable from the exception subtree via `useModalBackground()`. The core only emits — it never settles or hides; register the background job and set `backgrounded` in the callback"
            }
          },
          {
            "name": "backgrounded",
            "type": "boolean",
            "def": "false",
            "desc": {
              "zh": "受控收起态。true = 整窗 visibility:hidden 隐藏但 DOM 不卸载（输入 / 进度 / 滚动原样保留），并撤掉 Tab / Esc 监听；还原 = 置回 false。受控项、不落内部 state",
              "en": "Controlled collapse flag. true hides the window with visibility:hidden without unmounting (input / progress / scroll preserved) and detaches Tab / Esc listeners; restore = back to false. Controlled, stateless"
            }
          },
          {
            "name": "maxWidth",
            "type": "string",
            "def": "按 size",
            "desc": {
              "zh": "任意 CSS 值，覆盖 size 的宽度上限；不要用 vw（遮罩已按右侧分栏让位）",
              "en": "Any CSS value, overriding the size’s max width; avoid vw (the mask already yielded to the right column)"
            }
          },
          {
            "name": "hideHeader",
            "type": "boolean",
            "def": "'false'",
            "desc": {
              "zh": "不渲染头部（沉浸式）",
              "en": "Skip header (immersive)"
            }
          },
          {
            "name": "footer",
            "type": "ReactNode",
            "def": "—",
            "desc": {
              "zh": "底栏（按钮区；上下内距相等、内容垂直居中）",
              "en": "Footer (button area; symmetric padding, vertically centred)"
            }
          },
          {
            "name": "notice",
            "type": "string",
            "def": "—",
            "desc": {
              "zh": "底栏**左侧**的一行过程提示：换文案即翻牌，**默认带常驻扫光**（不动也看得出在动），超长省略 + hover 跑马灯。不传 = 不占位、与以前完全一样；**传空字符串 = 清场**；footer 也可不给（它会自己撑起底栏）",
              "en": "One-line progress notice on the **left** of the footer: changing the string flips it, and it carries the **persistent sheen by default** (still reads as active when unchanged); overflow elides and marquees on hover. Omitted = nothing at all (unchanged behaviour); **an empty string clears it**; `footer` may be omitted too — the notice alone brings the footer up"
            }
          },
          {
            "name": "footerDivider",
            "type": "boolean",
            "def": "'true'",
            "desc": {
              "zh": "底栏上面的那条分隔线；传 false 关掉（sm 确认框本来就没有）",
              "en": "The divider above the footer; pass false to drop it (sm dialogs never have one)"
            }
          },
          {
            "name": "className",
            "type": "string",
            "def": "—",
            "desc": {
              "zh": "追加 class（只补布局 / 视觉修饰，别覆盖皮肤）",
              "en": "Extra class (layout / visual tweaks only; do not override the skin)"
            }
          },
          {
            "name": "children",
            "type": "ReactNode",
            "def": "—",
            "desc": {
              "zh": "主体",
              "en": "Body"
            }
          }
        ]
      },
      {
        "id": "ui-confirm-dialog",
        "rows": [
          {
            "name": "title / message",
            "type": "ReactNode",
            "def": "—",
            "desc": {
              "zh": "标题 / 说明文字或任意内容；无标题时整条头部消失",
              "en": "Title / body text or any content; no title means no header row"
            }
          },
          {
            "name": "tone",
            "type": "'primary' | 'danger' | 'warning'",
            "def": "'primary'",
            "desc": {
              "zh": "确认钮语义档（决定按钮颜色）",
              "en": "Confirm button tone (sets its colour)"
            }
          },
          {
            "name": "confirmText / cancelText",
            "type": "string",
            "def": "内置字典「确定」/「取消」",
            "desc": {
              "zh": "按钮文案",
              "en": "Button labels"
            }
          },
          {
            "name": "confirmWidth / cancelWidth",
            "type": "number | string",
            "def": "—",
            "desc": {
              "zh": "两颗钮各自定宽（px 或任意 CSS 宽度）；loading 转圈会把按钮撑宽，定宽后不跳",
              "en": "Per-button fixed width (px or any CSS width); loading would otherwise widen the button and shift its neighbour"
            }
          },
          {
            "name": "loadingText",
            "type": "boolean",
            "def": "true",
            "desc": {
              "zh": "传 false：loading 时两颗钮清文案、锁住有文案的宽度、只留居中的圈（见 `Button.loadingText`）",
              "en": "Pass false: while loading, both buttons drop their labels, freeze at the labelled width and show a centred spinner (see `Button.loadingText`)"
            }
          },
          {
            "name": "onConfirm / onCancel",
            "type": "() => unknown",
            "def": "—",
            "desc": {
              "zh": "确认 / 取消回调；返回 Promise 时按钮转圈、整框锁死，settle 后恢复；返回 `false` 不关",
              "en": "Confirm / cancel callback; a Promise makes its button spin and locks the dialog until it settles; `false` keeps it open"
            }
          },
          {
            "name": "confirmLoading / cancelLoading",
            "type": "boolean",
            "def": "false",
            "desc": {
              "zh": "外部驱动对应按钮 loading，与按钮自身异步状态取或",
              "en": "External loading for that button, OR-ed with its own async state"
            }
          },
          {
            "name": "notice",
            "type": "string",
            "def": "—",
            "desc": {
              "zh": "底栏**左侧**的一行过程提示（loading 期间逐步换文案、换一句翻一次牌，超长省略 + hover 跑马灯）。不传 = 不占位；**传空字符串 = 清场**（同一块地方复用下一轮时用它把上一句清掉）",
              "en": "One-line progress notice on the **left** of the footer (swap the string while loading, each change flips; overflow elides and marquees on hover). Omitted = nothing at all; **an empty string clears it** (use it when the same spot is reused for the next round)"
            }
          },
          {
            "name": "closeOnMask",
            "type": "boolean",
            "def": "'true'",
            "desc": {
              "zh": "点遮罩关闭（等于取消）",
              "en": "Close on mask click (treated as cancel)"
            }
          },
          {
            "name": "locked",
            "type": "boolean",
            "def": "false",
            "desc": {
              "zh": "锁死全部交互（含义同 `Modal.locked`）：整框点不动、Tab 进不去、三条关闭路径同时失效。不传例外则连内置钮一起封",
              "en": "Lock every interaction (same as `Modal.locked`): the whole dialog is unclickable, Tab cannot enter, all three close paths stop working. Without exceptions the built-in buttons are locked too"
            }
          },
          {
            "name": "lockExceptions",
            "type": "readonly ('cancel' | 'confirm')[]",
            "def": "—",
            "desc": {
              "zh": "`locked` 期间仍可点的**内置按钮**：典型 `[cancel]`（长任务里允许取消）。只收内置钮名、不透传自定义控件；不传 = 全封。只豁免交互，三条关闭路径仍封死",
              "en": "Built-in buttons that stay clickable while `locked`: typically `[cancel]` (let the user cancel a long task). Only built-in button names, no custom controls; omitted = all locked. Only exempts interaction, never the three close paths"
            }
          },
          {
            "name": "size",
            "type": "ModalSize",
            "def": "'sm'",
            "desc": {
              "zh": "尺寸档",
              "en": "Size tier"
            }
          },
          {
            "name": "translate",
            "type": "Translate",
            "def": "内置字典",
            "desc": {
              "zh": "覆盖确定 / 取消文案",
              "en": "Override confirm / cancel copy"
            }
          }
        ]
      },
      {
        "id": "ui-alert-dialog",
        "rows": [
          {
            "name": "title / message",
            "type": "ReactNode",
            "def": "—",
            "desc": {
              "zh": "标题 / 说明文字或任意内容；无标题时整条头部消失",
              "en": "Title / body text or any content; no title means no header row"
            }
          },
          {
            "name": "severity",
            "type": "'info' | 'success' | 'warning' | 'error'",
            "def": "'info'",
            "desc": {
              "zh": "信号档：头部图标与配色由它决定",
              "en": "Signal tier: sets the header glyph and colour"
            }
          },
          {
            "name": "confirmText",
            "type": "string",
            "def": "内置字典「知道了」",
            "desc": {
              "zh": "按钮文案",
              "en": "Button label"
            }
          },
          {
            "name": "confirmWidth",
            "type": "number | string",
            "def": "—",
            "desc": {
              "zh": "确认钮定宽（px 或任意 CSS 宽度）；loading 转圈会把按钮撑宽，定宽后不跳",
              "en": "Fixed width for the confirm button (px or any CSS width); loading would otherwise widen it"
            }
          },
          {
            "name": "loadingText",
            "type": "boolean",
            "def": "true",
            "desc": {
              "zh": "传 false：loading 时清文案、锁住有文案的宽度、只留居中的圈（见 `Button.loadingText`）",
              "en": "Pass false: while loading, drop the label, freeze at the labelled width and show a centred spinner (see `Button.loadingText`)"
            }
          },
          {
            "name": "onConfirm",
            "type": "() => unknown",
            "def": "—",
            "desc": {
              "zh": "确认 / 遮罩 / Esc 的统一出口；返回 Promise 时转圈锁框，返回 `false` 不关",
              "en": "Single exit for confirm / mask / Esc; a Promise spins and locks it, `false` keeps it open"
            }
          },
          {
            "name": "confirmLoading",
            "type": "boolean",
            "def": "false",
            "desc": {
              "zh": "外部驱动按钮 loading，与按钮自身异步状态取或",
              "en": "External button loading, OR-ed with its own async state"
            }
          },
          {
            "name": "notice",
            "type": "string",
            "def": "—",
            "desc": {
              "zh": "底栏**左侧**的一行过程提示（loading 期间逐步换文案、换一句翻一次牌，超长省略 + hover 跑马灯）。不传 = 不占位；**传空字符串 = 清场**（同一块地方复用下一轮时用它把上一句清掉）",
              "en": "One-line progress notice on the **left** of the footer (swap the string while loading, each change flips; overflow elides and marquees on hover). Omitted = nothing at all; **an empty string clears it** (use it when the same spot is reused for the next round)"
            }
          },
          {
            "name": "closeOnMask",
            "type": "boolean",
            "def": "'true'",
            "desc": {
              "zh": "点遮罩关闭",
              "en": "Close on mask click"
            }
          },
          {
            "name": "locked",
            "type": "boolean",
            "def": "false",
            "desc": {
              "zh": "锁死全部交互（含义同 `Modal.locked`）：整框点不动、Tab 进不去、三条关闭路径同时失效。不传例外则确认钮也封",
              "en": "Lock every interaction (same as `Modal.locked`): the whole dialog is unclickable, Tab cannot enter, all three close paths stop working. Without an exception the confirm button is locked too"
            }
          },
          {
            "name": "lockExceptions",
            "type": "boolean",
            "def": "false",
            "desc": {
              "zh": "`locked` 期间确认钮是否仍可点（单按钮弹窗）。不传 = 全封；只豁免交互，三条关闭路径仍封死",
              "en": "Whether the confirm button stays clickable while `locked` (single-button dialog). Omitted = all locked; only exempts interaction, never the three close paths"
            }
          },
          {
            "name": "size",
            "type": "ModalSize",
            "def": "'sm'",
            "desc": {
              "zh": "尺寸档",
              "en": "Size tier"
            }
          },
          {
            "name": "translate",
            "type": "Translate",
            "def": "内置字典",
            "desc": {
              "zh": "覆盖按钮文案",
              "en": "Override the button copy"
            }
          }
        ]
      },
      {
        "id": "ui-imperative-dialog",
        "rows": [
          {
            "name": "confirmModal(opts)",
            "type": "Promise<boolean>",
            "def": "—",
            "desc": {
              "zh": "命令式确认框；opts 同 `ConfirmModal`，另有 `skin`；`true` = 确定",
              "en": "Imperative confirm; opts match `ConfirmModal` plus `skin`; `true` = confirmed"
            }
          },
          {
            "name": "alertModal(opts)",
            "type": "Promise<void>",
            "def": "—",
            "desc": {
              "zh": "命令式警告框；opts 同 `AlertModal`，另有 `skin`；关闭即 resolve",
              "en": "Imperative alert; opts match `AlertModal` plus `skin`; resolves on close"
            }
          },
          {
            "name": "skin",
            "type": "'core' | 'host'",
            "def": "'core'",
            "desc": {
              "zh": "host 走宿主原生 Modal（需先引入适配层 `official.js`，未注册则回落 core 并告警）。host 只认 `title` / `message` / `confirmText` / `cancelText` / `tone: danger`；传了其他任何字段（`onConfirm` / `onCancel`、`notice`、`size`、宽度、`loadingText`、`closeOnMask`、`tone: warning`、`lockExceptions`…）都会**告警并回落 core**，不会静默降级",
              "en": "host uses the host’s native Modal (requires the `official.js` adapter; falls back to core with a warning when unregistered). host accepts only `title` / `message` / `confirmText` / `cancelText` / `tone: danger`; passing anything else (`onConfirm` / `onCancel`, `notice`, `size`, widths, `loadingText`, `closeOnMask`, `tone: warning`, `lockExceptions`…) **warns and falls back to core** instead of silently degrading"
            }
          },
          {
            "name": "lockExceptions",
            "type": "readonly ('cancel' | 'confirm')[] | boolean",
            "def": "—",
            "desc": {
              "zh": "同组件式：锁定期间仍可点的内置钮（`confirmModal` 收 `cancel` / `confirm` 数组，`alertModal` 收布尔）。只在 core 皮肤生效；`skin:\"host\"` 传了会告警并回落 core",
              "en": "Same as the component form: built-in buttons that stay clickable while locked (`confirmModal` takes a `cancel` / `confirm` array, `alertModal` a boolean). Only effective on the core skin; `skin:\"host\"` warns and falls back to core when passed"
            }
          }
        ]
      }
    ]
  },
  "ui-sidesheet": {
    "id": "ui-sidesheet",
    "heading": {
      "zh": "SideSheet（侧边抽屉）",
      "en": "SideSheet (side drawer)"
    },
    "prose": [
      {
        "zh": "从屏幕左 / 右缘滑入的**覆盖式**浮层。皮肤与 `PanelDock` **一模一样**（同一份 `side-panel.css`：头部排版、拖拽条、关闭钮、边框、阴影、入场动画），宽度也能拖；差别只在**怎么占位**：分栏是 sticky 占宽、把主区挤窄（调用方必须给挂载点），抽屉是 absolute 盖上去（自铺遮罩，不需要挂载点）。",
        "en": "An **overlay** sliding in from the left or right edge. It shares the **exact same skin** as `PanelDock` (one `side-panel.css`: header layout, resize handle, close button, border, shadow, entrance animation) and resizes by dragging too; the only difference is **how it occupies space**: a dock is sticky and narrows the main area (caller must supply a mount), a sheet is absolute and covers it (lays its own mask, no mount needed)."
      },
      {
        "zh": "**没有收起**：抽屉没有收起钮、也没有收进去之后贴在边上的耳朵 —— 关就是关（用户 2026-11-02）。要「收起来还留着入口」那个形态，用 `PanelDock`。",
        "en": "**No collapse**: there is no collapse button and no edge ear to reopen from — closing means closing (decided 2026-11-02). For “collapse but keep an entry point”, use `PanelDock`."
      },
      {
        "zh": "开关行为与 `Modal` 一致：**渲染即显示**（`{open && <SideSheet … />}`）、点遮罩 / Esc / ✕ 三条关闭路径都在，且可分别关掉（`closeOnMask` / `escClose` / `closable`）。遮罩右边界照样让开右侧分栏（读 `--dshpc-page-inset-right`），分级走 drawer 档（低于 modal、高于 dock）。",
        "en": "Closing behaves exactly like `Modal`: **rendered means visible** (`{open && <SideSheet … />}`), with mask click / Esc / ✕ all wired and individually switchable (`closeOnMask` / `escClose` / `closable`). The mask still yields to the right column (`--dshpc-page-inset-right`) and sits on the drawer z-tier (below modal, above dock)."
      },
      {
        "zh": "宽度：初始 460px（与 PanelDock 同档）、下限 320、上限默认只受遮罩盒限制，都可调。**默认就能拖**（`resizable={false}` 关掉）；拖动期把面板自己那条边框染成蓝色渐变，与分栏同款（不在旁边另加一条线）。拖出来的宽度只活在组件内，下次打开回到初始值。",
        "en": "Width: starts at 460px (same as PanelDock), floor 320, ceiling defaults to the mask box — all adjustable. **Draggable by default** (`resizable={false}` to turn it off); while dragging, the panel’s own border becomes the blue gradient, same as the dock (never a second line beside it). A dragged width lives inside the component only — reopening starts from the initial value again."
      }
    ],
    "api": [
      {
        "id": "ui-sidesheet",
        "rows": [
          {
            "name": "side",
            "type": "'left' | 'right'",
            "def": "'left'",
            "desc": {
              "zh": "贴哪条边、从哪边滑入；拖拽条自动落到朝内那一侧",
              "en": "Which edge it hugs and slides from; the resize handle moves to the inner edge"
            }
          },
          {
            "name": "title / icon / extra",
            "type": "ReactNode",
            "def": "—",
            "desc": {
              "zh": "内置头的标题 / 标题前图标 / 标题右侧任意内容（与 PanelDock 同槽）",
              "en": "Built-in header: title / icon before it / anything to the right (same slots as PanelDock)"
            }
          },
          {
            "name": "header",
            "type": "ReactNode | null",
            "def": "—",
            "desc": {
              "zh": "整块替换头部；`null` = 不要头部（关闭钮浮到右上角）",
              "en": "Replace the whole header; `null` = no header (close button floats top-right)"
            }
          },
          {
            "name": "onClose / closable / closeIcon",
            "type": "() => void / boolean / ReactNode",
            "def": "— / 跟随 onClose / ✕",
            "desc": {
              "zh": "关闭回调；不传则不出关闭钮",
              "en": "Close handler; no close button if omitted"
            }
          },
          {
            "name": "open",
            "type": "boolean",
            "def": "true",
            "desc": {
              "zh": "受控开关：传 false 时先播收起动画再卸载（想有收起效果就常驻渲染它、只切这个布尔）",
              "en": "Controlled flag: false plays the collapse animation before unmounting (keep it mounted and toggle this to get the exit motion)"
            }
          },
          {
            "name": "closeOnMask / escClose",
            "type": "boolean",
            "def": "'true' / 'true'",
            "desc": {
              "zh": "点遮罩关闭 / Esc 关闭",
              "en": "Close on mask click / on Esc"
            }
          },
          {
            "name": "busy",
            "type": "boolean",
            "def": "false",
            "desc": {
              "zh": "有异步在跑（footer 里的 `Button` 正在 loading）：遮罩 / Esc / ✕ 三条关闭路径一起失效，内容照常。否决项，不替代 closeOnMask / escClose",
              "en": "Async work in flight (a footer `Button` is loading): mask / Esc / ✕ all stop closing while content keeps rendering. A veto, not a replacement for closeOnMask / escClose"
            }
          },
          {
            "name": "locked",
            "type": "boolean",
            "def": "false",
            "desc": {
              "zh": "锁死全部交互（含义同 `Modal.locked`）：核心控件各自按自己的禁用态渲染 + 面板关指针命中 + 三条关闭路径失效；不压灰色遮罩、不写回任何 `disabled`",
              "en": "Lock every interaction (same as `Modal.locked`): core controls render in their own disabled state, the panel drops pointer hit-testing, all three close paths stop working; no dim veil and no writing back to any `disabled`"
            }
          },
          {
            "name": "width / minWidth / maxWidth",
            "type": "number / number / number",
            "def": "460 / 320 / —",
            "desc": {
              "zh": "初始宽度 / 拖拽下限 / 拖拽上限（px；上限缺省 = 遮罩盒宽）",
              "en": "Initial width / resize floor / resize ceiling (px; ceiling defaults to the mask box)"
            }
          },
          {
            "name": "resizable",
            "type": "boolean",
            "def": "true",
            "desc": {
              "zh": "能否拖宽（关掉就没有拖拽条）",
              "en": "Whether it resizes by dragging (off = no handle)"
            }
          },
          {
            "name": "footer / children",
            "type": "ReactNode / ReactNode",
            "def": "— / —",
            "desc": {
              "zh": "底栏 / 主体（主体是唯一滚动容器）",
              "en": "Footer / body (the body is the only scroll container)"
            }
          },
          {
            "name": "notice",
            "type": "string",
            "def": "—",
            "desc": {
              "zh": "底栏**左侧**的一行过程提示（换文案即翻牌，**默认带常驻扫光**，超长省略 + hover 跑马灯）。不传 = 不占位；**传空字符串 = 清场**（抽屉常驻渲染，关掉再开时用它清上一轮）",
              "en": "One-line progress notice on the **left** of the footer (changing it flips; it carries the **persistent sheen by default**; overflow elides and marquees on hover). Omitted = nothing at all; **an empty string clears it** (the drawer stays mounted, so this is how the previous round is wiped)"
            }
          },
          {
            "name": "translate",
            "type": "Translate",
            "def": "内置字典",
            "desc": {
              "zh": "覆盖关闭 / 拖拽条的文案",
              "en": "Override close / resize copy"
            }
          }
        ]
      }
    ],
    "code": [
      {
        "id": "ui-sidesheet-example",
        "lang": "tsx",
        "src": "import { SideSheet } from 'dsh-plugin-core/ui'\n\n// 页面里常驻渲染，只切 open：关的时候宽度收回去（条件渲染会一卸载就没影）\nh(SideSheet, {\n  open,                                  // 传 false ⇒ 播完收起动画再卸载\n  title: '文件详情',\n  extra: h(Chip, null, '只读'),          // 标题右侧（与 PanelDock 同一个槽）\n  onClose: () => setOpen(false),\n  footer: h(Button, { variant: 'primary', onClick: () => setOpen(false) }, '知道了'),\n}, h(FileDetail))\n\n// 从右侧滑入、初始 720 宽、不许拖：side=\"right\" / width={720} / resizable={false}"
      }
    ]
  },
  "layout": {
    "id": "layout",
    "heading": {
      "zh": "PanelDock（停靠分栏）",
      "en": "PanelDock (dock)"
    },
    "prose": [
      {
        "zh": "右侧分栏的通用壳，是**布局成员**而非浮层：占宽挤窄主区，要由调用方放进自己的 flex 根。分工：结构写在调用点（children），显隐归状态（`open` / `close` 只传 id）。",
        "en": "A generic shell for right-side columns — a **layout member**, not an overlay: it takes width and narrows the main area, so the caller puts it in their own flex root. Split of work: structure at the call site (children), visibility in state (`open`/`close` take only an id)."
      },
      {
        "zh": "面板高度默认视口高；嵌在定高容器里时由调用方给 `--dshpc-dock-h`。不支持：同名多实例、tab 切换条、自动淘汰——标签切换请消费方在自己的面板内容里实现。（收起后的耳朵是独立 `fixed` 浮层，不是把面板变成浮层。）",
        "en": "Panel height defaults to viewport height; in a fixed-height container the caller sets `--dshpc-dock-h`. Not supported: same-name duplicates, tab bars, auto-eviction — tab switching belongs in the consumer’s own panel content. (The collapsed ear is a standalone `fixed` overlay; the panel itself never floats.)"
      },
      {
        "zh": "占宽契约：已开栏宽之和实时写进根元素 `--dshpc-page-inset-right`（拖拽逐帧更新，全关即移除），全屏遮罩据此让位；同页多个 dock 求和。滚动条与分隔线的 1px 缝隙不由 dock 让位（`--dshpc-dock-gap` 已删），由主区滚动容器自己的透明右边框提供。",
        "en": "Width contract: the sum of open widths goes to `--dshpc-page-inset-right` on the root element (every frame while dragging, removed when all close), and full-screen masks yield to it; multiple docks on one page are summed. The 1px gap between the scrollbar and the divider is no longer dock-provided (`--dshpc-dock-gap` is gone) — the main area’s own scroll container supplies it with a transparent right border."
      },
      {
        "zh": "收起 / 展开：`dock.collapse(id)` 让面板退出布局（立刻不占宽）、在右侧出一只固定耳朵；`dock.expand(id)` 把耳朵收回、按记忆宽度还原；`dock.isCollapsed(id)`。耳朵是垂直居中的小图标页签（不放文字），开合带滑入 / 收拢动效；耳朵是独立浮层，与分栏不是一体；`close` 不留耳朵。",
        "en": "Collapse / expand: `dock.collapse(id)` takes the panel out of the layout (it stops taking width) and shows a fixed ear at the right edge; `dock.expand(id)` pulls the ear back and restores the remembered width; `dock.isCollapsed(id)`. The ear is a small icon-only tab at the vertical center, with slide/collapse animations; it is a standalone overlay, not part of the dock; `close` leaves no ear."
      }
    ],
    "api": [
      {
        "id": "ui-paneldock-create",
        "rows": [
          {
            "name": "maxPanels",
            "type": "number",
            "def": "3",
            "desc": {
              "zh": "同时存在的栏数上限",
              "en": "Max simultaneous panels"
            }
          },
          {
            "name": "defaultWidth / minWidth",
            "type": "number",
            "def": "460 / 320",
            "desc": {
              "zh": "兜底宽度与下限（面板自己给了就以面板为准）",
              "en": "Fallback width and floor (panel’s own value wins if given)"
            }
          },
          {
            "name": "storageKey",
            "type": "string",
            "def": "'dshpc-dock'",
            "desc": {
              "zh": "宽度记忆前缀；传 false 关闭",
              "en": "Width-memory prefix; false disables"
            }
          }
        ]
      },
      {
        "id": "ui-paneldock-panel",
        "rows": [
          {
            "name": "id",
            "type": "string",
            "def": "—",
            "desc": {
              "zh": "组名（寻址键），同名唯一",
              "en": "Group name (address key), unique per name"
            }
          },
          {
            "name": "title / icon",
            "type": "ReactNode",
            "def": "—",
            "desc": {
              "zh": "内置头的标题与标题前图标",
              "en": "Built-in header title and icon before it"
            }
          },
          {
            "name": "extra",
            "type": "ReactNode",
            "def": "—",
            "desc": {
              "zh": "标题右侧的任意内容（不只是按钮）",
              "en": "Any content to the right of the title (not just buttons)"
            }
          },
          {
            "name": "header",
            "type": "ReactNode | null",
            "def": "—",
            "desc": {
              "zh": "整块替换头部：不传 = 内置头；null = 不要头部；其他 = 你的头",
              "en": "Whole-header replacement: omitted = built-in; null = no header; else = your header"
            }
          },
          {
            "name": "closable / closeButton / closeIcon",
            "type": "—",
            "def": "—",
            "desc": {
              "zh": "关钮开关；位置 auto/header/floating/none。`floating` 钉在面板右上（6px 偏移、20×20），无头内容要给右上留 28px",
              "en": "Close-button toggle; position auto/header/floating/none. `floating` sits at the panel’s top-right (6px offset, 20×20) — headerless content must leave 28px there"
            }
          },
          {
            "name": "width / minWidth / maxWidth",
            "type": "number",
            "def": "—",
            "desc": {
              "zh": "宽度与可拖动区间",
              "en": "Width and draggable range"
            }
          },
          {
            "name": "ariaLabel",
            "type": "string",
            "def": "—",
            "desc": {
              "zh": "无头部时的无障碍名",
              "en": "A11y name when no header"
            }
          }
        ]
      },
      {
        "id": "ui-paneldock-events",
        "rows": [
          {
            "name": "onOpen",
            "type": "({ id, created: true })",
            "def": "—",
            "desc": {
              "zh": "首次打开",
              "en": "First open"
            }
          },
          {
            "name": "onBeforeClose",
            "type": "({ id, reason: 'button' | 'api' }) => false?",
            "def": "—",
            "desc": {
              "zh": "关闭之前，返回 false 可取消",
              "en": "Before close; returning false cancels"
            }
          },
          {
            "name": "onClose",
            "type": "({ id, reason })",
            "def": "—",
            "desc": {
              "zh": "已关闭",
              "en": "Closed"
            }
          },
          {
            "name": "onResize",
            "type": "({ id, width })",
            "def": "—",
            "desc": {
              "zh": "拖宽松手",
              "en": "Drag released"
            }
          },
          {
            "name": "onLimitReached",
            "type": "({ id })",
            "def": "—",
            "desc": {
              "zh": "到上限被拒",
              "en": "Rejected at cap"
            }
          }
        ]
      }
    ],
    "code": [
      {
        "id": "ui-paneldock-example",
        "lang": "ts",
        "src": "const dock = createPanelDock({ maxPanels: 3 })   // 一次，挂在插件级\n\n// 页面里：结构就在这儿写，不塞进任何调用参数\nh('div', { style: { display: 'flex' } },\n  h(Main, null),                                  // flex:1 1 auto; min-width:0\n  h(PanelDock, { dock },\n    h(DockPanel, { id: 'files', title: '工作区' }, h(FilePanel)),\n    h(DockPanel, { id: 'preview', header: h(PreviewBar) }, h(PreviewBody)),\n    h(DockPanel, { id: 'raw', header: null, closeButton: 'floating' }, h(RawBody)),\n  ),\n)\n// 之后任何地方：dock.open('files') / dock.close('files')"
      }
    ]
  },
  "quick-toolbar": {
    "id": "quick-toolbar",
    "heading": {
      "zh": "QuickToolbar（快捷工具栏）",
      "en": "QuickToolbar (quick toolbar)"
    },
    "prose": [
      {
        "zh": "右侧悬浮的一列独立圆钮：**纵向恒定**贴屏幕底边（默认 16px，从下往上排），**横向默认**贴屏幕右缘。传 `anchorId` / `anchor()` 时横向贴到那个控件的右缘外侧、同样留 16px；右侧再留 16px 后放不下就自动退回贴屏幕右缘。锚点控件找不到按「跟随窗口」处理，不报错。",
        "en": "A right-side floating column of standalone round buttons. Vertically it **always** hugs the viewport bottom (16px by default, stacking upward); horizontally it defaults to the viewport’s right edge. Pass `anchorId` / `anchor()` to sit outside that control’s right edge with the same 16px gap; if another 16px would overflow, it falls back to the viewport edge. A missing anchor is treated as “follow the window”, no error."
      },
      {
        "zh": "内置「回到顶部」默认开启：`when: 'scroll'`、阈值 320px，滚过才出现，点击平滑回顶（`prefers-reduced-motion` 下瞬时）。传 `backToTop: false` 关掉；传对象可调 `{ order, label, threshold }`。",
        "en": "The built-in back-to-top is on by default: `when: 'scroll'`, threshold 320px — it appears after scrolling and smoothly returns to the top (instant under `prefers-reduced-motion`). Pass `backToTop: false` to remove it, or an object to tune `{ order, label, threshold }`."
      },
      {
        "zh": "任意按钮显隐切换都带 0.2s 动画：出现时淡入并上移一小段，消失时先淡出再卸载（同一列的其它按钮不会瞬时跳位）；`prefers-reduced-motion` 下动画关闭。",
        "en": "Every visibility change is animated over 0.2s: a button fades in with a slight upward slide, and fades out before being unmounted (the rest of the column never jumps); animations are off under `prefers-reduced-motion`."
      },
      {
        "zh": "自定义项走 `items`：`icon` + `label` + `onClick`，单项的 `visible` / `when` / `order` / `threshold` / `color` / `fgColor` 都可配；点击后先调 `onClick`，再统一回调 `onAction(id, item)`。排序按 `order` 升序：回顶部默认 0 在最上，自定义项默认按数组下标 + 1 往下排。",
        "en": "Custom buttons go through `items`: `icon` + `label` + `onClick`, each with optional `visible` / `when` / `order` / `threshold` / `color` / `fgColor`. A click calls `onClick` first, then the shared `onAction(id, item)`. Sorting is ascending by `order`: back-to-top defaults to 0 (topmost), custom items default to array index + 1 below it."
      },
      {
        "zh": "边界：`position: fixed`，不占布局；滚动容器默认取工具栏最近的可纵向滚动祖先，也可显式给 `scrollContainer`。只做右侧；按钮尺寸 / 间距 / 贴边距离由 props 控制，样式自注入，不依赖调用方额外引 CSS。",
        "en": "Boundary: `position: fixed`, takes no layout space. The scroll container defaults to the nearest vertically scrollable ancestor, or pass `scrollContainer` explicitly. Right side only; size / gap / edge distance are props, and the component injects its own styles — callers need no extra CSS."
      }
    ],
    "api": [
      {
        "id": "ui-quick-toolbar",
        "rows": [
          {
            "name": "items",
            "type": "QuickToolbarItem[]",
            "def": "[]",
            "desc": {
              "zh": "自定义按钮列表，排在回顶部下面",
              "en": "Custom buttons, listed below back-to-top by default"
            }
          },
          {
            "name": "backToTop",
            "type": "boolean | QuickToolbarBackToTop",
            "def": "true",
            "desc": {
              "zh": "内置回顶部：false 关掉；对象可调 order / label / threshold",
              "en": "Built-in back-to-top: false to remove; object tunes order / label / threshold"
            }
          },
          {
            "name": "onAction",
            "type": "(id, item) => void",
            "def": "—",
            "desc": {
              "zh": "自定义项点击后的统一回调（在单项 onClick 之后）",
              "en": "Shared callback after a custom item’s own onClick"
            }
          },
          {
            "name": "offset",
            "type": "number",
            "def": "16",
            "desc": {
              "zh": "与右缘 / 屏幕底边的距离（px）",
              "en": "Distance to the right edge / viewport bottom (px)"
            }
          },
          {
            "name": "gap",
            "type": "number",
            "def": "12",
            "desc": {
              "zh": "相邻按钮的纵向间距（px）",
              "en": "Vertical gap between buttons (px)"
            }
          },
          {
            "name": "size",
            "type": "number",
            "def": "44",
            "desc": {
              "zh": "按钮直径（px）",
              "en": "Button diameter (px)"
            }
          },
          {
            "name": "anchorId",
            "type": "string",
            "def": "—",
            "desc": {
              "zh": "跟随这个 id 的控件；不传 = 跟随窗口",
              "en": "Follow the control with this id; omit to follow the window"
            }
          },
          {
            "name": "anchor",
            "type": "() => HTMLElement | null",
            "def": "—",
            "desc": {
              "zh": "动态锚点（优先于 anchorId）；返回 null 按跟随窗口",
              "en": "Dynamic anchor (wins over anchorId); null means follow the window"
            }
          },
          {
            "name": "scrollContainer",
            "type": "HTMLElement | () => HTMLElement | null",
            "def": "最近可滚动祖先",
            "desc": {
              "zh": "显式指定滚动容器",
              "en": "Explicit scroll container"
            }
          },
          {
            "name": "ariaLabel",
            "type": "string",
            "def": "内置字典「快捷工具栏」",
            "desc": {
              "zh": "工具栏无障碍名",
              "en": "Toolbar accessible name"
            }
          },
          {
            "name": "className",
            "type": "string",
            "def": "—",
            "desc": {
              "zh": "追加 class（只补布局）",
              "en": "Extra class (layout only)"
            }
          }
        ]
      },
      {
        "id": "ui-quick-toolbar-item",
        "rows": [
          {
            "name": "id",
            "type": "string",
            "def": "—",
            "required": "必填",
            "desc": {
              "zh": "唯一标识，onAction 原样回传",
              "en": "Unique id, echoed back by onAction"
            }
          },
          {
            "name": "icon",
            "type": "ReactNode",
            "def": "—",
            "required": "必填",
            "desc": {
              "zh": "按钮图标",
              "en": "Button icon"
            }
          },
          {
            "name": "label",
            "type": "string",
            "def": "—",
            "required": "必填",
            "desc": {
              "zh": "无障碍名",
              "en": "Accessible name"
            }
          },
          {
            "name": "onClick",
            "type": "() => void",
            "def": "—",
            "desc": {
              "zh": "单项点击回调",
              "en": "Per-item click handler"
            }
          },
          {
            "name": "visible",
            "type": "boolean",
            "def": "true",
            "desc": {
              "zh": "false = 永久隐藏",
              "en": "false hides it permanently"
            }
          },
          {
            "name": "when",
            "type": "'always' | 'scroll'",
            "def": "'always'",
            "desc": {
              "zh": "scroll = 滚过阈值才出现",
              "en": "scroll shows it only past the threshold"
            }
          },
          {
            "name": "order",
            "type": "number",
            "def": "数组下标 + 1",
            "desc": {
              "zh": "越小越靠上",
              "en": "Smaller sorts higher"
            }
          },
          {
            "name": "threshold",
            "type": "number",
            "def": "320",
            "desc": {
              "zh": "when: scroll 的触发距离（px）",
              "en": "Trigger distance (px) for when: scroll"
            }
          },
          {
            "name": "color",
            "type": "string",
            "def": "主题 solid",
            "desc": {
              "zh": "覆盖按钮底色",
              "en": "Override button background"
            }
          },
          {
            "name": "fgColor",
            "type": "string",
            "def": "主题 on-solid",
            "desc": {
              "zh": "覆盖图标 / 文字色",
              "en": "Override icon / text colour"
            }
          }
        ]
      }
    ],
    "code": [
      {
        "id": "ui-quicktoolbar-example",
        "lang": "tsx",
        "src": "import { QuickToolbar } from 'dsh-plugin-core/ui'\n\n// 默认：贴屏幕右下角（纵向恒贴屏幕底边、横向贴右缘，各留 16px）\nh(QuickToolbar, {\n  onAction: (id) => console.log('点了', id),\n  items: [\n    { id: 'search', icon: <SearchIcon />, label: '搜索' },\n    { id: 'settings', icon: <SettingsIcon />, label: '设置' },\n  ],\n  // backToTop 默认开：滚过 320px 才出现；不想要就传 false\n})\n\n// 跟随某个控件：横向贴它的右缘外侧；右侧放不下自动退回屏幕右缘\nh(QuickToolbar, {\n  anchorId: 'search-panel',\n  items: [...],\n  backToTop: { order: 2 },        // 回顶部排到第 3 位；默认 0 在最上\n})\n\n// 自定义项：显隐 / 排序 / 配色\nh(QuickToolbar, {\n  items: [\n    { id: 'search', icon: <SearchIcon />, label: '搜索', when: 'scroll', threshold: 480 },\n    { id: 'wide', icon: <WideIcon />, label: '宽屏', visible: wide },\n    { id: 'brand', icon: <BrandIcon />, label: '品牌', color: '#7c3aed', fgColor: '#fff' },\n  ],\n  scrollContainer: myScrollElement,\n})"
      }
    ]
  },
  "task-notifications": {
    "id": "task-notifications",
    "heading": {
      "zh": "后端执行 + 通知 + 核心控件",
      "en": "Backend execution + notification + core controls"
    },
    "prose": [
      {
        "zh": "这里叫**后台任务中心**：执行在后端（开放执行器），状态真源在服务端，前端只登记、投影、转发按钮。没有前端 pull 心跳、没有状态源、没有双时钟租约、没有 tombstone 判死——终态由执行器结果或服务端投影直接驱动一次。消费方只写两处接线：`mountTaskUI` 注册 handlers / 订阅终态、`startTask` 发起；`mountTaskUI` 的接线要随面板生命周期走（切走调返回的注销函数、切回重挂时重新注册），跨面板点按钮靠这次重注册补发。展示用核心原生的 `TaskBar`（icon/pill 形态、sm/md/lg 尺寸、宽度与跑马灯），不用自己画列表。",
        "en": "This is the **background task hub**: work runs on the backend through open executors, the server owns task state, and the front end only registers, projects and forwards button presses. There is no client pull heartbeat, no status source, no dual-clock lease and no tombstone gate — a terminal state is driven once by the executor result or a server projection. Consumers write two wiring points: `mountTaskUI` registers handlers / terminal callback, `startTask` starts work; keep `mountTaskUI` wiring tied to the panel lifecycle (call its disposer on unmount, re-register on remount) — cross-panel button presses are replayed on that re-registration. Display uses the original `TaskBar` (icon/pill forms, sm/md/lg sizes, width and marquee) — no hand-drawn list."
      },
      {
        "zh": "`TaskBar` 面板是**页面级瞬时浮层**，层级低于抽屉 / 弹窗 / 耳朵 / 菜单：视觉上由主浮层遮罩自然盖住，永远不许浮到弹窗遮罩之上；面板从不被隐藏或恢复，弹窗关掉后它本来就在。行为侧只认标准模态语义（原生 `dialog` / `aria-modal=\"true\"` / `alertdialog`）：只要页面存在活动模态，外部点击、Esc、触发器都不改 `open`；模态关闭后这些路径恢复。外部收起由 `pointerdown` 采样模态、`click` 双时刻判定：既覆盖「点外部按钮开弹窗」时弹窗尚未挂载，也覆盖「点关闭弹窗」时 click 已卸载但 pointerdown 仍开着。不声明模态语义的自绘浮层只能得到视觉遮挡，得不到事件冻结——这是浮层自身的可访问性契约，不是 TaskBar 去猜私有类名。受控 `onOpenChange(false)` 幂等可重复发；不回写会让面板停在受控的 `true`。",
        "en": "The `TaskBar` panel is a **page-level transient floating layer** below drawers / modals / ears / menus: the primary overlay mask covers it visually; it is never hidden or restored, so it is still there when the overlay closes. Behavior uses standard modal semantics only (native `dialog`, `aria-modal=\"true\"`, `alertdialog`): while an active modal exists, outside clicks, Escape and the trigger never change `open`; those paths resume when it closes. Outside dismissal samples modal state on `pointerdown` and decides on `click` using both moments: a click that opens a modal is judged after it mounts, and a click that closes a modal is not mistaken for an outside click on the task panel. A custom overlay that does not declare modal semantics gets visual coverage but not event freezing — that is the overlay's accessibility contract, not something TaskBar should guess from private class names. Controlled `onOpenChange(false)` is idempotent and may repeat; not writing it back keeps the panel pinned to controlled `true`."
      },
      {
        "zh": "所有配置都是**纯数据跟着记录走**：标题、Toast、通知、按钮文案与显示时机在发起时声明，任何页面看到同一条任务都按同一份配置渲染，不需要发起页在场。跨页只传结构化克隆安全的值，不带函数、组件或 Promise。",
        "en": "All configuration is **plain data carried by the record**: title, toast, notification, button labels and visibility are declared at start time, so every page renders the same task from the same configuration without the originating page being present. Only structured-cloneable values cross pages — no functions, components or promises."
      },
      {
        "zh": "**所有对外显示的标题都必须是 `{ category, description }` 两段**，核心统一渲染成 `分类丨说明`（如 `任务结案丨后台任务 SSE 401 零延迟无限重连`）。分类由调用方自己定，建议中文 2–4 字、英文最多 2 个单词；核心**不校验字数、不写死分类字典**，整串过长由跑马灯在 hover 时展开。迁移时把原来的 `title: string` 改成对象，旧字符串帧会被拒收，不存在字符串兜底。",
        "en": "**Every user-visible title must be `{ category, description }`**; the core renders it as `category丨description` (for example `Task closed丨Background job SSE 401 reconnected`). The caller owns the category: 2–4 Chinese characters or at most two English words is recommended; the core does not validate length or hard-code a category dictionary, and overlong text expands on hover through the marquee. Migrate `title: string` to the object form — legacy string frames are rejected, with no string fallback."
      }
    ],
    "code": [
      {
        "id": "bt-start-example",
        "lang": "ts",
        "src": "import { startTask } from 'dsh-plugin-core/adv/tasks'\n\n// await 等的是登记成功，不是任务跑完。标题 / 通知 / 按钮全是纯数据，跟着记录走。\nawait startTask({\n  project: 'dsh-task-reminder',\n  group: 'scan',\n  title: { category: '任务结案', description: '扫描工作区' }, // 分类 + 说明两段，展示成「分类丨说明」\n  key: 'scan:workspace-1',          // 同 (project, key) 同时最多一条，重复发起就地更新\n  kind: 'reminder:scan',            // 开放执行器名，核心不枚举、不校验\n  args: { path: '/ws' },            // 纯数据，过不了进程边界，不带函数\n\n  toast: {                          // 终态弹卡；整态不写 = 该态不弹\n    success: { title: { category: '任务结案', description: '扫描完成' }, button: { id: 'view', text: '看日志' }, scope: 'all' },\n    failure: { title: { category: '任务失败', description: '扫描中断' }, scope: 'origin' },\n  },\n  notify: {                         // 终态通知，与 toast 是两件事\n    success: { message: '扫描完成', detail: { count: 12 }, scope: 'all', broadcast: 'plugin' },\n  },\n  rowButtons: [                     // 列表行按钮；文案与 when 由核心控件画\n    { id: 'view', text: '查看', when: 'running' },\n    { id: 'view', text: '看日志', when: 'done' },\n  ],\n})"
      },
      {
        "id": "bt-mount-ui-example",
        "lang": "ts",
        "src": "import { mountTaskUI } from 'dsh-plugin-core/ui/task-ui'\n\n// 接线随面板生命周期：列表与 Toast 共用这一份 handlers，终态只刷消费方自己的数据。\n// 切面板时要注销（保留返回的 disposer），切回来重挂时再注册一次——\n// 跨面板按钮点击会先暂存意图、切回发起页，等这次重注册完成后才补发。\nconst off = mountTaskUI({\n  project: 'dsh-task-reminder',     // null / 省略 = 收所有项目\n  groups: ['scan'],\n  handlers: {\n    view: (task) => openLogPanel(task.detail?.logPath),\n    retry: (task) => void startScan(task.detail?.path),\n  },\n  onSettled: (task, outcome) => refreshBoard(),  // 核心列表自己刷，这里只刷自己的数据\n})\n// 面板卸载时调用 off()，重新挂载时重新执行上面的接线。"
      },
      {
        "id": "bt-taskbar-example",
        "lang": "ts",
        "src": "import { TaskBar } from 'dsh-plugin-core/adv/tasks/ui'\n\n// TaskBar 是高级控件的展示面，单独从 adv/tasks/ui 引；adv/tasks 只出逻辑，Node 引它不带 React。\n// 展示栏沿用核心原 UI：icon / pill 两形态、sm/md/lg 尺寸、width/min/max 宽度，\n// 文字过长自动省略 + hover 跑马灯。数据来自共享任务池，无需本插件画行。\n// pill 长条\nh(TaskBar, { groups: ['scan'] })\nh(TaskBar, { size: 'lg', groups: ['scan'] })\n// 只有图标（正方形，有任务在跑时带绿点）\nh(TaskBar, { form: 'icon', groups: ['scan'] })\nh(TaskBar, { form: 'icon', size: 'lg', groups: ['scan'] })\n// 定宽 220；上限 110（放不下省略号、hover 跑马灯）\nh(TaskBar, { width: 220, groups: ['scan'] })\nh(TaskBar, { maxWidth: 110, groups: ['scan'] })\n// 点行按钮后默认保持展开，便于连点多个动作；true = 每点一次就收起\nh(TaskBar, { closeOnAction: true, groups: ['scan'] })\n// 受控：传 open 必须同时接 onOpenChange 并回写；onOpenChange(false) 幂等，可重复发\nh(TaskBar, { open, onOpenChange: setOpen, groups: ['scan'] })"
      }
    ]
  },
  "bt-executor": {
    "id": "bt-executor",
    "heading": {
      "zh": "开放执行器：kind 任意，谁执行谁注册",
      "en": "Open executors: any kind, the executor registers itself"
    },
    "prose": [
      {
        "zh": "执行器注册表是**开放基础能力，不认识「任务」语义**：`kind` 是任意字符串，核心不枚举、不校验名字、不为某一种执行方式写死分支。宿主 agent（会话）有官方 API 可直接接；shell / 插件 host 脚本由插件在自己的 host 侧注册 handler（内部怎么执行由它决定），核心只负责登记、调度、进度与终态回传。同标签页所有插件副本共用一个注册表，A 注册的执行器 B 也能调到。",
        "en": "The executor registry is an **open primitive that knows nothing about \"tasks\"**: `kind` is any string, the core neither enumerates nor validates names and hard-codes no branch for a particular execution style. Host agents (sessions) have an official API and can be wired directly; shell / plugin host scripts register their own handler on the host side (how it runs is their decision), while the core only registers, dispatches and relays progress and terminal state. All plugin copies in one tab share one registry, so an executor registered by A is callable by B."
      },
      {
        "zh": "执行体拿到 `args`（纯数据）与 `ctx`：`ctx.report(progress)` 上报「最后一段话 + 可选数值进度」。返回 `{ outcome: 'done' | 'failed', reason? }` 即终态；抛错按 failed 结算。进度写进记录的显式字段 `progress`（message / updatedAt / current / total / percent），不塞进 `detail`。`ctx.report` 是本地 executor API；服务端作业把真实进度写进 `TaskRecord.progress` 经 SSE 整条下发，且须保证同 key 的 `updatedAt` 严格递增（挂钟只作排序键，不用于跨进程对齐）。核心统一按 LWW 收敛，缺字段保留旧值。`TaskBar` 只在运行中显示这段披露文字（带扫光）；终态只留成功 / 失败标签，文字连同扫光一起退场，store 仍保留数据供 handler / selector 读取。核心当前不提供取消信号，执行体不要等 `ctx.signal`。",
        "en": "A handler receives `args` (plain data) and `ctx`: `ctx.report(progress)` reports the last message plus optional numeric progress. Returning `{ outcome: 'done' | 'failed', reason? }` settles the task; a thrown error settles as failed. Progress lands in the explicit `progress` field (message / updatedAt / current / total / percent), never inside `detail`. `ctx.report` is a local executor API; server-side jobs write real progress into `TaskRecord.progress` and send the whole record over SSE, keeping `updatedAt` strictly increasing per key (the clock is only a sort key, not a cross-process alignment). The core converges with LWW and missing fields keep the previous value. `TaskBar` shows the disclosure message only while running (with a sweep); a settled row keeps only the success / failure chip — the message and sweep leave together, while the store retains the data for handlers / selectors. There is no cancellation signal in the core today — handlers must not wait on `ctx.signal`."
      }
    ],
    "code": [
      {
        "id": "bt-executor-example",
        "lang": "ts",
        "src": "import { executors } from 'dsh-plugin-core/adv/tasks'\n\n// 谁要执行谁注册：kind 是任意字符串，宿主 agent、插件 host 脚本、shell 都是一种 handler。\nconst off = executors.register('reminder:scan', async (args, ctx) => {\n  ctx.report({ message: '枚举文件', current: 1, total: 2 })\n  await scan(args.path as string)\n  ctx.report({ message: '建立索引', current: 2, total: 2 })\n  return { outcome: 'done' }\n})\n// off() 注销；同名重复注册会抛错（先注销旧的）。\n\n// 宿主侧接服务端推送（状态真源在服务端）：\nimport { serveTaskStream } from 'dsh-plugin-core/host'\nserveTaskStream(ctx, {\n  basePath: '/api/task-center',\n  authorize: (req) => currentViewer(req),   // 必填：宿主不提供全局鉴权\n  source: {\n    snapshot: (viewer) => listTasks(viewer),          // 全量基线，只恢复列表、不弹卡\n    subscribe: (emit, viewer) => watchTasks(emit, viewer), // 状态增量，只更新列表、不弹卡\n    subscribeNotices: (emit, viewer) => watchNotices(emit, viewer), // 一次性通知，才弹卡；订阅时回放 outbox 补断线期间的\n  },\n})"
      }
    ]
  },
  "bt-notify-channels": {
    "id": "bt-notify-channels",
    "heading": {
      "zh": "通知三通道：Toast、notify、列表按钮",
      "en": "Three notification channels: toast, notify, list buttons"
    },
    "prose": [
      {
        "zh": "选择口径：要给用户看就配 `toast`，要跨组件广播事情就发 `notify`，要在注册 UI 里干活就用 `onSettled`。三者不在同一层：前两者是声明在任务记录上的纯数据、由核心按终态分发；`onSettled` 是 `mountTaskUI` 的 UI 接线。因此下面的「三通道」只指 toast / notify / 列表按钮，**不含 `onSettled`**。三者都能表达成败，但交付形式不同：toast 是核心消化后的弹卡，notify 是纯数据消息（成败只落在 `level`），onSettled 是原始 `outcome` 加整条记录。",
        "en": "Rule of thumb: configure `toast` to show something to the user, send `notify` to broadcast an event across components, and use `onSettled` to do work inside a registered UI. They are not three flavours of the same channel: the first two are plain data on the task record, dispatched by the core on settlement; `onSettled` is `mountTaskUI` wiring. The \"three channels\" below therefore mean toast / notify / list buttons and **exclude `onSettled`**. All three can express success or failure, but they deliver it differently: toast is a card rendered by the core, notify is a plain message whose outcome only appears as `level`, and onSettled hands over the raw `outcome` plus the whole record."
      },
      {
        "zh": "三条通道各司其职、互不混用：**Toast** 是终态弹卡，`toast.success` / `toast.failure` 两态完全对称，每态可配 `scope`（`all` 每个页面都弹、`origin` 只发起页弹）与一个按钮（`TaskButton`：`{ id, text, icon?, color? }`）；**notify** 是终态消息，`message` + `detail` 纯数据，`scope` 同上，核心只把通知发出去、不做任何 UI（弹卡/alert 由接收方自己决定）；`broadcast` 字段保留兼容但核心不再据此决定发不发，范围由订阅方的 scope/project 决定；**列表按钮**是 `rowButtons: [{ id, text, when }]`，`when` ∈ `running` / `done` / `failed` / `always`（缺省 always），同一 id 可按状态重复声明，跟着记录走。",
        "en": "Three channels with separate jobs: **toast** is the terminal card — `toast.success` / `toast.failure` are fully symmetric, each with a `scope` (`all` every page, `origin` only the originating page) and one button (`TaskButton`: `{ id, text, icon?, color? }`). **Notify** is a terminal message — `message` plus plain `detail`, the same `scope`, the core only sends the notification and does no UI (cards/alerts are a decision by the receiver); the `broadcast` field is kept for compatibility but the core no longer uses it to decide whether to send — scope is decided by the scope/project chosen by the subscriber. **List buttons** are `rowButtons: [{ id, text, when }]`, where `when` is `running` / `done` / `failed` / `always` (default always); the same id may be declared repeatedly per state and travels with the record."
      },
      {
        "zh": "按钮 id 查的是本页 `handlers`（列表与 Toast 共用同一份）。**所有按钮在所有页都画**，不隐藏、不置灰，也不按 origin 或 getHandler 过滤。点击走 `pressTaskButton`：若发起面板未激活，核心先暂存这次动作意图、`selectPanel(panelId)` 切回发起页，等该页重新注册 handler 时补发执行，「查看」这类动作的 UI 落在发起面板上；若发起面板已激活则立即执行。发起页缓存键为 (project, buttonId, panelId, startedAt)，双击去重，上限 32 条，超过 8 秒的暂存项在下次补发检查时丢弃。前提是消费方 handlers 随面板生命周期注册/注销（切走注销、重挂重新注册）。这里的「所有页」受 scope 约束：`scope:\"all\"` 每页弹卡且每页都有按钮，`scope:\"origin\"` 只在发起页弹卡（其它页连卡都没有，自然没有按钮）。`panelId` 由核心在 `startTask` 时自动记录（本地与服务端模式都记，随提交给服务端回填），消费方不传。真正找不到可执行目标（条目失效、无 panelId、或面板已激活仍无 handler）时，Toast 按钮与列表按钮都给一次提示（走核心 i18n）；列表按钮还可传 `onActionFailure` 自己接管。终态只分发一次：本地执行与服务端投影不会重复弹卡。",
        "en": "A button id resolves against this page's `handlers` (shared by the list and toast). **Every button is drawn on every page** — never hidden, never greyed out, never filtered by origin or getHandler. On click, `pressTaskButton` checks the originating panel: when it is not active, the core stashes the action intent, calls `selectPanel(panelId)` to return there, and replays it once that page re-registers its handler, so a \"view\" action lands its UI on the originating panel; when the panel is already active, the handler runs immediately. Deferred actions are keyed by (project, buttonId, panelId, startedAt), de-duplicated on repeat clicks, capped at 32, and entries older than 8 seconds are dropped at the next drain. This requires the consumer to register/unregister handlers with the panel lifecycle (unsubscribe on unmount, re-register on remount). \"Every page\" is still bounded by scope: `scope:'all'` toasts and buttons on every page, `scope:'origin'` toasts only on the originating page (no card elsewhere, hence no button). `panelId` is recorded automatically by the core in `startTask` (both local and server modes, submitted for server backfill); consumers never pass it. When no executable target truly exists (stale entry, no panelId, or panel active but no handler), both the toast button and the list button give one notice (through the core i18n); list buttons may also pass `onActionFailure` to handle it themselves. Terminal states are delivered once: local execution and server projection never double-toast."
      }
    ],
    "api": [
      {
        "id": "bt-toast-api",
        "rows": [
          {
            "name": "toast.success / failure",
            "type": "TaskToastState | undefined",
            "def": "undefined",
            "desc": {
              "zh": "每态独立；整态不写 = 该态不弹卡",
              "en": "Per state; omitting the whole state means no card for it"
            }
          },
          {
            "name": "startTask.title",
            "type": "DisplayTitle",
            "def": "—",
            "required": "必填",
            "desc": {
              "zh": "任务行标题：{ category, description }，核心渲染成「分类丨说明」，分类建议中文 2–4 字 / 英文最多 2 词，超长跑马灯",
              "en": "Task row title: { category, description }, rendered as \"category丨description\"; 2–4 Chinese characters or at most two English words recommended, marquee when overlong"
            }
          },
          {
            "name": "toast.<态>.title",
            "type": "DisplayTitle",
            "def": "—",
            "required": "该态要弹卡时必填",
            "desc": {
              "zh": "卡片主行：{ category, description }，同样按「分类丨说明」渲染",
              "en": "Card headline: { category, description }, rendered the same way"
            }
          },
          {
            "name": "toast.<态>.button",
            "type": "TaskButton | undefined",
            "def": "undefined",
            "desc": {
              "zh": "该态一个按钮：{ id, text, icon?, color? }，id 对应 handlers；画在每页（scope:all）或发起页（scope:origin）",
              "en": "One button for that state: { id, text, icon?, color? }; id resolves to handlers; drawn on every page (scope:all) or the originating page (scope:origin)"
            }
          },
          {
            "name": "toast.<态>.scope",
            "type": "'all' | 'origin'",
            "def": "'origin'",
            "desc": {
              "zh": "所有页面 / 只有发起页",
              "en": "Every page / originating page only"
            }
          },
          {
            "name": "notify.<态>.message",
            "type": "string",
            "def": "—",
            "desc": {
              "zh": "通知正文",
              "en": "Notification text"
            }
          },
          {
            "name": "notify.<态>.detail",
            "type": "NotifyDetail | undefined",
            "def": "undefined",
            "desc": {
              "zh": "附带的纯 JSON，接收方自己取",
              "en": "Attached plain JSON, read by the receiver"
            }
          },
          {
            "name": "notify.<态>.level",
            "type": "'success' | 'error'",
            "def": "按终态派生",
            "desc": {
              "zh": "任务层把 outcome 映射成通用 level；消息本身不带 taskId / outcome，运行时总线对任务无语义",
              "en": "The task layer maps outcome to a generic level; the message carries no taskId/outcome and the runtime bus has no task semantics"
            }
          },
          {
            "name": "notify.<态>.scope",
            "type": "'all' | 'origin'",
            "def": "'origin'",
            "desc": {
              "zh": "所有标签页 / 只在发起的那个标签页（页面级 origin，切面板不影响）；两态可不同",
              "en": "Every tab / only the originating tab (page-level origin; switching panels does not affect it); per state"
            }
          },
          {
            "name": "notify.<态>.broadcast",
            "type": "'plugin' | 'global' | undefined",
            "def": "undefined",
            "desc": {
              "zh": "兼容字段：核心忽略它，notify 一律发通知；范围由订阅方的 scope / project 决定",
              "en": "Compatibility field: ignored by the core — notify always sends; scope is decided by the scope/project chosen by the subscriber"
            }
          },
          {
            "name": "rowButtons[]",
            "type": "readonly TaskRowButton[]",
            "def": "undefined",
            "desc": {
              "zh": "列表行按钮声明，文案与 when 跟着记录走",
              "en": "List-row button declarations; labels and when travel with the record"
            }
          },
          {
            "name": "rowButtons[].when",
            "type": "'running' | 'done' | 'failed' | 'always' | undefined",
            "def": "'always'",
            "desc": {
              "zh": "显示时机；同一 id 可按状态重复声明",
              "en": "Visibility; the same id may be declared repeatedly per state"
            }
          },
          {
            "name": "subscribeTaskNotifications(options)",
            "type": "(options) => () => void",
            "def": "—",
            "desc": {
              "zh": "收任务广播：scope=plugin 只收同项目（不传 project 时回落全局默认项目，没设则报错），global 收所有；收到纯数据自己处理",
              "en": "Receive task broadcasts: scope=plugin filters to same project (falls back to the global default project when project is omitted, throws if unset), global receives all; plain data, consumer decides"
            }
          },
          {
            "name": "mountTaskUI(options)",
            "type": "(options: MountTaskUIOptions) => () => void",
            "def": "—",
            "desc": {
              "zh": "注册 handlers + 订阅终态；handlers 按 project 命名空间（同名按钮不同项目互不覆盖），返回注销函数。须随面板生命周期注册/注销，重注册时核心补发该页暂存的按钮动作",
              "en": "Registers handlers and subscribes to terminal states; handlers are namespaced by project (same button id in different projects does not collide); returns an unsubscribe function. Must be registered/unregistered with the panel lifecycle; re-registration replays deferred button actions for that page"
            }
          },
          {
            "name": "TaskBar",
            "type": "React component",
            "def": "—",
            "desc": {
              "zh": "核心原生展示栏：pill/icon 形态、sm/md/lg 尺寸、固定宽 / 最小宽 / 最大宽，超长 hover 跑马灯；数据来自共享池。进度文字只在运行中显示（带扫光），终态只留成功 / 失败标签、文字退场；时间与分隔符、分隔符与文字之间等距；形状不对的可选字段（progress / rowButtons）在入口剥离，不毁整条任务",
              "en": "Core native bar: pill/icon forms, sm/md/lg sizes, fixed/min/max width with hover marquee; reads the shared pool. The disclosure message shows only while running (with a sweep); a settled row keeps only the success / failure chip and drops the message; equal spacing around the separator; malformed optional fields (progress / rowButtons) are stripped at the boundary without rejecting the whole task"
            }
          },
          {
            "name": "TaskBar.closeOnAction",
            "type": "boolean",
            "def": "false",
            "desc": {
              "zh": "点行按钮后是否收起面板；默认 false 保持展开，便于连点多个动作；传 true 才每次收起。保持展开时活动模态的遮罩自然盖住它，模态内操作不改 open；模态关闭后外部点击 / Esc / 触发器照常收",
              "en": "Whether to close the panel after a row action; defaults to false to stay open for consecutive actions, pass true to close each time. While staying open, an active modal mask covers it naturally without changing open; after the modal closes, outside click / Escape / trigger close normally"
            }
          },
          {
            "name": "TaskBar.open",
            "type": "boolean | undefined",
            "def": "undefined",
            "desc": {
              "zh": "受控展开态；传了就必须同时传 onOpenChange 并回写，运行中不要切换受控 / 非受控",
              "en": "Controlled open state; pass together with onOpenChange and write it back; never switch controlled/uncontrolled at runtime"
            }
          },
          {
            "name": "TaskBar.onOpenChange",
            "type": "(open: boolean) => void",
            "def": "undefined",
            "desc": {
              "zh": "展开态变化；自动收起发 false、触发器点开发 true；回调幂等可重复发，受控时必须回写",
              "en": "Open-state changes; automatic dismissal emits false and the trigger emits true; idempotent and may repeat; controlled callers must write back"
            }
          },
          {
            "name": "pressTaskButton(buttonId, taskId)",
            "type": "(buttonId: string, taskId: string) => boolean",
            "def": "—",
            "desc": {
              "zh": "发起面板未激活时暂存意图、切回后等 handler 重注册补发，返回 true；面板已激活则立即执行；无可执行目标返回 false",
              "en": "When the originating panel is inactive, stashes the intent, switches back and replays after the handler re-registers (true); runs immediately when the panel is active; false when no executable target exists"
            }
          }
        ]
      }
    ]
  },
  "bt-settlement-boundaries": {
    "id": "bt-settlement-boundaries",
    "heading": {
      "zh": "交付边界：toast / notify / onSettled",
      "en": "Delivery boundaries: toast / notify / onSettled"
    },
    "prose": [
      {
        "zh": "这三者都能表达成败，但处在不同的层次、由不同的消费者接管。`onSettled` 是 UI 接线，不是第四种通知通道；它不参与跨页广播，核心列表的刷新也不依赖它。选择口径：要给用户看就配 toast，要跨组件广播事情就发 notify，要在注册 UI 里干活就用 onSettled。",
        "en": "All three can express success or failure, but they live at different layers and are consumed by different parties. `onSettled` is UI wiring, not a fourth notification channel: it does not broadcast across pages, and the core list does not depend on it to refresh. Choose by intent: configure toast to show the user, send notify to broadcast an event across components, and wire onSettled to do work inside a registered UI."
      }
    ],
    "api": [
      {
        "id": "bt-delivery-boundaries",
        "rows": [
          {
            "name": "层次",
            "type": "toast / notify / onSettled",
            "def": "—",
            "desc": {
              "zh": "toast：任务记录上的显示配置，核心按终态挑一份弹卡；notify：runtime 通用通知总线的纯事件；onSettled：任务层 UI 接线回调",
              "en": "toast: display config on the task record, picked by the core on settlement; notify: plain event on the runtime bus; onSettled: task-layer UI wiring callback"
            }
          },
          {
            "name": "消费者",
            "type": "toast / notify / onSettled",
            "def": "—",
            "desc": {
              "zh": "toast：核心直接弹卡，消费方不写 UI；notify：订阅方自己决定弹卡 / 刷新 / 转发；onSettled：调用 mountTaskUI 并传入它的本页 UI",
              "en": "toast: the core renders the card, consumers write no UI; notify: subscribers decide whether to show, refresh or forward; onSettled: only the in-page UI that called mountTaskUI and supplied it"
            }
          },
          {
            "name": "页面范围",
            "type": "toast / notify / onSettled",
            "def": "—",
            "desc": {
              "zh": "toast 按 scope 决定本页 / 所有页；notify 经事件总线到本页与同源其它页；onSettled 只在本标签页进程内，不跨页",
              "en": "toast uses scope for this page or all pages; notify reaches local and same-origin subscribers through the bus; onSettled stays inside the current tab process"
            }
          },
          {
            "name": "携带数据",
            "type": "toast / notify / onSettled",
            "def": "—",
            "desc": {
              "zh": "toast：按终态选中的文案 + 可选按钮，核心消化成败；notify：message + 通用 level + detail，刻意不带 taskId / outcome；onSettled：完整 TaskRecord + outcome 原文",
              "en": "toast: selected copy plus optional button, with outcome already consumed by the core; notify: message plus generic level and detail, deliberately without taskId/outcome; onSettled: the full TaskRecord and raw outcome"
            }
          },
          {
            "name": "典型场景",
            "type": "toast / notify / onSettled",
            "def": "—",
            "desc": {
              "zh": "toast：终态需要直接可见反馈且不依赖发起页在场；notify：事件要与任务 UI 解耦，接收方按自身职责处理；onSettled：已挂载的 UI 要归档或刷新自己的数据",
              "en": "toast: terminal feedback must be directly visible without the originating page; notify: an event must stay decoupled from task UI and receivers handle it on their own terms; onSettled: a mounted UI needs to archive or refresh its own data"
            }
          }
        ]
      },
      {
        "id": "bt-settlement-api",
        "rows": [
          {
            "name": "mountTaskUI.onSettled",
            "type": "((task: TaskRecord, outcome: TaskSettlement['outcome']) => void) | undefined",
            "def": "undefined",
            "desc": {
              "zh": "本页 UI 接线；不传就不注册，核心列表刷新与它无关",
              "en": "In-page UI wiring; omitted means no listener, and the core list refresh is independent of it"
            }
          },
          {
            "name": "TaskSettlement",
            "type": "{ task: TaskRecord; outcome: 'done' | 'failed' }",
            "def": "—",
            "desc": {
              "zh": "终态回调载荷：整条归一化记录加原始 outcome",
              "en": "Settlement payload: the full normalized record plus the raw outcome"
            }
          }
        ]
      }
    ]
  },
  "bt-sse": {
    "id": "bt-sse",
    "heading": {
      "zh": "服务端投影：SSE 是唯一状态通道",
      "en": "Server projection: SSE is the only state channel"
    },
    "prose": [
      {
        "zh": "服务端是状态真源：任务执行、进度推进、终态判定都在服务端。`serveTaskStream` 注册一条 SSE 路由，三条流物理隔离：`event: task-snapshot`（全量基线）与 `event: task`（进度/终态状态）只投影列表、**永不弹卡**；`event: task-notice`（带唯一 id 的一次性完成通知）才触发 toast/notify。`authorize` 强制必填，归属过滤在服务端按 viewer 做。服务端按阶段分类错误：鉴权失败（`authorize` 抛错或返回空）回 401，服务侧故障（订阅/快照/推流失败）回 503——绝不把服务故障写成 401。客户端 `connectTaskCenter({ streamUrl, onGiveUp })` 订阅：退避档只约束「无数据进展的连接」（连上就 EOF、首帧前 reject、fetch 失败），档位用尽即放弃并回调 `onGiveUp`；一旦某轮读到过字节（含保活），无论 EOF 还是异常断开都算有进展、退避归零继续重连；永久错误（其余 4xx）立即停流并上报。`onGiveUp` 是 `TaskCenterHost` 字段、默认接线即可拿到（401 的 `reason.permanent=true`）。永久错误让单飞协调器进入停机（halted）：让出锁、停掉重申请，杜绝无限轮转刷鉴权失败；恢复靠页面恢复可见 / 网络恢复（`visibilitychange` / `online`）自动唤醒，或应用在 `onGiveUp` 里刷新凭证后重新调一次 `connectTaskCenter` 触发 `resume`（`headers` 是函数，新连接取到新 token），两条路都不会永久离线。连续两次 permanent 失败后进入冷却窗口，窗口内的 resume / 在线唤醒 no-op（只有读到真实 SSE 字节才清零，不是定时到点）——「有界」是 core 的真实保证，不是消费方自觉；`autoRecoverOnOnline:false` 可关闭在线唤醒，供「仅显式恢复」应用使用——开关每次 online 事件读取，监听器始终只绑一次，接线后改值即时生效。无 Web Locks 时保持离线；Node 直连路径在 permanent giveUp 后由再次接线重建连接（同一冷却语义），401 计数在 `onGiveUp` 回调之后累加，回调内同步重接的第二次失败才计入连败。通知按 id 存 sessionStorage 去重（有界 512），另按 project 记已见最大 `settledAt` 水位：超过 512 条后最早那批 id 被挤出时，更早的回放仍被水位吞掉（同毫秒靠 id 去重，不误伤）；sessionStorage 写入失败时读路径并集内存 fallback 与存储值（ids 去重、watermark 取最大），配额满也不失效。每个标签页各自独立，关页即清——`scope:\"all\"` 才能让同源每个页面各弹一次。断线期间结算的通知靠服务端 source 的 outbox 回放补发。关键不变量：状态可反复重放，通知是一次性事件——弹卡绝不挂在状态投影上（参照 ledger 的通道 A/B 模式）。",
        "en": "The server owns the truth: execution, progress and settlement all happen there. `serveTaskStream` registers one SSE route with three physically separated streams: `event: task-snapshot` (full baseline) and `event: task` (progress/terminal state) only project the list and **never announce**; `event: task-notice` (a one-shot completion event with a unique id) is the only toast/notify trigger. `authorize` is mandatory and viewer-based ownership filtering happens server-side. Errors are classified by phase: auth failure (`authorize` throws or returns empty) is 401, service-side failure (subscribe/snapshot/streaming) is 503 — a service fault is never written as 401. Clients subscribe with `connectTaskCenter({ streamUrl, onGiveUp })`: the bounded retry applies only to connections with **no data progress** (immediate EOF, reject before first frame, fetch failure) — exhausting the delays gives up and calls `onGiveUp`; once a round has read any bytes (keep-alive included), EOF or abnormal disconnect both count as progress and reset the budget to keep reconnecting; permanent faults (other 4xx) stop immediately and report. `onGiveUp` is a `TaskCenterHost` field available on the default wiring (401 has `reason.permanent=true`). A permanent fault puts the single-flight coordinator into a halted state: it releases its lock and stops re-requesting, so it never spins on repeated auth failures. It resumes either automatically on visibility / network recovery (`visibilitychange` / `online`), or when the app refreshes credentials in `onGiveUp` and calls `connectTaskCenter` once more to trigger `resume` (`headers` is a function, so the new connection picks up the new token) — neither path stays permanently offline. After two consecutive permanent failures a cooldown window applies: resume / network wake is a no-op inside it (reset only on real SSE bytes, never on a timer) — \"bounded\" is now a core guarantee rather than consumer discipline, and `autoRecoverOnOnline:false` disables network wake for strict explicit-only apps — the switch is read on every online event while the listener stays bound exactly once, so changing it after wiring takes effect immediately. Without Web Locks it stays offline; the Node direct path rebuilds on re-wiring after a permanent giveUp with the same cooldown semantics, counting permanent failures after the `onGiveUp` callback so a synchronous re-wire inside it is not swallowed by the cooldown. Notices are de-duplicated by id in sessionStorage (bounded to 512) plus a per-project `settledAt` watermark: once the id set overflows, older replays are still swallowed by the watermark (same-millisecond notices rely on id de-duplication); if sessionStorage writes fail, the read path unions the in-memory fallback with the stored value (ids de-duplicated, watermark maxed), so quota errors do not break de-duplication; refresh / reconnect replays of history never re-announce, while each tab keeps its own copy and clears on close — that is what lets `scope:\"all\"` announce once per same-origin page. Notices settled during a disconnect are replayed from the server source outbox. Core invariant: state is replayable, notices are one-shot — announcing is never wired to state projection (mirrors ledger's channel A/B pattern)."
      },
      {
        "zh": "单飞协调器的正确性契约（v0.45.x，含后续加固）：① 届用 Lamport `{tick,id}`，最大 tick 只由持锁 owner 写 localStorage（follower 不写，避免跨标签 read-modify-write 把高值覆盖回低值），无存储退模块内存且读取取存储与内存的最大值，新标签继承后再 +1；跨 realm（隐私模式 / 存储被清空，各标签内存兜底独立）出现低届 owner 时，持有更高届的 follower 在低届权威消息（signal / state-reply / frame）上广播 fencing claim，低届 owner 收到更高届 claim 立即让锁并重铸更高届——晚重拉也能自愈，这是不依赖共享存储的唯一收敛路径。② `signal` 只提示重拉基线、不安装届，`state-reply` 是唯一安装入口，旧届 reply 丢弃。③ 通知回放带接收方水位 `noticeSince`（已收通知的最大服务端 `settledAt`），owner 回放 `settledAt >= since` 的项：新标签从加入时刻起算不被历史灌满，同毫秒多投由 id 去重兜底；该水位只裁本地 BC 回放、不是服务端 cursor，服务端须用真实时钟生成 `settledAt`，不要给远未来的值；断线期间的通知仍由服务端 outbox 回放补发。④ `visibilitychange` 隐藏时也触发，`online` / `pageshow` / `resume` 也可能在后台发生——所有唤醒事件统一过可见性闸门，隐藏期间不清 halted。⑤ 跨标签基线只发真源已确认的行：本地乐观行（POST 在飞）不外泄，否则回滚只在本标签生效、别的标签留下永不消失的幽灵 running。",
        "en": "Correctness contracts of the single-flight coordinator (v0.45.x, with later hardening): (1) epochs are Lamport `{tick,id}`; the max tick is written to localStorage only by the lock-holding owner (followers never write, avoiding a cross-tab read-modify-write that could overwrite a high value with a lower one), with a module-memory fallback whose max is taken together with the stored value; a new tab inherits that maximum before incrementing. Across realms (private mode / cleared site data, where each tab has its own memory fallback), if a lower-epoch owner appears, a follower holding a higher epoch broadcasts a fencing claim on any low-epoch authoritative message (signal / state-reply / frame); the lower-epoch owner yields its lock immediately on receiving a higher claim and re-mints a higher epoch — late baseline refetches also self-heal, the only convergence path that does not rely on shared storage. (2) `signal` only hints a baseline refetch and never installs an epoch, while `state-reply` is the sole installation entry and stale-epoch replies are dropped. (3) Notice replay carries the receiver watermark `noticeSince` (max server `settledAt` already received); the owner replays items with `settledAt >= since`, so a fresh tab is not flooded with history and same-millisecond extras are safe thanks to id de-duplication; this watermark only trims local BC replay and is not a server cursor — the server must generate real-clock `settledAt` values, never far-future ones; notices settled during a disconnect still come from the server outbox. (4) `visibilitychange` also fires when hiding, and `online` / `pageshow` / `resume` can happen in the background too — every wake event passes the same visibility gate, so a hidden page never clears halted. (5) The cross-tab baseline carries only server-confirmed rows: local optimistic rows (POST in flight) are never exported, otherwise a rollback applies only to the originating tab and other tabs keep a ghost `running` row forever."
      },
      {
        "zh": "消费方 / 服务端必须履行的契约（core 不能单方代劳）：① 依赖必须升到与本版同号（以核心 `package.json` 为准），钉旧版则所有修复都不生效；core 不做旧版本兼容分支，且 store / executor 全局收口符号已随协议升 v2，同页混版互不污染。② `TaskNotice.id` 必须跨会话 / 宿主重启全局唯一——用 UUID 或持久化到磁盘的单调计数，不要只用内存 `++seq`；core 按 id 在 sessionStorage 有界去重（最近 512 个）并按 project 记 settledAt 水位，旧 id 被挤出后更早的回放仍被吞，但重启重号仍会被吞掉、不弹卡。③ 服务端必须在所有 SSE 帧 / 通知里回显提交体里的 `origin` / `panelId`（提交响应无需回显，core 不读它）；缺字段时 core fail-open 保留本地值并打一次 console.warn 让配置错误可发现（拒收会让任务从列表消失），但 `scope:'origin'` 的弹卡归属与「查看」跳回发起面板会失效。缺省 `origin` 取 `getTabOrigin()`（sessionStorage 的标签页身份，刷新保留、换标签页各异），因此从同一窗口发起的任务在刷新后仍能弹卡；注入自定义 `originId` 的消费方须自行保证它跨刷新稳定，并让服务端原样回显，否则刷新后归属判定会失配。④ 同 key 的 `startedAt` 必须严格递增（`max(Date.now(), last+1)`）——它是运行实例身份，core 用 `<=` 吞同运行重放是刻意的；撞号时新 running 也会被当重放吞。做不到时需评审显式 `runId`（含 store 身份判定与文档同步），core 不单方扩展协议。⑤ 连续两次 permanent 401 后进入 core 冷却窗口：窗口内 resume / 在线唤醒 no-op，成功建流清零；在 `onGiveUp` 里同步刷新凭证后重接线仍立即生效。⑥ `online` 默认唤醒停机；设 `autoRecoverOnOnline:false` 可关闭此事件，供严格「仅显式恢复」应用使用——凭证就绪后显式调 `resume`。开关每次 online 事件读取、监听器始终只绑一次，先 false 后 true 后置改值即时生效（不重绑、不掐流）。",
        "en": "Contracts the consumer / server must fulfil (the core cannot do these unilaterally): (1) Depend on the matching version (see the core `package.json`); pinning an older release means none of the fixes apply — the core keeps no back-compat branch, and the store / executor global symbols moved to v2 with the protocol so mixed versions on one page stay isolated. (2) A `TaskNotice.id` must be globally unique across sessions and host restarts — use a UUID or a counter persisted to disk, never an in-memory `++seq`; the core de-duplicates by id in bounded sessionStorage (latest 512) plus a per-project `settledAt` watermark, so older replays are still swallowed after the id set overflows, but an id reused after restart is swallowed and no card is shown. (3) The server must echo `origin` / `panelId` from the submit body in every SSE frame / notice (the submit response need not echo them — the core never reads it); when missing the core fail-opens to local values and logs one console.warn so the misconfiguration is discoverable (rejecting would make the task vanish from the list), but `scope:'origin'` announcement ownership and \"view\" jumping back to the originating panel stop working. The default `origin` comes from `getTabOrigin()` (a sessionStorage tab identity: kept across reloads, distinct per tab), so a task started in one window still announces after a reload; consumers injecting a custom `originId` must keep it stable across reloads and have the server echo it verbatim, otherwise ownership mismatches after a refresh. (4) `startedAt` must strictly increase for the same key (`max(Date.now(), last+1)`) — it is the run identity and the core deliberately swallows same-run replays with `<=`; a collision also swallows the new running frame. If that cannot be guaranteed, an explicit `runId` (including store identity checks and docs) needs a separate review — the core does not extend the protocol unilaterally. (5) After two consecutive permanent 401s the core enters a cooldown: resume / network wake is a no-op in that window and resets on a successful connection; refreshing credentials synchronously in `onGiveUp` and re-wiring still resumes immediately. (6) `online` wakes a halt by default; `autoRecoverOnOnline:false` disables it for strict explicit-only apps — call `resume` once credentials are ready. The switch is read on every online event and the listener is bound only once, so switching from false to true after wiring takes effect immediately without rebinding or dropping the in-flight stream."
      },
      {
        "zh": "`connectTaskLayout(ctx)` 是从宿主 client ctx 接 layout 的便捷入口：通过 `ctx.inject(['layout'])` 拿 layout 服务，发起时从 `panelInfo.getSnapshot().activePanelId` 自动记面板（宿主 0.2.2-rc.3 核实，不在 ILayout 顶层），点按钮时用 `selectPanel(panelId)` 切回。不传 `streamUrl` 时是纯本地内存模式，适合单测与预览站。",
        "en": "`connectTaskLayout(ctx)` is the convenience wiring from a host client ctx: it obtains the layout service through `ctx.inject(['layout'])`, records `panelInfo.getSnapshot().activePanelId` automatically at start (verified against host 0.2.2-rc.3 — it is not a top-level ILayout field), and calls `selectPanel(panelId)` on button presses. Without `streamUrl` it runs as a local in-memory mode for tests and the preview site."
      }
    ],
    "api": [
      {
        "id": "bt-sse-api",
        "rows": [
          {
            "name": "serveTaskStream(ctx, options)",
            "type": "(ctx, options: TaskStreamOptions) => () => void",
            "def": "—",
            "desc": {
              "zh": "宿主侧 SSE 端点；authorize 必填，source 给基线 + 订阅",
              "en": "Host-side SSE endpoint; authorize is mandatory, source supplies baseline + subscribe"
            }
          },
          {
            "name": "connectTaskCenter(host)",
            "type": "(host: TaskCenterHost) => () => void",
            "def": "—",
            "desc": {
              "zh": "一次接线；带 streamUrl 时页面维护一条共享 SSE（以当前 streamUrl 为 key），同源多标签只建一条；同 key 重复调用累加引用、各自 disposer 归零才释放，key 变化则释放旧连接重建",
              "en": "One-shot wiring; with streamUrl the page keeps one shared SSE keyed by the current streamUrl, so same-origin tabs use a single connection; repeated calls with the same key add a reference released when each disposer reaches zero, and a key change releases the old connection"
            }
          },
          {
            "name": "connectTaskLayout(ctx)",
            "type": "(ctx: LayoutClientContext) => () => void",
            "def": "—",
            "desc": {
              "zh": "从宿主 client ctx 接 layout：自动记 panelId、点按钮切回面板；返回 disposer，须挂 cleanup",
              "en": "Wires layout from a host client ctx: records panelId and switches back on button presses; returns a disposer that must be cleaned up"
            }
          },
          {
            "name": "projectTasks(records)",
            "type": "(records: readonly TaskRecord[]) => void",
            "def": "—",
            "desc": {
              "zh": "手动投影入口：只把记录投影进列表，不弹卡、不分发终态（弹卡只走 task-notice）",
              "en": "Manual projection entry: projects records into the list only — no cards, no terminal delivery (cards come only from task-notice)"
            }
          },
          {
            "name": "taskCenterStore",
            "type": "TaskStore",
            "def": "全局单例",
            "desc": {
              "zh": "同标签页共享的任务状态；getSnapshot / subscribe / select / getByKey(project,key) / getHandler / clearAll（全清：任务、幂等键、终态声明与 handlers，清后需重新 mountTaskUI）",
              "en": "Shared task state per tab; getSnapshot / subscribe / select / getByKey(project,key) / getHandler / clearAll (clears everything: tasks, idempotency keys, settlement claims and handlers — remount after)"
            }
          }
        ]
      }
    ],
    "code": [
      {
        "id": "bt-connect-example",
        "lang": "ts",
        "src": "import { connectTaskCenter, connectTaskLayout } from 'dsh-plugin-core/adv/tasks'\n\n// client apply 里接一次：核心自动记当前 panelId，点按钮先切回发起面板再执行 handler。\n// 两个 disposer 都要挂进 cleanup —— 核心按 streamUrl 做 refcount，漏一个连接不会释放。\nconst offLayout = connectTaskLayout(ctx)\n\n// 或者自己接 host：带 streamUrl 时自动订阅 SSE 并投影（同源多标签只建一条）。\nconst offTasks = connectTaskCenter({\n  streamUrl: '/api/task-center/stream',\n  headers: () => ({ authorization: token() }),\n  activePanelId: () => currentPanel(),\n  selectPanel: (id) => switchPanel(id),\n})\nctx.effect(() => () => { offTasks(); offLayout() })"
      }
    ]
  },
  "bt-record": {
    "id": "bt-record",
    "heading": {
      "zh": "TaskRecord：一条任务记录",
      "en": "TaskRecord: what one task record holds"
    },
    "prose": [
      {
        "zh": "记录全是服务端下发或调用方给的纯数据，跨页克隆安全、无函数。身份字段：`id`、`key`（同项目幂等）、`project` / `group`（两级分组）、`startedAt`；归属字段：`panelId`（核心自动记，点按钮切回面板用）、`origin`（核心自动记的发起标签页 id，scope:origin 据此判定弹卡）；执行字段：`kind` / `args` / `detail` / `icon`；展示字段：`progress` / `toast` / `notify` / `rowButtons`；终态字段：`state` / `reason` / `settledAt`。`settledAt` 是终态（`done` / `failed`）的**必填有限数**结算时刻，由终态真源（本地执行器或服务端）给出，`running` 帧不得携带；入口 `isTaskRecord` 按状态校验，终态缺结算时刻的帧被拒收——列表靠它算终态行停留与退场，缺了会导致终态行不消失、显示假计时。服务端 SSE 是状态真源，请勿省略；客户端不会补本地时间冒充服务端时钟。服务端模式下 `startTask` 先落一条带 `key`/`project`/`group` 的乐观 running 行再 POST（缺省都由核心补齐并随 payload 发出）；**服务端必须在所有 SSE 帧与通知里回显同一个 `key` 和提交体里的 `project`**（归一按 `(project,key)`），真源才归一覆盖乐观行——失配会留下一条永不消失的幽灵 `running` 行，且快速任务的终态可能被晚到的乐观行覆回。提交失败核心自动回滚乐观行。`origin` / `panelId` 由核心随提交体发出，服务端必须在帧与通知里回显；缺失时核心 fail-open 用本地值兜底，刻意选择「不漏结果」而非拒收（拒收会让任务从列表消失）。同 key 的 `startedAt` 必须严格递增：core 用它认运行实例，单方加随机或计数会伪造一个与真源对不上的身份；若服务端无法保证递增，需另行评审引入显式 `runId` 契约。",
        "en": "A record is all plain data from the server or the caller — structured-clone safe, no functions. Identity: `id`, `key` (idempotent per project), `project` / `group` (two-level grouping), `startedAt`; ownership: `panelId` (core-recorded, used to switch back on button presses) and `origin` (core-recorded originating tab id, the basis for scope:origin announcement); execution: `kind` / `args` / `detail` / `icon`; presentation: `progress` / `toast` / `notify` / `rowButtons`; terminal: `state` / `reason` / `settledAt`. `settledAt` is a **required finite number** for terminal states (`done` / `failed`), supplied by the terminal authority (local executor or server); `running` frames must not carry it. `isTaskRecord` validates by state and rejects terminal frames missing it — the list needs it for terminal row retention/eviction; without it rows never leave and show a fake timer. The server is the state source of truth via SSE: do not omit it; the client never injects a local timestamp to impersonate the server clock. In server mode `startTask` first writes an optimistic running row carrying `key`/`project`/`group` (defaults are filled by the core and sent in the payload); **the server must echo the same `key` and the submitted `project` in every SSE frame and notice** — reconciliation is by `(project,key)` — otherwise a ghost `running` row persists and the terminal state of a fast task can be overwritten by the late optimistic write. A failed submit rolls the optimistic row back automatically. `origin` / `panelId` are emitted by the core in the submit body and must be echoed by the server in every frame and notice; when absent the core fail-opens to local values, deliberately choosing \"never lose a result\" over rejection (rejecting would make the task vanish from the list). `startedAt` must strictly increase for the same key: the core uses it to identify a run, and inventing a random or counter value client-side would fabricate an identity the server cannot match. If the server cannot guarantee monotonicity, an explicit `runId` contract needs a separate review."
      }
    ],
    "api": [
      {
        "id": "bt-record-api",
        "rows": [
          {
            "name": "record.state",
            "type": "'running' | 'done' | 'failed'",
            "def": "—",
            "desc": {
              "zh": "服务端投影下来的事实；终态到达后不再被迟到的 running 复活",
              "en": "Fact projected from the server; a late running update cannot revive a settled state"
            }
          },
          {
            "name": "record.progress",
            "type": "TaskProgress | undefined",
            "def": "undefined",
            "desc": {
              "zh": "最后一段披露文字 + updatedAt + 可选数值，显式字段，不进 detail。缺字段=保留旧值（含终态帧）；同一次运行内按 updatedAt 取新，乱序旧帧丢弃；重跑（startedAt 变）不带旧文字；坏形状在入口剥离该字段、不毁整帧；终态 store 仍保留该字段，展示层不再渲染。服务端须保证同 key 的 updatedAt 严格递增",
              "en": "Last disclosure message + updatedAt + optional numbers, an explicit field never stored in detail. Missing = keep previous (terminal frames included); within one run the newest updatedAt wins and late frames are dropped; a rerun (new startedAt) does not inherit the old message; malformed values are stripped at the boundary without rejecting the frame; the store keeps the field on settled rows but the bar does not render it. The server must keep updatedAt strictly increasing per key"
            }
          },
          {
            "name": "record.panelId",
            "type": "string | undefined",
            "def": "undefined",
            "desc": {
              "zh": "发起面板；点按钮先切回它，再由 core 自动填",
              "en": "Originating panel; buttons switch back to it first; filled automatically by the core"
            }
          },
          {
            "name": "record.origin",
            "type": "string | undefined",
            "def": "undefined",
            "desc": {
              "zh": "发起标签页 id（core 自动记）；scope:origin 只在同 id 标签页弹卡，服务端未回填时按多弹兜底",
              "en": "Originating tab id (core-recorded); scope:origin announces only on the matching tab, fails open when the server omits it"
            }
          },
          {
            "name": "startTask(input)",
            "type": "(input: StartTaskInput) => Promise<TaskRecord>",
            "def": "—",
            "desc": {
              "zh": "等登记成功，不等跑完；key 同项目幂等",
              "en": "Resolves on registration, not completion; key is idempotent per project"
            }
          }
        ]
      }
    ]
  },
  "icons": {
    "id": "icons",
    "heading": {
      "zh": "图标",
      "en": "Icons"
    },
    "prose": [
      {
        "zh": "一个 `Icon` 组件同时管两类来源，尺寸因此能统一：**字体图标**（iconfont 托管，`库名:图标名`）与**官方 primitives 图标**（无冒号，直接写官方组件名）。字体文件与样式都不入包，运行时按库 id 挂一条 `<link>`，地址就在 `ICON_FONTS` 里；平台重新发布换了链接，改那一行即可，重复调用不会插出第二条。",
        "en": "One `Icon` component covers both sources so sizing stays uniform: **font icons** (hosted on iconfont, written as `library:name`) and **official primitives icons** (no colon, just the official component name). No font file and no style sheet ships with the package; at runtime one `<link>` per library id is mounted from `ICON_FONTS`, and republishing on the platform means editing that one line — repeated calls never add a second link."
      },
      {
        "zh": "**注册的库**（key 就是 `name` 里冒号前那整段，写法 `域.库名[.变体]`）：`common.base`、`common.base.color`、`common.logo`、`common.logo.color` 是跨所有开源框架共用的基础库；`dsh-plugin-core.base` 是本框架在 DSH 平台上对外提供的库。加库 = 往 `ICON_FONTS` 加一项（`url` / `family` / `baseClass` / `prefix`），组件与展示页都不用改。",
        "en": "**Registered libraries** (the key is the whole part before the colon in `name`, shaped `domain.library[.variant]`): `common.base`, `common.base.color`, `common.logo` and `common.logo.color` are shared across every open-source framework; `dsh-plugin-core.base` is the library this framework ships on the DSH platform. Adding a library means one more entry in `ICON_FONTS` (`url` / `family` / `baseClass` / `prefix`); neither the component nor the showcase page changes."
      },
      {
        "zh": "**组名不可省**：`common.base:shanchu` 里的 `common.base` 就是 `ICON_FONTS` 的 key，库名本身允许带点；不带组名的名字只按官方组件名去找（找不到就不渲染）。图标名本身照抄平台里的名字，本层不做语义别名 —— 改名的唯一真源是 iconfont 后台。`loadIconFont(id)` 会读在线 CSS 原文拿到该库全部图标名（跨域 CSSOM 读不到，只能读原文）。",
        "en": "**The library prefix is mandatory**: in `common.base:shanchu` the `common.base` part is the key of `ICON_FONTS` (library names may contain dots), and a name without a prefix is looked up as an official component name (rendered as nothing when absent). The icon name itself is copied from the platform; this layer adds no semantic aliases — renaming happens on the iconfont side. `loadIconFont(id)` reads the online CSS text to enumerate the library's names (cross-origin CSSOM is unreadable, so the text is the only source)."
      },
      {
        "zh": "**多色库与深色**：`.color` 结尾的库是多色字体（iconfont 的 Color fonts），颜色随字形走、CSS `color` 改不动，所以 `ICON_FONTS` 里给它们标了 `color: true`。宿主切到深色时，组件会改用同名 `<图标名>-dark` 字形；库里没有这个变体就继续用原字形（说明该图标明暗通用）。判断依据是整库在线 CSS 的名字清单（CSS 无法表达「如果存在则覆盖」），清单到达前先按原字形渲染。单色库不受影响 —— 它们本来就跟 `color` 走。",
        "en": "**Color libraries and dark mode**: libraries ending in `.color` are multicolour fonts (iconfont Color fonts) whose colours live in the glyph, so CSS `color` cannot change them — `ICON_FONTS` marks them with `color: true`. When the host switches to dark, the component swaps to the same-named `<name>-dark` glyph; if that variant is absent it keeps the original glyph (meaning it works in both modes). The decision needs the library's name list from the online CSS (CSS cannot express \"override if present\"), and the original glyph is drawn until that list arrives. Monochrome libraries are unaffected — they already follow `color`."
      },
      {
        "zh": "**找不到就不渲染**，并在控制台告警一次：库名写错、平台改名、宿主升级删了某个官方图标，都是空位而不是「显示成别的图标」。也不跨库回落 —— 回落到别的库会显示一个错的字形，比空白更难查。",
        "en": "**An unknown name renders nothing** plus a single console warning: a mistyped library, a renamed glyph on the platform, or an official icon removed by a host upgrade all show as empty space rather than as some other icon. There is deliberately no cross-library fallback — falling back to another library would draw the wrong glyph, which is harder to trace than a gap."
      },
      {
        "zh": "**尺寸跟文字，不跟控件档**（2026-11-14）：不传 `size` 时，字体图标的 `<i>` 继承父级 `font-size`，官方 SVG 由控件的 `svg{width:1em;height:1em}` 接管 —— 两类都是 1:1 跟着同一行文字。`size` 只收数字与预设名（不收 `em` 字符串，官方组件的 props 是 `size?: number`），传了就是绝对 px，属显式覆盖。",
        "en": "**Size follows text, not the control size tier** (2026-11-14): with no `size`, the font `<i>` inherits its parent `font-size` and official SVGs are taken over by the control's `svg{width:1em;height:1em}` — both track the adjacent text 1:1. `size` accepts numbers and preset names only (no `em` strings, since official components take `size?: number`); passing one is an explicit absolute-px override."
      },
      {
        "zh": "**自有基础类 `dshpc-icon`**（2026-11-14）：iconfont 平台生成的在线 CSS 基础类会写死 `font-size:16px`，直接命中 `<i>`，继承值盖不住它。所以所有字体图标都带一个自有类，尺寸契约放在核心 `icon.css` 真源里（`i.dshpc-icon{font-size:inherit;line-height:1}`），只接管字号与行高；字形、`font-family`、颜色、深色 `-dark` 仍归平台基础类。成熟图标库同构：Font Awesome 的 `.fa` 与 Bootstrap Icons 的 `.bi` 基础类都不带 `font-size`，尺寸默认继承父级文字（Font Awesome Sizing Icons 文档：By default, icons inherit the font-size of their parent container）。平台类名由在线 CSS 动态解析、5 个库前缀还不统一，靠平台类名做尺寸规则必然漏库。",
        "en": "**Own base class `dshpc-icon`** (2026-11-14): the iconfont platform CSS sets `font-size:16px` on its generated base class, which matches `<i>` directly and beats any inherited value. Every font icon therefore carries our own base class, and the size contract lives in the core `icon.css` source (`i.dshpc-icon{font-size:inherit;line-height:1}`), owning only font-size and line-height; glyph, font-family, colour and dark `-dark` variants stay with the platform base class. Mature icon libraries are built the same way: neither Font Awesome `.fa` nor Bootstrap Icons `.bi` sets font-size on its base class, so icons inherit the parent text size by default (Font Awesome Sizing Icons: \"By default, icons inherit the font-size of their parent container\"). Platform class names are parsed dynamically from remote CSS and the five libraries use different prefixes, so keying size rules off them would always miss a library."
      },
      {
        "zh": "**三类用法**：① 跟文字并排的语义图标（按钮里的勾、输入框的清除叉）一律不传 `size`，由 `sm|md|lg` 决定的文字字号自动带出图标尺寸（`sm` 12px 字 → 12px 图标，`md`/`lg` 13px 字 → 13px 图标）；② 装饰性微箭头（选择器 caret、折叠、面包屑）用显式小 px，它们不与文字等大；③ 独立摆放或图标展示页用 `ICON_SIZES` 的显式档。`dense` 是唯一的放大档，走 `1.25em` 系数而不是新档位。",
        "en": "**Three cases**: (1) semantic icons next to text (a check in a button, the clear cross in an input) omit `size` and inherit the text size chosen by `sm|md|lg` (`sm` 12px text → 12px icon, `md`/`lg` 13px text → 13px icon); (2) decorative micro-arrows (picker caret, collapse, breadcrumbs) take an explicit small px value because they are deliberately smaller than text; (3) standalone icons and the showcase page use the explicit `ICON_SIZES` tiers. `dense` is the only magnification step, expressed as a `1.25em` ratio rather than a new tier."
      },
      {
        "zh": "传字符串的场合（例如 `startTask` 的 `icon` 字段，核心只存不解释）直接用同一条协议：`'common.base:jian'`、`'common.logo:github'`、`'IconWrapLinesOutlineRegular'`，渲染端原样喂给 `<Icon name={…} />` 即可，不需要自己再拆冒号。",
        "en": "Where only a string travels (for example the `icon` field of `startTask`, which the core stores but never interprets), the same convention applies: `'common.base:jian'`, `'common.logo:github'`, `'IconWrapLinesOutlineRegular'`. The renderer feeds it straight into `<Icon name={…} />`; nothing has to split on the colon itself."
      },
      {
        "zh": "**`Icon` 与 `FontIcon` 的分工**：`Icon` 两类来源都管，代价是它静态引官方 primitives；纯控件入口不许带这份重依赖（`test/entry-isolation.test.mjs`），所以库内部的控件画字体图标一律走 `FontIcon` —— 它只渲染字体字形，props 与 `Icon` 相同（库名不得省略）。插件界面按普通场景用 `Icon` 即可；只有在写「不该拖进官方包」的入口时才需要 `FontIcon`。",
        "en": "**`Icon` vs `FontIcon`**: `Icon` handles both sources, at the cost of statically importing the official primitives package. Pure-control entries must not carry that weight (`test/entry-isolation.test.mjs`), so controls inside this package draw font icons through `FontIcon` — same props as `Icon` (library prefix still mandatory), but it only renders font glyphs. Plugin UIs normally use `Icon`; `FontIcon` is for entries that must stay free of the official package."
      }
    ],
    "code": [
      {
        "id": "icons-usage",
        "lang": "tsx",
        "src": "import { Icon } from 'dsh-plugin-core/ui/icons'\n\n// 字体图标：库名不可省，写法是「域.库名:图标名」\n<Icon name=\"common.base:shanchu\" />\n<Icon name=\"common.base:shaixuan\" size={18} />\n<Icon name=\"common.logo:github\" />\n\n// 官方 primitives 图标：没有冒号，直接写组件名\n<Icon name=\"IconWrapLinesOutlineRegular\" />\n\n// 尺寸：不传 = 跟随所在文字字号；显式给预设名 / px 才是绝对尺寸（独立摆放、装饰小箭头）\n<Icon name=\"common.base:guanbi\" size=\"lg\" />\n<Icon name=\"common.base:guanbi\" size={31} />\n\n// 无障碍名（同时作原生 tooltip）；装饰性图标不传\n<Icon name=\"common.base:guanbi\" title=\"关闭\" />"
      },
      {
        "id": "icons-listing",
        "lang": "ts",
        "src": "import { ICON_FONTS, ICON_SIZES, ensureIconFont, loadIconFont } from 'dsh-plugin-core/ui/icons'\n\n// 尺寸预设\nICON_SIZES   // { sm: 14, md: 16, lg: 20, xl: 24 }\n\n// 需要时手动挂一次（Icon 首次渲染也会自动挂，重复调用无副作用）\nensureIconFont('common.base')\n\n// 列出某套库当前有哪些图标：读在线 CSS 原文，平台加图标后刷新即见\nconst { names, prefix } = await loadIconFont('common.base')"
      }
    ],
    "api": [
      {
        "id": "icons-api",
        "rows": [
          {
            "name": "Icon",
            "type": "(props: IconProps) => JSX.Element | null",
            "def": "—",
            "desc": {
              "zh": "图标元素。props：`name`（必填，`库名:图标名` 或官方组件名）、`size`（不传 = 跟随所在文字字号；预设名或 px = 显式绝对尺寸）、`title`（无障碍名 + 原生 tooltip）、`className`、`style`。找不到图标时返回 `null` 并告警一次；多色库在深色下自动改用 `-dark` 字形",
              "en": "The icon element. Props: `name` (required, `library:name` or an official component name), `size` (omit = follow the adjacent text size; preset or px = explicit absolute size), `title` (accessible name plus native tooltip), `className`, `style`. Returns `null` with a one-off warning when nothing matches; colour libraries switch to the `-dark` glyph in dark mode"
            }
          },
          {
            "name": "FontIcon",
            "type": "(props: FontIconProps) => JSX.Element | null",
            "def": "—",
            "desc": {
              "zh": "只画字体图标的版本（props 同 `Icon`，`name` 必须是 `库名:图标名`）：**不吃官方 primitives**，供本包内的纯控件入口使用。插件界面一般用 `Icon` 就够",
              "en": "Font-only variant (same props as `Icon`, but `name` must be `library:name`): it does **not** pull the official primitives package, so pure-control entries inside this package can draw font icons without it. Plugin UIs normally just use `Icon`"
            }
          },
          {
            "name": "ICON_FONTS",
            "type": "Record<string, IconFontFace>",
            "def": "—",
            "desc": {
              "zh": "库注册表（key 就是 `name` 里冒号前那段，如 `common.base`）：`url`（在线样式地址）、`family`、`baseClass`、`prefix`，多色库另有 `color: true`。加库只改这里",
              "en": "Library registry (the key is the part before the colon in `name`, e.g. `common.base`): `url` (online style address), `family`, `baseClass`, `prefix`, plus `color: true` for multicolour libraries. Adding a library means editing this"
            }
          },
          {
            "name": "ICON_SIZES",
            "type": "{ sm: 14; md: 16; lg: 20; xl: 24 }",
            "def": "—",
            "desc": {
              "zh": "尺寸预设，`Icon` 的 `size` 可直接传 key",
              "en": "Size presets; `Icon` accepts the key directly"
            }
          },
          {
            "name": "ensureIconFont",
            "type": "(id: IconFontId) => void",
            "def": "—",
            "desc": {
              "zh": "按库 id 保证只挂一条 `<link>`；地址变了直接改 `href`。`Icon` 首次渲染时自动调用，非浏览器环境静默跳过；多色库同时预取名字清单（供深色换字形用）",
              "en": "Guarantees exactly one `<link>` per library id, rewriting `href` when the address changed. Called automatically on first `Icon` render and silently skipped outside a browser; colour libraries also prefetch the name list used for the dark swap"
            }
          },
          {
            "name": "loadIconFont",
            "type": "(id?: IconFontId) => Promise<ParsedIconFont>",
            "def": "id = 'common.base'",
            "desc": {
              "zh": "拉取并解析该库在线 CSS（同会话只请求一次，与深色字形判断共用缓存），返回 `family` / `baseClass` / `prefix` / `names`；结构不认识时抛错",
              "en": "Fetches and parses the library's online CSS (once per session, sharing the cache with the dark-glyph lookup) and returns `family` / `baseClass` / `prefix` / `names`; throws when the structure is unrecognised"
            }
          },
          {
            "name": "parseFontCss",
            "type": "(css: string) => ParsedIconFont",
            "def": "—",
            "desc": {
              "zh": "纯函数解析器（`loadIconFont` 用的就是它），给需要自己解析的场景",
              "en": "The pure parser behind `loadIconFont`, exported for callers that already hold the CSS text"
            }
          }
        ]
      }
    ]
  }
}
