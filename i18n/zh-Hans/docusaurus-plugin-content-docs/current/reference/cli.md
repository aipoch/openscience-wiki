---
title: "CLI 与结构化输出"
last_update:
  date: '2026-12-17'
---

import PlatformGuide, {PlatformContent} from '@site/src/components/PlatformGuide';

# CLI 与结构化输出

使用 `open-science` 查看应用状态、运行任务、管理 Connector 与凭据，以及操作本地服务。先安装命令入口，再确认它连接的是预期本地实例。

<PlatformGuide />

**应用更新命令已移除：** v1.0.0 不再接受 `open-science update` 或其 `--json` 形式。使用桌面更新控件，或原安装器／包管理器；原更新专用退出码 5 和 6 不再属于当前 CLI 表。升级步骤见[安装与更新](../guides/installation.md#version-compatibility)。

## 从终端完成首次设置 {/* #terminal-setup */}

可安装桌面版命令入口、使用 v1.4.5 独立压缩包，或按 [npm 安装步骤](../guides/installation.md#npm-cli)操作。独立压缩包包含 Node、后端和 Web UI；下面的解压步骤适用于这些压缩包。

1. 选择与主机匹配的 macOS／Linux arm64 或 x64 包，或 Windows x64 包。
2. 完整解压到可写目录，保留启动器、`backend` 与 `node-runtime` 的相对位置；只复制启动器会导致无法启动。
3. 在该目录中，macOS/Linux 运行 `./open-science --help`，PowerShell 运行 `./open-science.cmd --help`。将该目录加入 PATH 后，重新打开终端，即可使用下方的 `open-science` 命令。
4. 启动本地后端并检查就绪状态。服务启动本身不会完成模型配置。

```bash
open-science init
open-science start --no-open
open-science runtime list --json
open-science doctor --json
```

`init` 只创建配置目录，不启动应用。`--profile` 是 `--config-root` 的别名，可为 CLI 指定独立配置。init、start 与后续命令应始终使用同一绝对配置目录；独立配置需要各自完成设置。`runtime list` 显示检测到的框架就绪状态、版本和应用管理/外部来源，不暴露可执行文件路径。

可选：需要使用独立 Codex 运行时时：

```bash
open-science runtime install codex --json
open-science codex login
open-science doctor --json
```

按提示完成登录。这组可选命令准备或修复应用管理的 Codex 运行时，并登记其订阅，不导入外部 Codex 登录文件。全新安装默认使用内置 Agent，无需安装该外部运行时。若希望内置 Agent 使用 Codex 订阅，保持内置 Agent 选中，在 **Settings → Model** 配置订阅即可。已有配置冲突时会报错，不会直接覆盖。

改用 OpenAI API key 时，使用 `provider add --type official --vendor openai --model MODEL_ID --api-key-env OPENAI_API_KEY --json`，填入受支持的模型 ID，并通过已有密钥管理方式提供环境变量。配置 OpenAlex 时使用 `connector configure literature --openalex-key-env OPENALEX_API_KEY --json`。这两条命令前均加 `open-science`。不要把密钥本身放进命令参数。凭据检查成功不代表科研查询已完成，也不保证仍有配额。

查看 `doctor` 的 **ready**、逐项 **checks** 和建议的 **next** 操作。命令成功退出时 `ready` 仍可能为 false；后端未启动时会明确报告并以 3 退出。完成提示中的前置条件，再次检查，然后在目标项目中[运行任务](#运行输入与控制参数)。

通过 Homebrew 或 Linux `.deb`／`.rpm` 安装时，先按[安装包说明](../guides/installation.md#standalone-cli)操作。Linux 发行包提供 `open-science-cli`；在本页示例中使用该命令，避免误用另一套桌面启动器。

## 入口

| 入口 | 条件 | 命令 |
| --- | --- | --- |
| 应用安装的启动器 | **Settings → General → Command line tool → Install command** | `open-science --help` |
| 源码仓库 | 已构建应用并准备仓库依赖 | `node packages/open-science/cli.mjs --help` |
| 独立 CLI 压缩包 | 匹配系统与架构，保留完整解压目录 | `./open-science --help` 或 `./open-science.cmd --help` |
| npm 客户端／SDK | Node.js 22.13+ 与兼容的运行中后端；安装前确认包要求 | 包名 `@aipoch/open-science` |

应用启动器使用随应用附带的运行时。目录不在 PATH 时，按 General 页面显示的指令配置并打开新终端。不要为了展示名称而修改命令名。

<PlatformContent platform="windows">

点击 **Install command** 后，新开一个 PowerShell 窗口，运行：

```powershell
Get-Command open-science | Select-Object Name, Source
open-science --help
open-science status --json
```

检查 **Source** 是否指向 General 显示的启动器，通常是用户目录下的 `open-science.cmd`。帮助输出成功说明启动器可以运行。如果状态返回 `{"running":false}`，表示 CLI 没有报告运行中的后端，不代表桌面窗口已经关闭。提交任务或下载文件前，按[服务端模式](server.md)检查预期实例。

</PlatformContent>

## 完成一个小型命令行任务

<p className="example-label"><strong>示例</strong> 通过命令行保存说明文件</p>

1. 按上方入口安装命令。通过桌面应用或 `start --no-open` 保持后端运行，并确认模型可用。
2. 运行 `open-science status --json`，再运行 `open-science project list --json`。确认目标实例并复制返回的项目 ID。
3. 创建 `task.md`，内容为：**保存 project-note.md，写一段简短的连接检查说明。不要读取其他文件或访问网络。**
4. 按下方“运行输入与控制参数”的命令依次操作；每次先取得返回 ID，再替换下一条命令的占位符。
5. 若任务等待权限，在对应的桌面或已认证浏览器会话中回应。`--wait` 超时时任务可能仍在继续，重新提交前先用 `run status RUN_ID --json` 检查。
6. 选择返回的 Markdown 产物 ID，下载到一个新的本地文件名并打开。若任务完成但没有指定文件，应在同一会话继续请求保存。产物已存在但下载失败时，按[产物下载恢复步骤](./api.md#任务已完成但文件下载失败)处理。

Plan first 任务可使用 `--return-on-attention`，阅读返回计划，再通过应用或下方计划命令回应。JSON 集成应区分 running、completed、failed 和 cancelled，不能将 HTTP 请求成功直接当作任务完成。

## 命令分类

| 命令 | 参数 | 作用 |
| --- | --- | --- |
| `project list` | `--json` | 列出项目 |
| `project create` | 名称、可选描述、两种 Agent Context 输入之一 | 创建项目 |
| `project update` | ID 或精确名称，以及要修改的字段 | 仅修改提供的值，清空上下文使用 `--clear-agent-context` |
| `project session-defaults show/update` | 项目、会话选项 | 读取或更新新会话默认值，带并发编辑保护 |
| `run` | 项目、提示词、可选会话与等待选项 | 开始或继续工作 |
| `run status/cancel` | Run ID | 查看或显式取消 |
| `session status` | Session ID | 读取会话状态 |
| `session config show/update` | 会话、修改时提供 `--revision` | 读取配置或更新之后的轮次 |
| `settings agent-routing show/update` | 框架和 Reviewer/Subagent 路由 | 读取或原子更新全局配置 |
| `plan show/approve/reject/revise` | 会话，决定时提供精确产物版本和修订 | 读取或回应计划 |
| `artifacts list` | Session ID | 列出产物 |
| `artifacts download` | Artifact ID、`--output` | 保存外部副本 |

脚本优先使用项目 ID。CLI 可把唯一的精确名称解析为 ID，重名会产生歧义；SDK/HTTP 直接要求 ID。Project Agent Context 上限为 16,000 字符，项目输出返回 `hasAgentContext`，不返回上下文正文。

`artifacts download` 返回 HTTP 500 时，旧版应用先更新，再使用原来返回的产物 ID 重试。[下载恢复步骤](api.md)区分任务完成和文件传输失败，不要只为取得已有输出而重跑研究任务。

## 管理 Connector 与凭据

这些命令使用正在运行的后端及已保存 Settings。编辑前确认目标实例。自定义 Connector 和凭据写入需要本地认证连接；服务器场景应在服务器本机运行 CLI，也可经 SSH 登录后运行。

| 命令 | 输入或结果 |
| --- | --- |
| open-science connector list --json | 读取 Connector 的安全设置视图 |
| open-science connector show CONNECTOR_ID --json | 查看返回 ID 对应的配置和状态 |
| open-science connector enable CONNECTOR_ID | 设置启用偏好 |
| open-science connector disable CONNECTOR_ID | 关闭启用偏好 |
| open-science connector add --json | 从 JSON 标准输入读取新建自定义 MCP 配置 |
| open-science connector update CONNECTOR_ID --json | 从 JSON 标准输入读取修改 |
| open-science connector remove CONNECTOR_ID | 删除自定义 MCP 配置 |
| open-science connector test CONNECTOR_ID --json | 单独建立连接、发现工具后关闭 |
| open-science credential list --json | 读取凭据元数据，不返回原始秘密 |
| open-science credential add --json | 从 JSON 标准输入读取新凭据 |
| open-science credential update CREDENTIAL_ID --json | 从 JSON 标准输入更新 displayName 和/或 secret |

<p className="example-label"><strong>示例</strong> 提交本地 Connector 配置</p>

可使用以下命令提交已准备的本地配置文件：

~~~bash
open-science connector add --json < connector.json
~~~

| 配置字段 | 要求 |
| --- | --- |
| name / displayName | 新建必填；更新时 name/ID 保持稳定 |
| transport | stdio、streamable_http 或 sse；更新也必须提供 |
| command / args | stdio 的本地可执行程序和可选参数 |
| url | HTTP/SSE 端点 |
| envCredentialIds / headerCredentialIds | 将环境变量/请求头名称绑定到已保存凭据 ID |
| oauthCredentialId | 绑定已有共享 OAuth 凭据 |
| 省略凭据绑定 | 更新时保留已保存值；空的环境变量/请求头绑定对象清空对应映射 |

只有自定义 MCP 可以新增、修改、删除。**Enabled** 是选择偏好，不证明连接成功，也不等于撤销所有 Specialist 的访问。

**test** 不会启用 Connector 或执行业务工具，返回 success、可选 toolCount 和 message。发现阶段上限十秒，失败返回非零退出码；不支持对内置 Connector 做此实时诊断。测试可能刷新已有 OAuth 令牌，但不会完成首次浏览器登录。

秘密通过 JSON 标准输入写入，不要放进命令参数或 Shell 历史。token 输入包含 displayName、kind: token、secret，也支持 api_key。把返回的 createdCredential.id 绑定到 Connector。旧后端没有这些端点时返回错误，不会退回直接编辑 Settings 文件。

## 运行输入与控制参数

```bash
open-science project list --json
open-science run --project PROJECT_ID --prompt-file ./task.md --wait --json
open-science artifacts list SESSION_ID --json
open-science artifacts download ARTIFACT_ID --output ./result.csv --json
```

将大写占位符替换成实际返回的 ID。示例没有假定本机存在某个虚构 Skill 或提供方。

| 参数 | 约束 |
| --- | --- |
| `--prompt` / `--prompt-file` | 内联文字或 UTF-8 文件；省略时可从 stdin 读取 |
| `--session` | 继续指定会话 |
| `--cwd` | 外部工作目录，CLI 解析相对路径，服务端校验规范路径 |
| `--approval-profile` | `ask`、`auto`、`full`，默认 `ask` |
| `--provider` 与 `--model` / `--provider-default-model` | 配置过的提供方及明确或默认模型 |
| `--reasoning-effort` | CLI 帮助列出 `default`、`low`、`medium`、`high`、`xhigh`、`max`，UI 模型选项可能不同 |
| `--skill` | 可重复的已安装 Skill ID，不负责安装 |
| `--plan-first` | 计划得到回应后才执行 |
| `--auto-review` / `--no-auto-review` | 设置会话自动审查 |
| `--memory` / `--no-memory` | 设置会话记忆，互斥 |
| `--specialist` | 新会话绑定 UUID 或稳定 profile 名，展示名称不是路由 ID |
| `--delegation allow/deny` | 控制新委派准入，deny 不取消已有子任务 |
| `--compute-host` | 可重复的已配置主机 ID；选择目标，不配置 SSH |
| `--enable-compute-host` / `--clear-compute-hosts` | 新会话访问与默认值；现有会话访问修改走配置更新 |

外部 `cwd` 仍归调用者所有。已有会话再次提供 `--cwd` 时必须对应同一规范目录，不会借此迁移会话。省略主机参数保留既有选择，清空应使用明确操作。

## 等待、需要处理和取消

| 选项/状态 | 结果 |
| --- | --- |
| 不加 `--wait` | Run 被接纳后返回，保存 `id`、`sessionId` 供查询 |
| `--wait` | 等待终态 |
| `--wait --return-on-attention` | 计划需要审批时也可返回；普通权限请求不是同一种 attention |
| `--timeout-ms` | 到时停止客户端等待，服务器任务仍继续 |
| `--cancel-on-timeout` | 超时后显式取消，命令仍报告超时 |
| `run cancel RUN_ID` | 等待取消和收尾，保留已经完成保存的产物 |

审批前先读取 `plan show`，同时提交 `--artifact-version` 和 `--revision`，避免旧决定应用到新计划。会话更新同样使用 `session config show` 返回的 revision，过期值返回 `session_revision_conflict`。正在运行的主代理、子代理或 Notebook 可使修改返回 `session_busy`。

## 结构化输出和退出码

`--json` 输出一个结果，`run --wait --jsonl` 输出逐行事件，最后输出 Run 结果；两者不能同时使用。结构化错误位于 stderr，应检查 `error.code`，不只看退出码。

本地复现的非法参数错误：

```json
{"error":{"code":"invalid_cli_usage","message":"Use only one of --json or --jsonl."},"exitCode":2}
```

| 退出码 | 含义 |
| ---: | --- |
| 0 | 命令成功，仍应检查返回的 Run/attention 状态 |
| 1 | 通用/任务失败、超时、冲突，或 status 表示无运行服务 |
| 2 | CLI 参数无效 |
| 3 | 本地 daemon 不可用 |
| 4 | 指定项目、Run、会话、产物或 Specialist 不存在 |

JSONL 可能包含 `run.progress` 和 `stream.resync-required`。重连后无法重放时，重新读取权威 Run 状态，不把事件流当作永久历史。服务命令另有参数限制，见[无界面服务](./server.md)。

[CLI 实现](https://github.com/aipoch/open-science/blob/v1.4.5/packages/open-science/cli.mjs)、[上游命令指南](https://github.com/aipoch/open-science/blob/v1.4.5/packages/open-science/CLI.md)。

技术参考：[CLI 约定](https://github.com/aipoch/open-science/blob/v1.4.5/packages/open-science/CLI.md).

## 无人值守运行 {/* #unattended-runs */}

给 `run` 添加 `--permission-prompts none`，可让任务拒绝尚需人工处理的交互，避免一直等待。它保留选定审批配置和已记住的授权；剩余权限请求会被拒绝，用户提问会被谢绝，需要人工审阅的 Plan 也会被拒绝。这不是自动批准所有操作。

```bash
open-science run --project "Sequence and PDF Research" \
  --prompt "Summarize the existing public-data result. Do not request user input." \
  --approval-profile ask --permission-prompts none --wait --jsonl
```

选项只针对本次调用，不保存为会话偏好。不能与 `--plan-first` 同用。检查最终状态和错误；任务不等待人工，不等于任务必然完成。客户端会检查主机是否支持 `permission-prompts-none`，旧主机返回 `unsupported_capability` 时应先更新配套客户端与应用。

## Windows 启动器路径 {/* #windows-launcher-paths */}

从 v1.3.5 起，Windows 桌面安装程序也会安装 `open-science` 命令启动器，静默安装同样适用。打开新的 PowerShell 窗口，先运行 `Get-Command open-science`，再运行 `open-science --help`。若找不到命令或指向旧安装，使用 **Settings → General → Command line tool → Install command**，并按界面提示处理 PATH。提交任务前还要单独检查连接的后端及模型是否就绪。

## 不启动服务，检查本地 CLI {/* #local-information */}

```bash
open-science version --json
open-science help run
open-science paths --json
open-science paths --profile /ABSOLUTE/PATH/TO/PROFILE --json
```

这些命令不要求后端运行。`version` 显示实际调用的安装版本，不是已连接服务的版本。`paths` 返回 `cliPath`、`nodePath`、`startupConfigRoot` 和 `discoveryConfigRoots`；它不代表活动服务或研究数据目录。显式指定配置目录会选择启动／发现位置，但不会创建该目录。路径可能包含本机用户名，分享前先检查输出。

## 连接外部 MCP 客户端 {/* #external-mcp */}

为同一配置建立三个本地 **stdio** 入口：**core** 用于设置和交付，**research** 用于项目、会话、运行与决策，**literature** 用于文献操作。v1.4.1 初始化只登记配置，不自动启动后端。将每个入口中的可执行文件与配置路径替换为实际路径：

```json
{
  "mcpServers": {
    "open-science-core": {
      "command": "/absolute/path/to/open-science",
      "args": [
        "mcp",
        "--group",
        "core",
        "--config-root",
        "/absolute/path/to/profile"
      ]
    },
    "open-science-research": {
      "command": "/absolute/path/to/open-science",
      "args": [
        "mcp",
        "--group",
        "research",
        "--config-root",
        "/absolute/path/to/profile"
      ]
    },
    "open-science-literature": {
      "command": "/absolute/path/to/open-science",
      "args": [
        "mcp",
        "--group",
        "literature",
        "--config-root",
        "/absolute/path/to/profile"
      ]
    }
  }
}
```

初始化后先调用 **get_service_status**。目标配置尚未运行服务，且需要启动时，再显式调用 **start_service**。新启动的服务默认由系统分配端口，已有服务保留原端口。后端停止时仍可读取本地 Agent 指南及能力目录。关闭 MCP 客户端不会停止明确启动过的服务；工作完成后再主动停止。

让客户端发现各入口的工具。开始工作流前查看 **list_capabilities**、**describe_capability**，并阅读 **get_agent_guide** 或 `openscience://agent/guide`。使用返回的资源 ID，不要猜测名称。对应的 CLI 发现命令如下：

```bash
open-science tools list --json
open-science tools list setup --check-service --profile /absolute/path/to/profile --json
open-science tools describe doctor --json
open-science tools call get_agent_guide --json
```

`tools list` 和 `tools describe` 查看能力目录；`--check-service` 只探测已有服务，不会启动它。`tools call` 从标准输入接收 JSON 对象；如果所选能力支持写入，它可能执行写操作。提交后先查看原始回执和 Run 状态再重试。客户端请求取消不会取消已经接受的 Run，需要明确调用 **cancel_run**。这些连接是本地 stdio 服务，不是远程 MCP URL。

客户端沿用该配置已有的权限，可以创建持久项目、修改配置，并发起会写文件或产生模型费用的任务。审批仍可能需要你在 Open-Science 中处理。请求超时后，先检查当前状态再重复写操作。关闭客户端或取消请求不会取消已接受的研究任务；需要停止任务时明确调用 **cancel_run**。详见[官方 MCP 工具与权限说明](https://github.com/aipoch/open-science/blob/v1.4.5/packages/open-science/CLI.md#external-agents-through-mcp)。

研究包命令见 [CLI 导入与导出](../guides/research-packages.md#local-package-transfer)。

### 在宿主应用的内置浏览器打开页面 {/* #builtin-browser */}

在 Codex Desktop 或Doubao Work等宿主中，让 Core MCP 通过 `open_in_builtin_browser` 打开本地工作区。下面依次对应首页、模型设置、Notebook 运行环境和项目会话。每次只传一个对象，最后一例替换两个 ID。

- `{}`
- `{"section":"model"}`
- `{"section":"notebook"}`
- `{"projectId":"<id>","sessionId":"<id>"}`

`host_open_required` 表示还要由宿主打开页面。将链接直接交给宿主浏览器，它可换取当前本地实例的访问权限，仅可用一次，60 秒过期。不要记录、预取或分享链接。检查标签页是否打开。宿主没有内置浏览器时，用 `open_setup` 或 `open_session` 在系统浏览器打开。

### 研究影片 {/* #session-film */}

[在终端管理研究影片](../guides/research-films.md#film-cli) · [SDK / MCP](api.md#film-api)

### CLI 安装恢复 {/* #mcp-installation-recovery */}

如果 MCP 退出并提示 `Cannot find package '@modelcontextprotocol/sdk'`，或 CLI 提示 `Missing @aipoch/open-science-<platform>`，应修复客户端及对应平台运行包。安装匹配的当前版本，并明确包含可选依赖：

```bash
npm install --global --include=optional @aipoch/open-science@1.4.5
```

遇到 `startup_unconfirmed`，先检查 `open-science status --config-root /absolute/path/to/profile --json`，再运行 `open-science start --no-open --config-root /absolute/path/to/profile`，读取具体启动错误。若端口已占用，先确认归属哪个配置目录，再决定是否停止该服务。解决实际原因后重试 **list_projects**；能列出工具不等于后端已可用。

## 让服务持续运行以完成自动化 {/* #persistent-service */}

若 CLI、浏览器或 SDK 工作需要在退出桌面应用后继续，请先对目标配置执行 `open-science start --no-open --json`。从 v1.0.6 起，这会设置一次持续运行状态；重复启动不会累加。普通 `stop` 解除该设置，但仍有 App 连接时服务会保留。判断服务是否停止前，请读取[生命周期结果](server.md#lifecycle-commands)，不要只看命令成功与否。

## 从命令行操作文献库 {/* #literature-library */}

让 CLI 使用与桌面应用相同的运行配置。`literature search` 搜索该文献库里已经存在的记录，不是在线找论文的查询。

```bash
open-science literature search "single-atom catalyst" --limit 20 --json
open-science literature show <item-id> --json
open-science literature styles
open-science literature format <item-id> --style apa --locale en-US
open-science literature lookup 10.1038/s41467-018-08136-3 --json
```

`lookup` 联系元数据来源，不会导入记录或下载 PDF。使用 `literature add <identifier>` 保存解析后的文献。导入书目文件时，先预览再提交：

```bash
open-science literature import ./references.bib --json
open-science literature import ./references.bib --commit --duplicates reuse --json
open-science literature link <item-id> --project "My project"
open-science literature status read <item-id>
```

不加 **--commit** 时，`import` 只预览。支持 BibTeX、RIS 和 NBIB；重复处理策略为 `reuse`、`separate`、`fill-missing`。`link` 把已有文献关联到项目，不会复制 PDF。如果导入已保存文献但项目关联失败，使用返回的 ID 重试关联，不要重复导入。

使用 `literature collection create`、`collection add`、`collection remove` 管理集合。`literature trash` 将文献移入回收站，`literature restore` 恢复记录。写入前检查选中的 ID。文献读写工具也通过 [MCP](#external-mcp) 提供，仍需遵循相应权限和输入参数。

## 全新安装中的默认 Agent {/* #default-agent */}

v1.3.3 的全新 CLI 安装使用内置 Open-Science Agent。初始化配置、启动服务后，可在本地 Web 工作区的 **Settings → Agent** 检查；外部 Agent SDK 是可选项。运行任务前仍要连接模型。已有配置中的运行时选择与这个全新安装默认值分开处理。见 [Agent 选择](../guides/frameworks.md#default-runtime)。

## 追踪内置 Agent 的单次 Run {/* #otel-traces */}

先配置后端的 [OTLP 接收端与采集范围](diagnostics.md#agent-tracing)，再为单次 Run 明确开启追踪：

```bash
open-science run --project <project-id> --prompt-file ./task.md --otel-traces --wait
```

通过 `--session <session-id>` 继续会话时也可使用 `--otel-traces`。即使项目开关关闭，此参数也会为本次 Run 启用追踪，但不会修改已保存的项目或会话。省略参数则使用派发时的项目设置。

主机需要声明 `run-otel-traces` 能力，使用内置 Agent，并具有有效的导出配置。外部框架或缺少接收端配置会使 Run 准备失败。派发后的上传失败通过诊断记录报告，Run 可以继续；需要分别检查接收端和运行结果。

## 查看扩展的本地操作接口 {/* #local-controls */}

先用 **list_capabilities** 查找能力，再通过 **describe_capability** 读取所装版本的准确参数。v1.4.1 覆盖会话打开与分支历史、项目文件版本及上传、Notebook 运行记录与分页输出、提供方和 SSH 主机管理。切换分支前读取当前分支修订值，后续调用使用实际返回的 ID。

研究包交接按[导入 → 检查 → 授权 Fork](../guides/research-packages.md#cli-package-transfer) 操作；变更安装前先执行[升级检查](server.md#guarded-upgrade)。SSH 密码只在凭据交接提供的本地隐藏输入框中填写，不要放进聊天、命令参数或日志。
