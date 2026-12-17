---
title: "对话与排队请求"
last_update:
  date: '2026-12-17'
---

import Screenshot from '@site/src/components/Screenshot';

# 对话与排队请求

Composer 向当前会话发送指令与输入引用，并允许在执行期间准备后续请求。**Queue · Not saved** 表示排队请求尚未成为已保存的对话指令。

## 从研究任务建议开始 {/* #research-starters */}

空会话提供 **Find literature**、**Deep paper reading**、**Statistical analysis**、**Scientific plotting** 等快捷任务。使用箭头或横向滚动查看更多。

1. 在目标项目中打开 **New**。先保存需要保留的草稿：点击快捷任务会替换当前草稿，包括先前填入的模板。
2. 悬停在任务上预览完整提示词；移开鼠标后恢复原草稿。悬停不会发送请求。
3. 点击任务将模板放入输入框。填写高亮占位项，例如时间范围和研究主题；用 **Tab / Shift+Tab** 切换占位项，也可以修改其他文字。
4. 附加实际论文或数据，等待上传完成。按自己的问题调整方法、对象与交付要求；模板不会提供证据或示例文件。
5. 检查完整请求、附件和所选模型，再发送。接受结果前，打开返回的来源与文件核对。

**Import previous research** 是导入 `.science` 研究包的独立入口。

<Screenshot src="/img/open-science/v141/quick-task.webp" alt="Find literature 提示词中的主题与时间范围占位项" width={1440} height={1000} windowBounds={[460, 360, 770, 365]} href="/docs/img/open-science/v141/quick-task.webp" linkLabel="Find literature 提示词中的主题与时间范围占位项" />

## 准备可验收的请求

在目标项目中选择 **New**，于 **Ask anything** 输入请求，说明输入、希望得到的文件及方法约束。完整起步示例见[第一个项目](first-project.md)。

| 入口 | 操作 | 发送前检查 |
| --- | --- | --- |
| + → Attach files | 选本地文件并等待上传 | 目标附件存在且传输结束 |
| 附件 chip | 预览待发输入 | 名称与内容正确 |
| 移除附件 | 取消草稿引用 | 不删除本地原文件 |
| + → Your files | 选择已有项目文件 | 精确文件/版本，不只看类似名称 |
| `@` | 选文件、产物或文献 | 从建议中选择实际引用 |
| `/` | 选可用 Skill | 方法相关且前提具备 |
| `#` | 引用本次所需会话历史 | 不保证包含该会话全部文件和内核 |
| + → Save as skill | [把已完成分支整理为可复用 Skill](../skills/create.md) | 先结束当前活动；不可用时读具体提示，完成后核对实际保存的包 |
| + → Context | 查看上下文 | 新建未发送会话可能禁用 |
| + → Review | 在满足条件时请求审查 | 需已有结果和兼容审查能力 |

超过 10,000 字符或 300 行的长纯文本粘贴会转为托管附件；出现 **Show in text field** 时可恢复到输入框。空输入开头按上/下浏览历史，重新发送前检查附件。

## 选择开始方式

模型选择器使用已配置模型，推理档位取决于模型/框架。更改影响后续请求，不改变正在执行的轮次。**Agent controls** 中权限、Auto-review、Specialist、Delegation 各有独立作用。

| 发送控件 | 用途 | 结果/边界 |
| --- | --- | --- |
| Send message | 空闲会话中的完整请求 | 保存用户消息并开始 |
| More send options → Plan first | 执行前审阅步骤 | 回应计划后才继续批准工作 |
| Side chat | 在独立标签中讨论，工具受限 | 新草稿继承会话模型与推理强度，发送前检查旁聊中的选择，见 [Side Chat](delegation.md) |
| Branch | 支持时独立延续 | 核对继承历史与文件，见[会话](sessions.md) |
| Add message to queue | 运行中准备后续指令 | 送达前仍是 Not saved |
| Cancel run | 停止当前执行 | 等待停止，已保存结果不自动撤销 |

## 离线听写草稿 {/* #dictation */}

1. 在 macOS 或 Windows x64 上，把光标放在草稿或模板字段中，点击 **Send** 旁的 **Voice input**。首次需联网下载语音引擎和基础模型，支持普通话、英语、粤语、日语和韩语。法语和西班牙语共用一个可选模型，在 **Settings → Model → Local capabilities** 中安装。
2. 允许访问麦克风，按提示点击 **Start dictation**，看到 **Recording…** 后再说话。录音在本机转写。查看实时预览，点击 **Stop dictation** 保留文字，或按 **Esc** 放弃。本步不会发送消息。
3. 切换会话后，请回到开始听写的会话或模板字段。草稿未改动时，文字会插回原光标位置。若已编辑，先核对新内容，再用 **Insert dictation** 插入。发送前请检查专有名词和数字。

### 在本地网页版听写 {/* #web-dictation */}

1. 在运行 Open-Science 的电脑上登录本地网页版，点击 **Send** 旁的 **Voice input**。如果显示 **Enable offline dictation** 或 **Update available**，点 **Open Settings**，在 **Model → Local capabilities** 检查语音模型。网页麦克风无法直接启动模型下载。

   <Screenshot src="/img/open-science/v144/voice.webp" alt="尚未安装语音模型时，Voice input 显示 Open Settings" width={1440} height={1000} windowBounds={[452, 500, 782, 304]} href="/docs/img/open-science/v144/voice.webp" linkLabel="尚未安装语音模型时，Voice input 显示 Open Settings" />

2. 在支持的 Mac 或 Windows 电脑上选择 **Offline voice input → Install**。其他设备上的浏览器不能借用这台电脑的语音引擎。Linux 桌面版没有麦克风入口。

   <Screenshot src="/img/open-science/v144/speech.webp" alt="Local capabilities 中的离线语音输入" width={1440} height={1000} windowBounds={[445, 602, 744, 231]} href="/docs/img/open-science/v144/speech.webp" linkLabel="Local capabilities 中的离线语音输入" />

3. 模型就绪后，再点 **Voice input**，在浏览器的网站设置中允许使用麦克风。音频留在本机。选 **Stop dictation** 后，文字会插入原草稿。切换会话会停止录音，回到原会话即可编辑。选 **Cancel** 或按 **Esc** 放弃录音。校对后再点 **Send**。

## 优化问题草稿 {/* #optimize-question */}

在项目的 **Ask anything** 中写好草稿，点击 Agent 控制旁的 **Optimize question**。此操作需要已配置且可用的模型，使用 **Settings → Model → Conversation models → Prompt optimization** 中的任务模型；**Same as main model** 表示跟随 Main。

1. 在草稿中保留研究问题、真实输入和重要约束。点击 **Optimize question** 才会开始，单纯输入文字不会调用优化。
2. 等待改写结果，也可用 **Cancel optimization** 停止。如果等待期间修改了草稿，较晚返回的结果不会覆盖你的编辑。
3. 发送前检查数值、标识符、研究范围和新增要求。改写结果会替换输入框中的草稿，但尚未作为会话消息发送。
4. 点击 **Undo optimization** 恢复原文，或直接编辑结果。手动编辑后不再提供这次一键撤销。已移除的粘贴文本附件可能恢复为行内文字，避免恢复无效的附件链接。
5. 确认问题合适后再点 **Send message**。优化失败时保留原草稿，检查所选模型，处理后再重试。

<p className="example-label"><strong>案例演示</strong> 保留教学问题的证据边界</p>

选择 Codex 后，输入下面的问题，优化结果保留了五个数值与假设教学场景：

```text
Explain the mean and median of 2, 4, 6, 8, 10 for a hypothetical
teaching example. Why can we not generalize to a population?
Keep it concise.
```

改写后的问题明确要求说明局限，不编造参与者、测量值或引用。**Undo optimization** 可恢复原始问题。本例的[项目模板](projects.md#optimization-template)提供了这些约束；问题优化本身不验证后续答案。

![输入框中的英文优化结果与 Undo optimization 操作](/img/open-science/v121/optimized-question.webp)

## 发送明确反馈

<p className="example-label"><strong>示例</strong> 要求计划补充输入与输出检查</p>

需要计划补充输入完整性与结果重开检查时，可以使用下面的反馈，并按自己的任务调整输出要求：

```text
Add an explicit before/after SHA-256 check and reopen all three saved
outputs. Use compact sample labels in the plot, and include their exact
original column-name mapping in the CSV/report.
```

通过 **Respond to Plan → Send Plan feedback** 发送，再批准修改后的计划。这是计划反馈，不是队列送达演示。控件与截图见[计划](planning.md)。

运行中的任务可用队列修改下一步，明确变更与保留要求。发送修正不等于授权新安装或更大目录范围。

## 管理运行中队列

1. 运行时在 Ask anything 填追问。
2. 点击 **Add message to queue**，展开数量查看待发内容。
3. **Edit queued message** 恢复到 Composer；若已有草稿，按提示先保留/清空。
4. **Remove queued message** 移除待发项，不取消已送达指令。
5. 拖动手柄，或聚焦后用上下键调整顺序。
6. 要在本轮补充指令，点击该条消息旁的 **Send now**。
7. 核对回答是否采用了更正后的要求。

留意 **Sending…** 和 **Stopping…**。如果显示 **Queued message will send after the current run finishes**，消息会等本轮结束后再发送。标有 **Not saved** 的文字还没存入对话，刷新或关闭前请先复制。如果出现分支提示，核对队列所属的分支。发送失败时，先处理队列中原有的消息，避免重复发送。

### 在下一次工具调用前更正指令 {/* #send-now */}

使用内置 Agent 时，展开队列，在需要更正的那条指令旁点 **Send now**。它会排在尚未开始的工具调用前，已执行的操作不会撤销。模型确认收到后，运行中的对话里会单独显示这条用户消息。确认未送达时，指令会等到下一轮。若送达状态不明，先复制队列中的文字并核对对话，再决定删除还是重发。

<p className="example-label"><strong>案例演示</strong> 更正最后一个观测值</p>

请 Agent 计算 2、4、6、8、12 的均值和中位数。在它计算时，把“将最后一个数从 12 改为 30”加入队列，点 **Send now**。核对回答，均值应从 6.4 变为 10，中位数仍为 6。交接结果时，把更正后的输入一并写清楚。

<Screenshot src="/img/open-science/v142/queued.webp" alt="队列中的更正指令与 Send now 按钮" width={1440} height={1000} windowBounds={[389, 793, 891, 195]} href="/docs/img/open-science/v142/queued.webp" linkLabel="队列中的更正指令与 Send now 按钮" />

<Screenshot src="/img/open-science/v142/ack.webp" alt="运行过程中单独显示的更正消息" width={1440} height={1000} windowBounds={[400, 84, 862, 228]} href="/docs/img/open-science/v142/ack.webp" linkLabel="运行过程中单独显示的更正消息" />

### 找回草稿或重试当前回合 {/* #retry-turn */}

保存较慢时，消息会保持待发送状态。等待保存确认，避免重复发送。追问还在准备时，可点 **Stop** 撤回并找回草稿。看到 **Message not sent**，先检查输入框中恢复的文字和附件，再发送。若提示 **Message delivery unconfirmed**，先查看对话里是否已有这条消息，避免重复发送。

如果消息已提交，但最近一轮执行失败，先排除错误并检查已写入的文件或已执行的操作。点这轮的 **Retry**，应用会沿用原消息和原回合，保留已有输出、错误详情以及尚未发送的草稿和附件。需要改动原指令时，改用[编辑消息创建修订](sessions.md)。

预览、**Retry** 和编辑后重发都沿用原请求绑定的上传版本。要改用新版本，请在新消息里重新附上文件。

### 在报告生成期间编辑和排序追问

修改多条排队消息时，先编辑目标请求，再调整顺序，最后删除不再需要的请求：

1. 点击目标条目旁的 **Edit queued message**，该条移入输入框，并暂时离开队列。
2. 修改文字后点击 **Add message to queue**，重新核对位置；编辑后的请求可能回到队尾。
3. 需要提前发送时，聚焦该条的 **Reorder queued message** 手柄，按 **Space**，用方向键移动，再按 **Space** 确认。
4. 对不再需要的提醒或指令，点击旁边的 **Remove queued message**。
5. 送达后核对已保存对话中的最终文字和顺序。被移除的请求不应作为已发送指令出现。

![编辑和排序后保留的两条请求](/img/open-science/local-todo-batch/14-queue-reordered.webp)

检查已送达请求的内容和顺序。标为 **Not saved** 的条目尚未进入已保存对话，关闭或重启前请复制重要的未发送文字。

**Exit queued editing** 结束队列编辑，文字仍留在输入框。开始编辑时原条目已经离开队列，退出不会自动放回。要保留请求，请检查草稿并重新入队；要放弃，则清空草稿。

### 编辑时保留附件

排队请求包含文件时，每次重新打开编辑器，都要确认附件标签仍在。修改指令后点击 **Add message to queue**。送达后，核对已保存用户消息中的文件是否为目标输入；需要确认准确文件身份时，可以要求计算文件校验值。

![编辑后的附件请求已送达，并返回文件校验值](/img/open-science/sept11-completion/queue-result.webp)

### 队列附件提示不可用

编辑后的队列消息若报 **Managed file or its Session is deleted.**，先检查附件标签与 Files 中的原文件。保留请求文字，在新普通消息里重新附加当前文件，再尝试执行。不要反复发送同一个失效附件引用。新附件也失败时，保留错误和文件身份，用于诊断反馈。

## 阅读活动和完成状态

展开工具卡片查看参数、代码和输出。完成后打开请求中指定的结果；如果某步失败，根据首条错误到[故障排查](troubleshooting.md)选择处理方法。

**Show more** 展开长请求，**Copy message** 和代码复制各自内容，**Scroll to end** 返回最新事件，桌面 run-marks 导航长对话中的请求。修改历史用户消息会创建修订，路径关系见[会话](sessions.md)。

| 故障 | 检查 |
| --- | --- |
| Send 禁用 | 文字为空、上传未完成、会话状态不可用 |
| 队列无法编辑 | 先保留/清空现有草稿 |
| 旧分析仍继续 | 核对已送达还是延后状态 |
| 计划批准后仍等待 | 可能另有工具权限 |
| 模型说完成但工具失败 | 检查首个故障和实际产物 |

## 复制、下载或放大回答表格

悬停或聚焦回答表格，显示 **Copy table**（Markdown、CSV、TSV）、**Download table**（CSV、Markdown）与 **View fullscreen**。选择所需格式，确认保存位置并重开文件，检查行与表头。这些操作导出现有回答，不会重新调用 Connector 或创建托管产物版本。

![回答元数据表的全屏视图](/img/open-science/guides-walkthrough/60-response-table.webp)

长时间运行的工作可通过[后台任务](notebook.md)打开或取消指定运行。队列中的追问是待送达指令，后台任务则是已接收执行的工作。收起任务列表不会停止执行。

源码：[队列控件](https://github.com/aipoch/open-science/blob/v0.26.0/src/renderer/src/pages/workspace/ComposerMessageQueue.tsx)、[送达逻辑](https://github.com/aipoch/open-science/blob/v0.26.0/src/renderer/src/pages/workspace/workspace-message-queue-controller.ts)。

## 拖入会话附件 {/* #conversation-drop */}

将普通文件拖入会话即可添加附件，消息不会自动发送。要[导入研究包](research-packages.md#import-and-inspect-a-package)，请单独拖入或粘贴一个 `.science` 文件，不要混入其他附件。

等上传完成，按顺序核对文件名。模型收到的是按添加顺序排列的文件引用，指向添加时的版本。原文件改过后，请重新附上新版并说明用哪一份。支持的图片会直接交给视觉模型。若提示某张图片无法读取，其他附件仍可用。需要分析这张图时，请先换成可读的文件。

## 拖拽文件建立引用 {/* #drag-file-mention */}

从 **Files** 拖动文件卡片，或把已打开产物的文件标题拖入 Composer。确认草稿中出现了正确文件的引用，补充问题后再发送。拖入只会添加草稿上下文，不会直接发起请求；新会话也可从 Files 面板引用文件。发送前核对项目与文件。

## 回答澄清问题 {/* #clarification-questions */}

先查看每个问题的标注：**Single select** 只能选一个选项，**Multi select** 可以选多个。根据该问题选择答案；较长的选项列表可在卡片内滚动。提交后，可展开历史答案查看完整问题、回答和选项。

需要其他回答时用 **Type your own answer**；希望 Agent 决定时选 **Let the agent decide**；不回答则选 **Skip**。自行输入会替代选项选择。多道问题用 **Next** 和 **Back** 前后检查，最后点击 **Finish** 提交。仅选中选项会保存草稿，不代表已经完成回答；等待卡片结束、任务继续后再判断是否需要补充。

问题卡片用于澄清研究需求，不等于授予工具权限，也不替代单独的 Plan 批准。

## 处理阻塞时保留草稿 {/* #draft-recovery */}

排队消息报错时，先阅读提示并使用提供的撤销操作，再编辑或重发。退出／重新加载警告可能表示仍有未发送的草稿；返回处理，或明确选择丢弃。拖入文件夹时会提示选择其中的文件：打开文件夹，选择需要的文件，等待附件标签出现。

模型或 Connector 凭据过期时，按该服务显示的恢复入口处理，再返回原会话检查状态。上一条回复可能仍在运行时，不要重复发送相同请求。远程网页会话也支持用 `@` 引用产物；发送前核对文件和版本。

## 跳过澄清问题 {/* #skip-question */}

使用 **Skip** 跳过当前问题，或在其菜单中选择 **Skip all** 跳过剩余问题。**Let the agent decide** 表示让代理代为选择，是不同的回答。遇到错误后，先检查已保存的回答历史和会话是否恢复，再次提交前确认状态。

## 按错误提示恢复请求 {/* #request-recovery */}

阅读 Composer 旁的错误提示，使用其中的恢复操作。提供商错误需要核对所选账号或模型，环境错误需要检查提示指出的运行时，输入错误需要检查草稿或附件；会话和内部错误也有相应恢复入口。重新发送前，先保留草稿并检查当前回合状态。

后台任务仍在收尾时，追问可能暂时排队。查看其显示状态，不要反复点击 Send。恢复后，在原定会话中确认新请求和结果。
