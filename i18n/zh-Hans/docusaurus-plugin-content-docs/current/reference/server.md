---
title: "无界面服务与浏览器访问"
last_update:
  date: '2026-12-17'
---

# 无界面服务与浏览器访问

本地服务提供无界面后端和经过认证的 localhost 浏览器界面。它与[远程设备配对](../guides/remote-access.md)、[远程计算目标](../guides/remote-compute.md)是不同的入口。连接客户端之前，先确定主机的认证和凭据存储方式。

## 目标和发现规则

v0.37.0 起，共享后端在普通 Node 进程运行，桌面应用作为原生客户端连接；CLI 启动不再依赖隐藏的 Electron 主机。

| 选择器 | 范围 |
| --- | --- |
| `--port PORT` | localhost 端口，整数 1–65535；指定端口被占用时会报错 |
| `--config-root PATH` / `--profile PATH` | CLI 的独立配置目录；整个流程使用同一绝对路径 |
| `OPEN_SCIENCE_CONFIG_ROOT` | 以环境变量明确指定配置目录；命令参数优先 |
| 自动发现 | 查找本地服务状态，确认连接的配置、端口与版本 |

桌面后端未指定端口时会选择空闲端口，CLI 启动默认使用 44100。不要根据窗口是否打开来猜端口；先执行 `status --json`。同一配置已有兼容服务时可连接它，版本不兼容时应先结束工作并按提示更新。旧的 `--app-path` 选项不能将 Electron 可执行文件当成新版后端启动。

状态文件为 `web-service.json`。认证失败不意味着可以删除状态文件或终止其中的 PID；先检查实际服务与诊断信息，避免误操作其他进程。

## 初始化与检查就绪状态 {/* #readiness */}

使用 `open-science init` 准备默认配置目录，不会启动应用。需要隔离配置时，init、start 和后续命令均指定同一 `--profile` 绝对路径。Debian 安装包随应用安装 CLI。Codex 准备和登录见[终端设置](cli.md#terminal-setup)。

明确需要启动服务时执行 `start --no-open`，之后运行 `open-science doctor --json`。查看整体 `ready`、逐项检查和建议操作，不能只凭退出码判断就绪。继续使用已有的本地认证接口；启动无界面服务不会配置 Remote.It，也不会发布公网入口。

## 生命周期命令 {/* #lifecycle-commands */}

从 v1.0.5 起，App 连接或显式 CLI 启动会保持服务运行。所有命令应使用同一个绝对配置路径。

| 命令 | 结果 |
| --- | --- |
| `open-science start` | 启动或复用服务，显式保持其运行，并打开浏览器 |
| `open-science start --no-open --json` | 设置相同的持续运行状态但不打开浏览器；返回 `started` 或 `already-running`、服务信息和 `lifetime` |
| `open-science status --json` | 检查目标服务；没有服务时返回 `{"running":false}`，退出码为 1 |
| `open-science url` | 输出带认证信息的浏览器地址；不要公开分享 |
| `open-science stop --json` | 解除显式持续运行状态；仅在没有 App 连接时停止服务 |
| `open-science stop --force --json` | 请求停止整个服务，包括仍连接 App 的情况；可能中断任务 |

重复执行 `start` 不会累加持续运行次数。**start**、**status**、**stop** 支持 `--json`，**url** 不支持。JSON 启动结果不会暴露带认证信息的浏览器地址。旧服务可能返回未知生命周期状态；依赖新规则前先确保版本匹配。

### 停止结果

| JSON `result` | 含义 |
| --- | --- |
| `already-stopped` | 没有找到存活的服务记录 |
| `keep-alive-revoked` | 已解除显式持续运行状态，但仍连接的 App 使服务继续运行 |
| `stopped` | 本次请求对应的服务实例已退出并释放所有权 |
| `shutdown-requested` | 旧服务接受了请求，但尚未确认退出；命令返回非零退出码 |

读取 `result` 和 `lifetime`；仅凭成功退出码无法判断服务已停止。旧的 `daemon-stopped` 和 `web-service-stopped` 结果名称不再输出。`--force` 要求新版生命周期协议，面对旧服务会明确报错。应检查错误与当前状态，不要通过删除状态文件或终止记录中的 PID 强行处理。

## 认证与浏览器访问

SDK 发现本地服务并读取其本地 token，通过请求头发送。普通人类可读输出、JSON、JSONL 不打印 token；`url` 是显式生成带认证浏览器入口的例外。

localhost 服务不会自动让其他电脑访问。远程浏览器功能有独立访问模式、配对和可信浏览器管理；SSH Compute 则向配置过的远程主机提交任务。

通过[远程浏览器访问](../guides/remote-access.md)配置 WiFi、Internet 或 Remote.It 配对；通过[远程计算](../guides/remote-compute.md)配置 SSH、集群和云任务。修改本地文档网址不会配置这些连接。

### Linux 无界面服务的凭据存储

默认仍使用操作系统保护存储。Linux headless 后端没有可用密钥环时，可显式选择：

<p className="example-label"><strong>示例</strong> 使用文件凭据存储启动 Linux 无界面服务</p>

~~~bash
open-science start --credential-store=file --no-open
~~~

| 选择 | 行为 |
| --- | --- |
| 不传选项 / --credential-store=os | 要求操作系统保护存储 |
| --credential-store=file | 仅 Linux headless 允许未加密的 Settings 凭据文件存储 |
| 桌面端、macOS、Windows | 不支持文件模式 |
| 已有运行中的后端 | 拒绝显式选择模式，不改变已有进程 |
| 下次启动 | 需要再次指定，不是保存的偏好 |

文件模式在配置根目录使用 settings.json 和 credentials.json，通过原子写入及 POSIX 0600 权限保存。file:v1: 值只是 base64 编码，**没有加密**；能读取文件的人可以还原秘密，不应放入仓库、镜像或支持报告。

此选择作用于新建/更新的 Settings Provider 密钥、应用管理的订阅令牌、GitHub/文献密钥、共享 MCP/OAuth 秘密。Compute 密码及受保护 Compute 数据仍有独立的 OS 存储要求，外部 Agent 框架登录存储遵循各自规则。此选项不会关闭沙箱。

已有加密值不会自动迁移，仍需原操作系统密钥库读取。无法读取时，通过正常表单重新填写凭据。文件引用需要显式文件模式才能读取，旧版本不兼容。返回 OS 存储时，应以 OS 模式重启，在密钥库可用时明确替换凭据。

配置需要在更换容器后保留时，使用持久存储。关闭应用会保留配置，但替换临时容器文件系统可能移除配置。参见[凭据存储约定](https://github.com/aipoch/open-science/blob/v0.27.0/packages/open-science/CLI.md)。

## 后台服务的保持与停止 {/* #backend-ownership */}

| 操作 | 对后台服务的影响 |
| --- | --- |
| 未显式执行 CLI 启动时，退出最后一个连接的 App | 服务停止 |
| 执行 CLI `start` 后退出全部 App | 服务因显式持续运行设置而保持运行 |
| 关闭浏览器标签页或 SDK 客户端 | 不会解除显式持续运行设置 |
| 执行普通 CLI、Web 或 SDK 任务 | 不会单独让服务在全部 App 退出后继续运行 |
| 仍有 App 连接时执行 `open-science stop` | 解除显式持续运行设置；服务继续供已连接 App 使用 |
| 执行 `open-science stop --force` | 请求停止整个服务，可能中断工作 |

若浏览器或自动化任务需要在退出桌面应用后继续，请先显式启动同一配置的服务。将窗口关闭到托盘不等于退出。停止整个服务前结束活跃研究，之后用 `status --json` 检查状态。

先等本地服务恢复。点击 **Retry** 会先检查已有服务。若 Windows 恢复失败并显示 **Quit and reopen**，先保存还能访问的草稿，再点击重开。 重连后先查看原任务进度，避免重复提交。 [恢复桌面连接](../guides/troubleshooting.md#connection-recovery)。

### 桌面退出中断后重新连接 {/* #desktop-service-recovery */}

重新打开相同版本的桌面应用，连接原配置。App 连接与显式 CLI 持续运行设置共同决定服务是否保留；浏览器标签页本身不能替代这两者。

退出准备失败时，窗口会保留。保存未保存的工作，恢复后检查原任务。若启动提示旧服务阻塞，先确认配置、版本及活跃客户端，再选择明确的停止操作。取消会保留服务；停止失败可以重试或重新检查，不要删除锁文件。

## 应用更新行为 {/* #application-update-behavior */}

CLI 应用更新命令仍已移除，不要使用 `open-science update --json`。请通过[桌面更新控件或原安装渠道](../guides/installation.md#manual-update)更新。

替换独立 CLI 文件前，先结束使用该安装的每个配置中的工作。退出连接的 App，并对各配置执行 `stop --json` 解除显式持续运行设置。确认返回 `stopped` 或 `already-stopped`；`keep-alive-revoked` 表示仍有 App 保持服务运行。只有确实要停止全部客户端工作时，才使用 `stop --force`。不要覆盖正在运行的程序文件。

桌面更新可能要求停止已连接的 CLI 服务并转为桌面管理。确认配置和受影响任务后再同意；取消会让原服务继续运行。这不会更新原独立 CLI 程序文件。按占用与恢复提示操作，不要删除锁或配置。

升级后确认版本及原有数据，再检查 `status --json` 和 `doctor --json`。保留凭据存储模式。[1.x 兼容政策](../guides/installation.md#version-compatibility)不保证桌面与后台混用不同版本。另见[官方运行说明](https://github.com/aipoch/open-science/blob/v1.0.5/docs/standalone-runtime.md)、[CLI](cli.md) 和 [Task SDK](api.md)。

## 在同一台电脑的浏览器中工作 {/* #local-web-tools */}

在运行服务的电脑上登录本地网页版。以下功能使用这台电脑的权限，请勿分享本地访问链接。远程浏览器会话不具备这些权限。

Core MCP · [在宿主应用的内置浏览器打开页面](cli.md#builtin-browser)

[在本地网页版听写](../guides/composer.md#web-dictation) · **Voice input → Open Settings → Model → Local capabilities**

在 **Skills** 中扫描 Agent 目录，先阅读技能说明再导入，也可以导出选定的技能。在 **Specialists** 中创建或复制专家，导出前预览内容。可在市场中管理来源、查看下载进度。

根据 Connector 提示填写凭据，或[登录 Team](../guides/providers.md#lab-account)。重试或取消会话交接前，先查看交接历史。导出会话、Notebook、[产物](../guides/files.md#session-artifacts)或可复现性报告后，到浏览器下载位置核对文件。

## 网页工作区中的 Compute {/* #web-compute */}

独立 Web 工作区在后端提供所需 Notebook 与 Compute API 时显示 **Compute**。打开已连接的工作区，确认面板可用，再按[计算目标配置](../guides/remote-compute.md#compute-backends)操作。任务使用后端配置的账户和基础设施运行；浏览器显示面板不代表已经具备凭据或完成执行。请从获授权的本地入口管理目标凭据。

## 研究包与外部工具客户端 {/* #local-research-tools */}

已认证的本地网页版可以[上传与下载研究包](../guides/research-packages.md#local-package-transfer)，远程网页版不获得该能力。同一电脑上的外部客户端可以配置 [stdio MCP 适配器](cli.md#external-mcp)。v1.4.1 初始化只登记目标配置：先查 **get_service_status**，需要时显式调用 **start_service**。它遵守该配置的权限，不会建立远程 MCP URL；客户端断开后，明确启动的服务仍保持运行。

## 重启或升级 CLI 服务前先检查 {/* #guarded-upgrade */}

先确认安装来源和配置。以下是只读检查，不会安装更新：

```bash
open-science status --profile /absolute/path/to/profile --json
open-science tools call check_service_upgrade --profile /absolute/path/to/profile --json
```

比较当前 CLI、后端及已观察到的 **core / research / literature** MCP 版本。只有需要查询 npm 更新时才给 `status` 加 **--check-updates**。先处理预检返回的阻塞条件，再变更服务。

通过 npm 升级时，完成活动任务，确认影响范围，再对同一安装下受影响的每个配置使用 **stop --require-idle**。只有预检返回 **ready_for_npm** 后才继续，沿用原来的 npm 安装范围和路径，完成后在宿主客户端重新加载三个 MCP 入口。压缩包、Homebrew 和 Linux 包应使用各自的安装方式更新。

明确授权重启后，可用新安装的 CLI 执行 **restart --no-open --profile …**，保留记录的端口策略与凭据存储模式。启动参数缺失、存在活动任务或工作状态无法确认，都可能在停止服务前拒绝重启。先读原因，不要自动加上强制选项。MCP 的 **restart_service** 需要 **get_service_status** 返回的已核实实例，不应猜测。

完成后重新检查状态与就绪信息，打开正确工作区，核查已保存工作。本机命令完成不证明其他设备可以访问服务。
