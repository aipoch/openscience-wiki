---
title: "提供商与本地模型配置"
last_update:
  date: '2026-12-17'
---

import Screenshot from '@site/src/components/Screenshot';

import ToolOperationGroup from '@site/src/components/ToolOperationGroup';

# 提供商与本地模型配置

## 选择访问方式

![Open-Science v1.3.5 的云端与本地模型服务选择](/img/open-science/v1.3.5/provider-picker.webp)

在 **Settings → Model → Add provider** 中，可选择订阅、官方 API、云端网关、本地预设或 **Custom Gateway**。可选项取决于当前 Agent；有对应预设时优先选择它，并在保存前检查协议兼容性。

| 选择 | 需要准备 | 继续前检查 |
| --- | --- | --- |
| Codex subscription | 兼容的 Codex 登录 | 检查 `Codex authentication`；导入现有登录会将认证复制到 Open-Science |
| 官方 API | 提供方及所选模型的使用权限 | 确认提供方、适用区域和所需 API key；Kilo 也支持匿名接入 |
| Custom Gateway | 兼容端点、准确的模型标识，以及服务要求的 API key | 向网关维护者确认 API 格式及模型能力 |

选择 **Import existing Codex sign-in**，将本机可用的登录复制到 Open-Science。导入可包含兼容的非秘密本地回环路由，其他全局配置、Skills 和会话保持独立。在 **Advanced settings → Transport** 保留 **Auto (recommended)**，除非连接需要其他传输方式。

## 选择提供商区域或免费目录模型 {/* #provider-regions */}

使用 **SenseNova** 时，先在提供商表单中选择 **China** 或 **Global**，再选择模型。填写该区域对应的 API key，核对模型列表，点击 **Save**，等待连接验证成功后提交修改。切换区域可能同时改变地址和可选模型，另一区域的密钥或模型名未必可用。

使用 **OpenRouter**、**OpenCode Zen** 等网关时，只选择当前框架目录中实际提供的免费模型条目，并按服务要求配置账号和凭据。免费条目仍可能有用量限制，也不代表支持全部工具或图片输入。不要给任意模型 ID 自行添加 `:free`。先发送一个小请求，核对返回模型和结果，再用于研究任务。

## 接入已有 Codex 订阅 {/* #接入已有-codex-订阅已实操路径 */}

1. 打开 **Settings → Model → Add provider**。
2. 将 **Provider type** 设为 **Codex subscription**。
3. 在 **Codex authentication** 中选择 **Import existing Codex sign-in**。电脑需要已有可用登录。该操作复制认证到应用配置，不导入其他 Codex 会话和 Skills。
4. 点击 **Save**。提供方显示 **Testing…** 时等待检查结束；仅出现一行配置不代表已连通。
5. 确认提供方显示 **Connection verified** 和认证已导入的提示。已发布版本的界面名称可能尚未使用连字符。
6. 在 **Main model** 选择订阅可用模型。例如，账号提供 **gpt-5.6-sol** 时可选择该条目。有多个提供方时，同时核对模型名称和提供方。
7. 打开项目发送范围明确的请求。连接测试检查认证，实际回复检查请求链路。确认该会话中出现回复及适用的工具审批请求。

![订阅连接已验证，并选定主模型](/img/open-science/walkthrough-2026-09-08/70-codex-subscription-connected.webp)

| 提供方行操作 | 使用时机 | 检查结果 |
| --- | --- | --- |
| **Check Codex login** | 怀疑已保存登录过期 | 等待显示已验证或具体失败状态 |
| **Re-import Codex login** | 外部登录更新后，希望更新应用中的副本 | 重新导入并检查认证 |
| **Edit** | 检查认证方式或传输设置 | 点击 Save，等待验证成功后提交修改 |
| **Delete** | 移除不再使用的提供方 | 取决于是否仍被依赖；仍被使用的提供方可能无法删除 |

**Testing…** 不表示失败，**Connection verified** 也不表示所有模型与工具均已运行成功。导入失败时，先完成支持的 Codex 登录流程再重试；不要将认证 JSON 粘贴到提示词或文档中。


智能体运行时负责执行任务，模型提供方负责提供模型。安装 Codex 不会自动完成模型连接。首次设置中，本页位于 Agent runtime 之后；完成设置后可通过 **Settings → Model** 管理模型访问。

如果导入提示缺少保存在文件中的 Codex 登录，应通过受支持的 Codex 登录流程完成登录，再重试 **Re-import Codex login**。仅保存在外部凭据库中的登录不一定能作为文件导入。

## 更新或移除 API 凭据

服务端更换密钥后，在 **Settings → Model** 找到对应提供方，点击 **Edit**，将新密钥填入 **API key** 并点击 **Save**。编辑时留空会保留旧密钥，不表示清除。先等待连接验证成功，再提交修改；若显示认证失败，先核对服务地址、密钥所属账号和有效期，再重试。

确认 **Connection verified** 后，用该提供方完成一个小请求。只移除不再被使用的提供方：点击 **Delete** 并核对确认框名称。删除应用中的配置不会替你撤销服务端密钥。

## Custom Gateway：逐项填写

![自定义网关的必填项错误](/img/open-science/walkthrough-2026-09-08/08-model-required-fields.webp)

先选择 `Custom Gateway`。切换类型时，显示名称可能保留上一类型的值，因此需要手动检查名称。

| 字段或控件 | 填写方式与行为 |
| --- | --- |
| `Provider type` | 选择提供方类型，并改变后续表单 |
| `Name`／`Provider name` | 可选显示名，例如 `Research gateway`，不是模型标识 |
| `Base URL` | 必填网关根地址。优先使用 HTTPS；通过校验的自定义提供方支持远程 HTTP，但有明文传输提示，保存后会共享 Agent/Notebook 网络许可。填写运营方提供的真实地址 |
| `API format` | 选择 Chat Completions、Messages 或 Responses，旁边的路由帮助识别协议 |
| `API key` | 远程网关需要填写；无需认证的本地回环网关可留空。如果本地服务启用了认证，仍需填写真实凭据 |
| 眼睛／`Show API key` | 切换当前输入的可见性；截图和分享前保持隐藏 |
| `Model` | 必填端点接受的准确模型标识；截图中的 `demo-model` 仅为占位示例 |
| `Context window` | 可选上下文上限；留空使用提供方默认值 |
| 上下文预设 | 32K、64K、128K、200K、256K、1M；选择 128K 时填入 `128000` |
| `Advanced settings` | 展开或收起能力与词元限制字段 |
| `More information`（i） | 查看相邻字段的帮助说明 |
| `Back` | 返回 Agent runtime；表单草稿由引导流程保存，可在返回时保留 |
| `Test & continue` | 先检查必填项，再在输入有效时保存并测试；有效且成功的验证结果才允许进入下一步 |

API 格式菜单包含：

- **Chat Completions**：`/v1/chat/completions`。
- **Messages**：`/v1/messages`。
- **Responses**：`/v1/responses`。

这些路由用于区分协议，不是要求把所有路由都拼进 Base URL。网关支持一种格式不等于支持另外两种。

<ToolOperationGroup>
<summary>高级字段与条件显示</summary>

远程 HTTP 自定义网关需要先阅读提示、校验连接并保存提供方。若提示允许列表中缺少目标地址，检查并重新保存后再试。访问范围和撤销方式见[共享模型地址](network.md#model-destinations)。

### 高级字段与条件显示

| 字段或控件 | 设置方法 |
| --- | --- |
| `Image input` | 只有网关和模型都接受图片输入时才启用 |
| `Thinking mode` | 只有网关和模型接受思考或推理强度控制时才启用 |
| `Supported effort levels` | 启用思考后显示；选择实际支持的档位，不要仅凭模型名称判断 |
| `Reasoning request format` | 使用 Chat Completions 且思考已启用时出现；按网关要求选择参数格式 |
| `Maximum input tokens` | 独立的最大输入词元数；留空使用默认值。预设为 32K、64K、128K、200K、256K、1M |
| `Maximum output tokens` | 独立的最大输出词元数。预设为 4K、8K、16K、32K、64K、128K |

启用 **Thinking mode** 后可配置支持的推理强度。使用 **Chat Completions** 时，还应选择端点支持的推理请求格式。这些声明需要与提供方 API 能力一致。


</ToolOperationGroup>

### 测试网关配置 {/* #跟着操作 */}

1. 选择 Custom Gateway，展开 Advanced settings。
2. 填入提供方给出的 Base URL 和准确模型 ID，并按要求填写 API key。缺少必填项时会出现行内错误，并留在当前页。
3. 填写可识别的显示名。准备真实连接时，使用提供方给出的真实端点和模型；演示占位值不能通过连接测试。
4. 选择一个上下文预设，检查输入框中的数值。
5. 仅在实际支持时启用 Thinking mode，观察新增字段；切换 API format 可能改变字段集合。
6. 需要密钥时私下填写并保持隐藏，准备向提供方发起请求时点击 `Test & continue`。
7. 等待结果。验证期间显示 `Testing connection…` 并阻止重复提交。适用的订阅流程会显示 `Sign in & continue`、`Waiting for sign-in…` 和 `Cancel sign-in`。

## 连接本地模型端点

<p className="example-label"><strong>示例</strong> 通过 Ollama 接入本地 Qwen 模型</p>

本地模型服务独立于 Open-Science 运行。新建连接时可使用对应的[本地预设](#gateway-local-presets)；下面保留使用 Ollama 与 OpenCode 的 **Custom Gateway** 配置案例。安装 Python Notebook 解释器不会安装模型服务。

### 启动服务并下载模型

安装 [Ollama](https://ollama.com/download)，在终端启动仅限本机访问的测试服务：

```sh
OLLAMA_HOST=127.0.0.1:11435 OLLAMA_CONTEXT_LENGTH=32768 ollama serve
```

保持该终端运行，在另一个终端下载模型：

```sh
OLLAMA_HOST=127.0.0.1:11435 ollama pull qwen3:0.6b
```

等待下载完成。服务已启动但模型尚不存在时，应用可能提示 **Test failed: the configured model was not found.** 完成下载、确认模型 ID 后，再点击 **Test connection**。

### 填写提供方设置

打开 **Settings → Model → Add provider**，填写：

| 字段 | 本地连接示例 |
| --- | --- |
| Provider type | Custom Gateway |
| Name | Local Qwen demo |
| Base URL | `http://127.0.0.1:11435` |
| API format | Chat Completions（`/v1/chat/completions`） |
| API key | 本例无需认证的回环端点可留空；有认证的网关必须填写实际凭据 |
| Model | `qwen3:0.6b` |
| Context window | `32768`，与运行中的服务一致 |
| Advanced settings → Maximum output tokens | `4096` |
| Image input / Thinking mode | 此文本示例保持关闭；只有模型和网关支持时才启用 |

![本地地址、接口格式与准确模型 ID](/img/open-science/non-workflow-completion/08-local-provider-form.webp)

表单会为网关根地址补上 `/v1`。`localhost`、`127.0.0.1`、`[::1]` 等回环服务若无需认证，可留空 API key；远程网关仍需 API key。优先使用 HTTPS；保存通过校验的远程 HTTP 会[共享网络许可](network.md#model-destinations)。选择服务器实际支持的 API 格式。

输出预算需要为输入和会话历史留下空间。Maximum output tokens 留空时，OpenCode 会自行预留输出预算；对于较小的上下文窗口，过大的预留可能造成反复压缩。表单中的上下文大小也应与模型服务实际分配一致，仅修改表单不会改变 Ollama 的运行配置。

### 选择兼容 Agent 并检查实际回复

在 **Settings → Agent** 中，若未安装 OpenCode，选择 **OpenCode → App-managed download**。安装后点击其卡片并确认 **Switch**，再回到 **Model** 选择本地模型。先新建会话发送简短的连接检查，再用于研究任务。确认请求实际结束；保存配置或连接测试成功，不代表科学推理、工具调用或图像输入已经可靠。

本例通过配置的本地端点和 OpenCode 正常完成请求，返回 **Local model connected.**，验证的是文本连接，不是生物医学分析。

![本地模型连接检查正常完成](/img/open-science/non-workflow-completion/09-local-model-reply.webp)

使用期间保持模型服务运行。Agent 在另一台主机运行时，`localhost` 指向那台主机；浏览器可以访问某个地址，不代表 Agent 同样可以访问。

### 核对真实工具调用

<p className="example-label"><strong>示例</strong> 检查本地模型的 Notebook 工具调用</p>

连接成功后，用结果已知的小任务检查工具路径。可要求 Agent 通过 Python Notebook 实际执行以下代码，而不是直接给出算术答案：

```python
print(8664 + 18515)
print((8664 + 18515) == 27179)
```

这些数字对应 GSE60450 第一个样本的零计数与检出基因数。检查权限面板中的代码，批准后打开 **Notebook**，核对输出 **27179 / True**。

![本地模型发起的 Notebook 代码与真实输出](/img/open-science/priority-completion/21-local-model-python-result.webp)

如果本地模型提出不存在的辅助模块，先检查代码，再明确提供上方无依赖代码。确认 Notebook 实际执行并返回预期结果后，才继续较复杂任务；一次小计算不能保证完整分析可靠。

## 无法继续时

| 现象 | 检查方向 |
| --- | --- |
| 必填提示 | 补齐提示指出的字段，仅有显示名不够 |
| 安全存储不可用 | 解锁或授权系统凭据库，恢复后才能保存密钥 |
| 连接或认证失败 | 检查凭据、端点、协议，以及当前账号对该模型的权限 |
| 提供方在测试中改变 | 检查当前选择后重新测试；过时结果不能完成设置 |
| 登录被取消 | 准备好后重新开始，取消不等于连接成功 |
| 运行时已安装但模型不可用 | 继续完成模型连接；安装运行时和授权模型是两个步骤 |

### 查询 HTTP 报错

遇到 400、401、403、404、429 或 5xx 响应时，查看 [HTTP 故障排查表](troubleshooting.md#http-错误400403429-与-5xx)，同时记录返回错误的服务与详细消息。

源码：[ProviderForm.tsx](https://github.com/aipoch/open-science/blob/v0.26.0/src/renderer/src/pages/settings/ProviderForm.tsx)、[ProviderStep.tsx](https://github.com/aipoch/open-science/blob/v0.26.0/src/renderer/src/pages/onboarding/ProviderStep.tsx)。

## v0.31.0 及后续版本如何保存提供方修改 {/* #validated-provider-save */}

提供方修改先经过连接验证，通过后才提交保存。点击 **Save** 后等待结果，确认成功再关闭表单。验证失败不会替换原有可用配置。已保存的连接在请求中被拒绝时，可用状态会更新；检查凭据和端点后重新测试。**Conversation models**、**Classification models** 和 **Local capabilities** 用途不同，详见[模型设置](models.md#classification-models)。

## StepFun 与区域选择 {/* #stepfun-regions */}

在提供方目录选择 **StepFun** 或 **Step Plan**，确认所需区域及凭据，再检查模型目录。v1.4.1 默认提供正式版 **Step 5**，包含 1M 上下文、64K 输出上限、图像输入及五档推理强度；**Step-5 Preview** 保留为独立选项。实际可用性取决于账户、端点和当前 Agent。

保存并检查连接后，才在需要使用它的会话中选择该模型。已有提供方保留原先端点；应用升级不会替你切换区域或主模型。

## 更新后的服务商目录 {/* #provider-catalog-updates */}

v0.33.0 目录加入 **Xiaomi MiMo v2.6**、**xAI Grok 4.7**，并更新 **OpenCode Zen** 和 **Go**。新建 MiMo 配置默认使用 `mimo-v2.6-pro`，原有 v2.5 选项仍保留。Grok 4.7 成为 xAI 的新默认模型，旧模型 ID 仍在列表中。

选择当前 Agent 实际提供的模型，检查输入和推理选项，再发送一个小请求。目录默认值不会更改所有已有会话的模型，也不保证账号拥有使用权限。主会话可以保留 Codex，另行配置[分类服务](models.md#classification-models)。

## 新增模型目录选项 {/* #catalog-models */}

使用 OpenAI API 密钥或任一种 Codex 订阅登录方式时，可选择 **GPT-6.3 Astra**。上下文为 1,050,000 个 token，单次输出上限为 128,000 个 token。推理强度可选 **low / medium / high / xhigh / max**。OpenAI 的默认模型不变。

v0.33.1 的提供商目录新增 **GPT-6** 和 **Claude Opus 5.5**。打开对应提供商的模型列表，选择当前框架与账户支持的条目。出现在目录中不代表账户已获得权限，也不会自动切换已保存的 Main 模型。更换后先验证连接并发送一个小请求，再用于研究。

**MiniMax M3.1 Flash** 已为正式多模态模型，支持 1M-token 上下文，并在两个 MiniMax 区域提供。选择签发密钥的区域、模型并测试保存的配置；v1.0.2 修复了它通过 Codex 使用内置连接时的问题。模型目录中仍保留 **Claude Sonnet 5.5**。选择目录条目不会自动替换已保存的主模型。

v0.34.1 在 Codex 模型目录中增加 **gpt-6.1-sol**。在模型选择器中主动选择后，先发送一个小请求确认账号可用；升级不会自动替换已保存的主模型。

v0.35.0 扩展 **OpenCode Zen** 模型目录，并补充 Jev 分类支持。按所需用途检查对应选择器：可用于分类的模型不会自动成为 Main model。除非主动修改，否则保留原主模型；分类设置见[模型配置](models.md#classification-models)。

### MiniMax M4 {/* #minimax-m4 */}

新建 MiniMax 连接默认选择 **MiniMax M4**。使用前核对区域和已保存的模型。M4 支持 100 万 token 上下文、图片输入和五档推理强度。内置 Agent 使用 M4 时还可接收视频。

## 添加 Requesty {/* #requesty */}

1. 打开 **Settings → Model → Add provider**。
2. 在 **Provider type → Official API** 下选择 **Requesty**。内置条目已经提供服务地址，不需要另填 Custom Gateway URL。
3. 检查 **Name**，在 **API key** 中填写自己的 Requesty 密钥。**Get an API key** 会打开 Requesty 的密钥管理页，填写后保持密钥隐藏。
4. 查看 **Supported models**，点击 **Test connection** 或 **Save** 并等待验证。未填写密钥时，这些按钮不可用。
5. 提供商成功保存后，在目标模型选择器中选择可用模型，发送一个小请求。确认实际收到回答，再开始研究。

![官方提供商表单中的 Requesty、必填密钥及支持的模型](/img/open-science/v0351/requesty-form.webp)

Requesty 使用 `https://router.requesty.ai`；实际可用的协议和模型取决于当前 Agent。访问权限和额度由 Requesty 账号决定。添加提供商不会自动替换已保存的 Main 模型。v0.35.1 同时更新了 OpenRouter 目录，应以当前选择器为准，不要照抄旧截图中的模型 ID。

## 恢复模型连接 {/* #credential-recovery */}

凭据过期或无效时，使用提示中的恢复入口，更新对应提供商并测试，再返回同一会话。只有恢复确实需要你处理时，Composer 才会被阻塞。保留草稿，重发前检查上一轮是否仍在运行。Codex 订阅模型的上下文用量按所选模型报告的容量显示，可能与旧版估算不同。

## 选择 Kimi K3.1 Pro {/* #kimi-k31 */}

v1.0.3 在提供方模型目录中加入 Kimi K3.1 Pro。打开目标提供方的模型选择器，选择可用条目后测试连接。模型是否可用仍取决于当前 Agent 框架、端点和账号；列入目录不等于账号已取得访问权限。

## 在内置 Agent 中使用 Codex 订阅 {/* #builtin-codex-subscription */}

v1.2.1 的 **Open-Science Agent** 支持 Main 和 Subagent 使用导入的 Codex 登录状态，或在 Open-Science 内完成登录的账户。独立的 **Codex** 运行时仍然可用，不必为了升级而切换。

1. 在 **Settings → Model → Conversation models** 中添加或打开 **Codex subscription**，完成界面提供的登录或现有登录检查。未找到登录时，通过该提供方的恢复入口登录。
2. 完成正在运行的任务后，在 **Settings → Agent** 选择预期框架。此设置跨项目生效。
3. 为 Main 选择 Codex 提供方和模型。**Subagent** 可选择 **Same as main model**，或按需选择兼容的固定模型。
4. 先发送一个简短请求并检查真实回复，再开始研究。检测到登录、保存配置和成功执行是不同状态。

Anthropic 模型目录还新增了支持 1M 上下文的 **Claude Fable 5.2**。目录中存在模型不代表账户已有权限，也不会自动替换 Main。

## 连接对应区域的 CodeBuddy 订阅 {/* #codebuddy-subscription */}

选择 CodeBuddy 订阅时使用 CodeBuddy 运行时。在 **Settings → Model** 中选择对应的 **CodeBuddy (China)** 或 **CodeBuddy (International)** 账户，区域应与准备使用的订阅一致。

按表单提供的入口连接已有登录，或通过浏览器登录。使用已有登录时，先在 CodeBuddy CLI 登录所选站点，再选择 **Connect**；只有 WorkBuddy 配置不等于已经完成 CodeBuddy CLI 登录。选择浏览器登录时，完成账户流程后返回 Open-Science。

等待连接验证和账户可用模型列表，再选择可用模型发送一个简短请求。如果站点或登录不匹配，修正该账户连接并刷新；提供商条目保存成功不代表模型一定可以调用。

### 在首次设置时连接 CodeBuddy {/* #codebuddy-welcome */}

在 **CodeBuddy** 卡片上选账户所属站点（**CodeBuddy (China)** / **CodeBuddy (International)**）。Open-Science 会复用已安装的 CLI，缺少时从配置的 npm 源安装托管运行时。按 CodeBuddy CLI 提示登录，完成后会一起设置 Agent、站点订阅和默认模型。该订阅仅限 CodeBuddy 使用。

## 连接 Team 账户 {/* #lab-account */}

Lab 已更名为 **Team**。升级后需要重新填写服务器地址并登录一次，原有案例和技能仍保存在原服务器上。

在运行 Open-Science 的电脑上，打开桌面应用或[本地网页版](../reference/server.md#local-web-tools)。进入 **Settings → Team → Connection**，在 **Server address** 填写组织提供的地址，依次点击 **Test connection** 和 **Save**。选择 **Sign in with browser**，保留发起登录的页面，授权后返回该页。远程网页会话无法发起此登录。

<Screenshot src="/img/open-science/v143/team.webp" alt="本地网页版的 Team 服务器地址与连接测试" width={1440} height={1000} windowBounds={[240, 156, 960, 323]} href="/docs/img/open-science/v143/team.webp" linkLabel="本地网页版的 Team 服务器地址与连接测试" />

确认登录账户，在 **Models** 查看分配给你的模型，在 **Usage** 查看用量。选一个可用的 Team 模型，发送一个简短问题。点击 **Refresh models** 可以刷新列表。如果列表为空，先确认团队是否已为该账户分配模型。

使用 Team 模型的请求会经过配置的 Team 服务器。参见[分享 Team 案例](research-packages.md#organization-cases)。

[与团队共享文献](library.md#team-literature) · [团队期刊数据集与引文样式](journal-datasets.md#team-styles)

## 刷新提供商模型列表 {/* #refresh-models */}

在 **Settings → Model** 添加或编辑官方提供商。在 **Supported models** 下，使用可用的 **Refresh model list**。先填写所需 API 密钥、地区和模型目录参数，检查返回列表，保存目标提供商配置，再选择可用的 Main 模型并发送一个小请求。

刷新失败会保留旧列表。根据具体错误处理：可能需要模型目录读取权限、正确地区的密钥、完整的工作区参数，或在限流结束后再试。查到模型列表不代表每个模型都能成功响应。如果提供商不支持在线刷新，使用随应用提供的列表，或正确配置自定义端点。

![刷新提供商模型列表](/img/open-science/v1.3.1/provider-model-refresh.webp)

## 连接 Kilo Gateway，密钥可选 {/* #kilo */}

1. 打开 **Settings → Model → Add provider**，选择 **Kilo Gateway**。
2. 需要使用 Kilo 账户时填写其 API key。使用匿名接入时留空，再点 **Refresh model list**。它会不带账户凭据访问 Kilo，列出该连接有资格使用的模型；可用模型和限制可能变化。
3. 检查 **Supported models**，然后点 **Save**。检查 **Main model**，选择你打算使用的提供商与模型。
4. 先发一个小请求并确认完成，再开展研究。目录刷新不等于推理测试，也不保证工具、图像输入或不限量免费使用。

在 **Model provider** 点 **Skip**，会添加不带 API key 的 Kilo Gateway，并继续到 Notebook runtime。完成后，**Main model** 可能显示 `kilo-auto/free`。发送第一条消息前，打开 **Settings → Model**，检查实际选中的提供商与模型；如果打算使用 Codex 订阅，就切换到对应连接。Skip 不会验证模型能否完成请求。 升级会保留已有凭据和 Main 模型选择。

发送给 Kilo 模型的查询和会话材料会交给 Kilo 服务。无密钥的目录查询仍是联网请求。刷新失败保留原列表；检查错误后重试，不要自行猜造模型 ID。

![Kilo Gateway: API key optional and refreshed model catalog](/img/open-science/v1.3.3/kilo-catalog.webp)

## 刷新 CodeBuddy 推理强度选项 {/* #codebuddy-reasoning */}

CodeBuddy 在登录和刷新模型目录时发现各模型支持的推理强度。在 **Settings → Model** 打开已连接的提供方，选择 **Refresh model list**，再选择目标模型。强度选择器仅提供该模型报告支持的级别，切换模型后可用选项可能变化。如果缺少预期选项，检查连接并刷新，不要假设所有模型都支持相同级别。

v1.3.4 的智谱官方目录也加入 **GLM-5.4**。刷新对应提供方目录，检查账号实际可用的模型。目录中出现模型仍不代表已经获得兼容的访问权限或完成请求。

## 云端网关与本地模型预设 {/* #gateway-local-presets */}

1. 打开 **Settings → Model → Add provider**，搜索服务名称并选择对应条目。订阅选项会优先展示；条目是否可用仍取决于当前 Agent。
2. 连接云端服务时，填写下表中的专用字段。保持凭据隐藏，保存前确认请求将发送到哪里。
3. 使用本地预设时，先独立启动模型服务，再选择 **Ollama**、**LM Studio**、**llama.cpp**、**vLLM** 或 **Magpie**，并核对 **Base URL**。选择预设不会安装服务软件或下载模型。
4. 有 **Refresh model list** 时可刷新列表，检查准确的模型 ID、显示名称、上下文长度和推理设置。发现结果是端点报告的模型，不代表每个模型都能通过当前 Agent 运行。
5. 点击 **Save**，等待连接验证，再为所需角色选择已保存的模型。正式研究前先发一个小请求；添加服务不要求替换已经可用的 Codex 主模型。

| 服务 | 需要核对的字段 |
| --- | --- |
| Cloudflare AI Gateway | **Connection mode**、**Account ID**、**Gateway ID** 及对应令牌。REST 使用具有 Workers AI Read 权限的令牌；Anthropic Messages 使用 AI Gateway Run 令牌，并需在 Cloudflare 配置已保存凭据或 Unified Billing |
| AWS Bedrock | **Region**、**API format**、Bedrock API 凭据，以及该区域可用的模型或推理配置 ID；此表单不是 AWS access-key/secret-key 对 |
| Microsoft Foundry | **Azure resource name or endpoint**、匹配的 API 格式、资源凭据及已部署的模型 ID |
| Vectrust | **Endpoint**、**API format**、凭据及适合该路由的模型 |
| 本地预设 | 实际服务地址、可用模型 ID，以及服务要求的凭据；loopback 指向运行 Open-Science 后端的计算机 |

经云端网关路由的模型请求会发送给该服务。本地预设也会向你配置的地址发请求；另一台机器上的服务不属于本机运行。模型不可用时先阅读原因，处理对应条件后再试。

使用 **Magpie** 时，检查模型目录返回的上下文大小、输出上限、推理强度及图像输入能力，不要只凭预设名称推断。保存并测试实际连接，发送工作前确认所选模型。
