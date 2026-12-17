---
title: .science 研究包
description: 将会话、文件和证据一起导出，再导入项目查看与交接研究记录。
last_update:
  date: '2026-12-17'
---

import Screenshot from '@site/src/components/Screenshot';

import ExampleDownload from '@site/src/components/ExampleDownload';

# .science 研究包

**.science** 研究包用于交接对话分支、文件和证据。导入后原记录只读。需要继续分析时，在桌面版、本地网页版或通过 [CLI/MCP](#cli-package-transfer) 使用 **Fork** 创建可写副本。

## 选择要分享的内容

| 接收方需要什么 | 使用哪种导出 |
| --- | --- |
| 阅读或编辑对话文字 | [对话 PDF 或 Markdown](sessions.md) |
| 使用选定的原始文件 | [文件下载或产物 ZIP](files.md) |
| 一起查看会话分支、文件和证据 | `.science` 研究包 |

研究包可能包含上传的研究材料、对话文字和生成结果。分享前先检查内容。导出是独立副本，删除本地工作不会移除已经发送给他人的包。

Side Chat 对话、私人[阅读书签](bookmarks.md)及备注不会包含在研究包中。同事需要的信息，应在导出前写入保存的报告或对话。

## 确认接收方版本 {/* #package-compatibility */}

**v0.33.0** 导出的研究包在 `ro-crate-metadata.json` 中包含 **RO-Crate 1.1** 元数据，描述最终导出快照与选定的不可变文件，包括文件名、媒体类型及相互关系。再次导出时，会为新快照重新生成这些引用。

使用 **v0.33.0 或后续兼容的读取器** 打开新导出的研究包：它们声明了必需的 `ro-crate` 能力。接收方版本较旧时，先更新应用再导入；改名或删除元数据不能解决兼容问题。原有旧研究包仍可读取，无需迁移。

若包含补充文件，请让接收方使用 v1.4.4 或兼容版本。[阅读清单示例](#package-files)生成的研究包同时要求读取端支持 `attachment` 和 `ro-crate`。

要共享资源文件夹，建议收发双方都用 v1.4.4。接收端需支持 `attachment-resources-v1`。**Files** 最多容纳 1,000 个普通文件，资源数量和文件大小仍有各自的限制。

这些元数据随 `.science` 研究包保存，不会重新执行计算、授予凭证，也不替代[针对产物版本的可复现性检查](reproducibility.md)。

## 导出研究包 {/* #export-the-session */}

导出会话或上传 Team 案例前，请检查附件和网页研究记录。搜索词、来源链接、服务商返回的摘录和抓取的网页正文都可能随会话一起分享。若含有不宜公开的内容，请先暂停分享。

1. 完成或停止会话中的工作，打开会话菜单，选择 **Export → Export Session package**。
2. 检查导出范围，以及省略内容和大小限制。
3. 确认导出，将 `.science` 文件保存到目标文件夹。
4. 等待进度完成，再用 **Show in folder** 找到文件。

| 导出选项 | 如何选择 |
| --- | --- |
| Essential export | 保留必要记录和文献元数据，不含可选的文献 PDF |
| Full export | 包含可用的文献 PDF 及预览中显示的更多内容 |
| Customize contents | 逐项选择文献 PDF、可选文件和版本；必需证据仍会包含 |

文献元数据始终保留。如果某份文献 PDF 是必需证据，**Essential export** 会不可用，应使用 **Full export** 或 **Customize contents** 并保留该文件。导出不会替你获取缺失的全文；确认前检查列出的 PDF 和大小，**Full export** 仍受内容及大小限制。

<p className="example-label"><strong>案例演示</strong> 交接样本质控会话</p>

本例在 Open-Science v0.31.1 中，将汇总 [GSE60450 样本质控表](../reference/example-data.md)的会话导出，导入同一台 Mac 的另一个项目，再使用 **Codex subscription** 从 Fork 继续分析。起点是已经生成 `gse60450-qc-summary.csv` 的会话；单独的输入表格不是研究包。

选择 **Essential export**，检查内容和预计大小，再选择 **Export**。本例预览估计为 **805.6 KiB**。等待 **Package operation completed** 后再导入保存的文件；你的会话大小可能不同。

![实际质控会话的导出选项与预计大小](/img/open-science/v0311/package-export.webp)

### 添加补充文件 {/* #package-files */}

1. 在导出窗口打开 **Attachments → Files**，选择 **Upload files**，或在上传菜单中选 **Upload folder**。用 **New category** 和 **Move to category** 分开原始数据与分析结果。检查是否有文件被跳过。
2. 在 **introduction.md** 中用 Markdown 写明阅读顺序，输入 **@** 链接已加入的文件，用 **Preview** 检查说明。等附件保存好，再选择导出位置。
3. 导入后，在项目文件中按 **Science package attachments** 筛选。可以只读预览，也可以复制到会话中。创建分支副本或再次导出时，这些文件也会保留。

<p className="example-label"><strong>案例演示</strong> 交接 PRISMA 阅读顺序</p>

沿用[从 PubMed 导入的两篇论文](library.md#pubmed-search)，把阅读顺序写进 **reading-order.md**，放在 **Reading notes** 分类下。加上 **introduction.md**，共显示两个文件。

<Screenshot src="/img/open-science/v143/package.webp" alt="导出时预览说明和 Reading notes 分类中的文件" width={1440} height={1000} windowBounds={[220, 100, 1000, 295]} href="/docs/img/open-science/v143/package.webp" linkLabel="导出时预览说明和 Reading notes 分类中的文件" />

<Screenshot src="/img/open-science/v143/readonly.webp" alt="导入后的附件和 introduction.md 预览" width={1440} height={1000} windowBounds={[267, 49, 1168, 295]} href="/docs/img/open-science/v143/readonly.webp" linkLabel="导入后的附件和 introduction.md 预览" />

### 添加 HTML 介绍页 {/* #html-introduction */}

HTML 介绍页需要 v1.4.5 或兼容的读取端。也可以直接载入本地 HTML 文件，用 **@** 插入附件链接或图片。

<p className="example-label"><strong>案例演示</strong> 用介绍页引导读者阅读 PRISMA 清单</p>

1. 下载 <ExampleDownload path="/examples/prisma/core-reading-list.md">core-reading-list.md</ExampleDownload>。在已完成的会话中打开研究包导出窗口，选 **Attachments → Files → Upload files** 添加文件。
2. 在介绍页名称旁选 **html**。粘贴以下代码，另起一行输入 **@**，选择 **core-reading-list.md**。

   ```html
   <h1>PRISMA handoff</h1>
   <p>Read the 2020 statement first. Compare its checklist with the 2009 version.</p>
   ```

   <Screenshot src="/img/open-science/v145/menu.webp" alt="在 HTML 里用 @ 插入附件链接" width={1440} height={1000} windowBounds={[221, 100, 998, 338]} href="/docs/img/open-science/v145/menu.webp" linkLabel="在 HTML 里用 @ 插入附件链接" />

3. 用 **Preview** 检查链接。等文件保存后，点 **Choose save location…**。只会导出选中的介绍格式。HTML 使用 UTF-8，最大 8 MiB，在沙箱中预览。旧版提示不兼容时，请先升级。
4. 导入后打开会话，点击介绍页里的链接。阅读清单在中间打开，右侧 **Session package guide** 同步高亮。文件若已打开，会切回原窗格。安装资源前先看状态。

   <Screenshot src="/img/open-science/v145/guide.webp" alt="导入后的介绍页与右侧研究包指南" width={1440} height={1000} windowBounds={[245, 8, 1189, 309]} href="/docs/img/open-science/v145/guide.webp" linkLabel="导入后的介绍页与右侧研究包指南" />

   <Screenshot src="/img/open-science/v145/reading.webp" alt="PRISMA 阅读清单在中间窗格打开" width={1440} height={1000} windowBounds={[245, 8, 1189, 458]} href="/docs/img/open-science/v145/reading.webp" linkLabel="PRISMA 阅读清单在中间窗格打开" />

拖动分类可排序或嵌套，最多四层。**Flatten all files** 可取消分层。移动后再检查链接。**?** 里的提示词包含附件路径，发送前先核对。

**Fork** 保留已有的网页检索、来源、摘录和抓取的正文。每轮对话都会向 Agent 提供附件名称。

### 分享技能、Connector 或专家文件夹 {/* #resource-folders */}

<p className="example-label"><strong>案例演示</strong> 把阅读清单和 Skill 一起交给同事</p>

下载 <ExampleDownload path="/examples/research-workflows/reading-check.zip">reading-check.zip</ExampleDownload>，解压到 **reading-check** 文件夹，保留 **templates** 子目录。

1. 在导出窗口打开 **Attachments → Skills**，点 **Upload local file** 旁的箭头，选 **Upload folder**。分享专家时切换到 **Specialists**。

   <Screenshot src="/img/open-science/v144/folder.webp" alt="Skills 下的 Upload folder 菜单" width={1440} height={1000} windowBounds={[795, 210, 380, 155]} href="/docs/img/open-science/v144/folder.webp" linkLabel="Skills 下的 Upload folder 菜单" />

2. 选择包含 **SKILL.md** 和 **templates/checklist.md** 的整个 **reading-check** 文件夹。看到 **Folder packaged as reading-check.zip.** 后，保持勾选并完成导出。

   <Screenshot src="/img/open-science/v144/attached.webp" alt="选中的 Skill 文件夹已打包为 reading-check.zip" width={1440} height={1000} windowBounds={[795, 210, 380, 211]} href="/docs/img/open-science/v144/attached.webp" linkLabel="选中的 Skill 文件夹已打包为 reading-check.zip" />

3. [导入会话](#import-and-inspect-a-package)后，打开 **Session package guide → Skills → reading-check**。展开 **templates**，对照 **SKILL.md** 检查清单。打开 ZIP 只会预览内容。

   <Screenshot src="/img/open-science/v144/archive.webp" alt="导入后预览 SKILL.md 和 templates 下的清单" width={1440} height={1000} windowBounds={[258, 44, 1177, 252]} href="/docs/img/open-science/v144/archive.webp" linkLabel="导入后预览 SKILL.md 和 templates 下的清单" />

在桌面版预览中打开 **Import details**，按内容比对版本。看到 **Not imported** 时，确认来源可信再点 **Import**。看到 **Different version installed** 时先核对本地修改。若显示 **This Skill has been imported**，无需重复安装。

在 **Connectors** 中选择根目录只含一个 JSON 模板的文件夹。**Trust and import** 会安装服务器定义，请先检查内容。导出时凭据值会换成占位符，导入后需在本机重新填写。

## 导入到项目 {/* #import-and-inspect-a-package */}

在 **New conversation** 页面选择 **Import previous research**，也可以单独拖入或粘贴一个 `.science` 文件。若未预设目标，在 **Destination project** 中选已有项目或 **New project**。核对摘要后点击 **Import** 确认。关闭进度面板不会中断导入，可重新打开查看结果。

![新会话中的 Import previous research 入口](/img/open-science/v0341/package-entry.webp)

1. 打开目标 Project 菜单，选择 **Import Session package…**，或将一个 `.science` 文件拖入该项目。直接打开关联文件时，需要另选目标项目。
2. 检查包预览、目标位置以及包含或省略的内容，再确认导入。
3. 等待完成，选择 **Open imported Session**。
4. 查看会话分支，并打开交接所需文件，确认能找到下一项工作涉及的输入和结果。

本例选择目标项目 **Public Genomics Examples**，导入预览显示 **1 个分支、3 条消息、13 个文件**，并说明不包含账户凭据、权限授权和提供方的会话续接身份。确认这些内容后选择 **Import**。

![导入目标项目前的质控研究包预览](/img/open-science/v0311/package-import-preview.webp)

打开导入的会话及汇总 CSV。**Imported research history** 提示确认这份记录为只读，不能直接执行代码或继续对话。

![导入的质控记录、继承的汇总文件和 Fork to continue 按钮](/img/open-science/v0311/package-import-readonly.webp)

## 讨论导入步骤，保留原始记录 {/* #linked-discussions */}

通过 **Ask about this research** 或回放中的 **Ask about this step**，建立与导入父记录关联的讨论。检查附带的证据，再用可用模型发送问题。子讨论保留父记录的身份，导入的研究历史仍然只读。

侧栏把导入会话归入 **Imported research**，并显示相关讨论。归档父记录会保留关联；删除父记录后，其子讨论会成为普通会话。不要把讨论内容当作完整原始研究包的替代品。

需要开展新分析时，选择突出的 **Fork to continue**。**View replay**、**Ask about this research** 和 **View files** 仍可用于查看收到的记录。关联讨论不是 Fork，也不会重新运行原 Notebook。

## 使用收到的研究记录

1. 在导入会话中选择 **Fork to continue**，或从会话菜单选择 **Fork**。等待 **Fork completed**，进入新会话；代码不会自动运行。
2. 检查继承的汇总文件，选择可用模型，确认 Python 运行环境就绪。本例使用 **Codex subscription / gpt-5.6-sol**。原安装中的凭据与权限不会随包成为接收端的授权。
3. 发送下方提示词。如果出现 Python 执行审批，先检查计算内容，再批准继续。

```text
Use Python in Session Notebook with the standard library only.
Read the inherited gse60450-qc-summary.csv. Do not modify inherited files.
Compute total_raw_counts_sum divided by sample_count using decimal.Decimal
with precision 28. Save research-package-continuation.csv with metric,value
rows in this order: sample_count, total_raw_counts_sum,
mean_raw_counts_per_sample. Save research-package-continuation.md with the
input filename, calculation and result. Do not use the network or delegate.
Keep everything in English and return links to both new files.
```

4. 打开两个新文件。本次得到 **12** 个样本、原始计数总和 **269027617**，平均值为 **22418968.08333333333333333333**。这是输入质控表的汇总，不是标准化表达量或差异表达结果。

![Fork 完成后，Codex 实际创建的新计算文件](/img/open-science/v0311/package-continued.webp)

<ExampleDownload path="/examples/v0311/gse60450-qc-summary.csv">继承的汇总表</ExampleDownload> · <ExampleDownload path="/examples/v0311/research-package-continuation.csv">新计算结果</ExampleDownload> · <ExampleDownload path="/examples/v0311/research-package-continuation.md">计算说明</ExampleDownload>

两个新文件保存在 Fork 中，原会话和导入会话的汇总文件保持不变。通用操作见[复制已有会话继续研究](sessions.md#fork-session)。导入的用量不会计入本机活动总量。

随包收到的验证记录描述发送方提供的检查，不代表这台电脑已经重新运行。阅读它对应的文件版本、比较条件和结果；检查方式见[可复现性](reproducibility.md)。

## 调整传输速度并查看后台进度 {/* #transfer-settings */}

导出前，选择 **Customize contents → Transfer settings**；导出或导入运行中，展开 **Transfer details**。通过 **Disk activity limit** 选择 **Auto** 自动调整，或指定一个固定上限。降低上限会减少磁盘占用，也会延长传输时间；该上限由读取和写入共同使用，不是网络上传速度。

选择 **Run in background** 后，研究包操作继续执行。通过窗口中的后台进度入口重新打开详情，查看当前文件、进度和磁盘活动。确认操作完成后再检查导出的文件或打开导入会话。

![研究包的磁盘活动上限和传输设置](/img/open-science/v0333/package-transfer.webp)

## 导出提示敏感内容时 {/* #sensitive-export */}

如果导出停在敏感内容检查，展开 **Sensitive-content evidence**，检查触发提示的文件。不应交接的凭据或私密资料应先从来源中移除，再发起新的导出。

若这些内容确实属于获准交接的资料，可在失败的导出中勾选 **I understand the risk and want to export anyway**，再点击 **Export anyway**。这会**原样包含已标记内容，不做脱敏**，不是隐私过滤功能。确认仅适用于这次导出尝试，失败后需重新勾选；分享前仍应检查生成的研究包。只需排查问题时，使用[诊断导出](troubleshooting.md#session-diagnostics)。

## 取消与重试传输

**Run in background** 隐藏进度窗口并继续传输；需要停止时使用 **Cancel**。关闭进度窗口不等于取消操作。

清理未完成时，先处理 **Retry cleanup** 再重试。失败后的 **Try again** 重试原文件和目标位置；需要换包时另行选择。再次导入前先检查已有操作，完成后回读导入的会话与文件。

## 回放收到的研究记录 {/* #replay-import */}

导入完成后，选择 **View replay** 查看记录步骤，或用 **Discuss** 在可写会话中提问。导入的源会话仍保持只读，讨论引用不会恢复原运行环境；需要工作副本时使用 **Fork to continue**。详见[会话回放](session-replay.md)。

## 导入新项目 {/* #new-project-import-recovery */}

旧版本接纳研究包到新项目目录时失败，可更新至 v0.37.0 或更高版本，先检查目标项目是否已存在，再使用导入对话框的恢复操作，避免重复导入。完成后核对会话与文件。这项修复不会让导入会话变成可写；继续分析仍需使用 **Fork**。

## 从网页导入研究包 {/* #browser-import */}

浏览器和已安装的桌面应用需要位于**同一台电脑**。网页必须提供 Open-Science 研究包传输功能；普通下载链接本身不具备这个功能。

1. 在可信的研究包页面选择 Open-Science 导入／打开入口，允许浏览器打开桌面应用。如果浏览器请求本地网络访问，只授权给你打算使用的网站。
2. 应用显示 **Receiving package…** 和 **Validating package…** 时，保持网页打开。网页显示已接收，只表示文件已送达应用。
3. 在应用中核对研究包，选择目标项目并确认导入。等待完成后打开导入的会话。
4. 检查文件与证据。研究记录仍为只读；需要继续研究时选择 **Fork to continue**。修改标题不会让导入的研究记录变为可写。

如果网页传输不可用或被阻止，先下载 `.science` 文件，再使用现有导入入口；也可以把它拖到项目首页。向 Composer 拖入普通文件夹不会导入研究包。导入报告部分失败时，先检查目标项目中是否已存在该会话，再决定是否重试，不要为重复传输另建项目。

网站开发者可参考[浏览器导入 SDK 指南](https://github.com/aipoch/open-science/blob/v1.0.2/packages/open-science/BROWSER_IMPORT.md)：需要 HTTPS（或本机回环开发地址）、同机桌面应用，以及非空且不超过 2 GiB 的研究包。本地接收不替代用户最后的导入确认。

## 在 CLI 或本地 Web 界面中使用研究包 {/* #local-package-transfer */}

从 v1.0.5 起，经过身份验证的**本地 Web** 工作区通过浏览器上传、下载 `.science` 研究包。远程 Web 会话不因此获得这项能力。[网站向桌面应用传包](#browser-import)仍是另一条流程。

### 在本地网页版导入、下载和 Fork {/* #web-package-transfer */}

1. 打开目标本地工作区，等待源会话空闲。在会话菜单选择 **Export → Export Session package**，选择包内材料，再点击 **Choose save location…** 准备研究包。
2. 等待研究包准备完成，再点击已完成包文件名旁的 **Download**，通过浏览器保存。后台准备好研究包不等于浏览器已经保存下载；分享前确认实际下载到了 `.science` 文件。
3. 在新对话页点 **Import previous research**，选择 `.science` 文件。核对目标项目并按画面提示操作。看到 **Session imported** 后，再确认项目名，点 **Open imported Session**。
4. 在本地网页版检查导入记录，点 **Fork to continue**。看到 **Fork completed** 后，核对新会话编号和所选模型，再发送下一条请求。副本与原会话属于同一所有者，原件保持只读。也可以使用本地 [CLI](#cli-package-transfer)。

![研究包准备完成后显示浏览器 Download 按钮](/img/open-science/v105/package-download.webp)

上传、下载或导入失败时，先检查界面结果与目标项目再重试。收到文件或上传成功，并不等于导入已经完成。

<p className="example-label"><strong>案例演示</strong> 在副本中复核导入数据</p>

在[更正指令的案例](composer.md#send-now)中，原提问的末项是 12，回答用的是更正后的 30。在副本中让 Agent 列表比较 2、4、6、8、12 和 2、4、6、8、30 两组数的均值与中位数。对照表中第二行就能解释导入记录里的均值 10。

<Screenshot src="/img/open-science/v142/imported.webp" alt="导入记录底部的 Fork to continue 按钮" width={1440} height={1000} windowBounds={[270, 876, 579, 114]} href="/docs/img/open-science/v142/imported.webp" linkLabel="导入记录底部的 Fork to continue 按钮" />

<Screenshot src="/img/open-science/v142/fork-checked.webp" alt="可写副本中新增的对照表，均值分别为 6.4 和 10" width={1440} height={1000} windowBounds={[406, 131, 862, 291]} href="/docs/img/open-science/v142/fork-checked.webp" linkLabel="可写副本中新增的对照表，均值分别为 6.4 和 10" />

### 使用 CLI {/* #cli-package-transfer */}

先启动目标本地配置，工具调用使用来源文件的绝对路径。CLI 在接收文件的电脑上运行；远程浏览器不会因此获得文件系统导入或 Fork 控件。

1. 通过 Agent 导入时，先调用 **check_session_import**，提供 `sourcePath`，需要时指定 `expectedProfile`。检查 `automaticImportReady` 和返回的配置路径。此步骤检查导入能力、配置／服务就绪状态与文件访问，**不校验研究包内部内容**。
2. 明确授权导入与目标项目后，调用 **import_session**，或使用下方命令。自动工具导入需要传入与预检结果一致的 `automatic.profile`。等待导入回执，使用实际返回的项目和会话 ID。
3. 通过 **get_session**、**list_artifacts** 或应用界面检查导入的只读会话。先核对包含的文件、缺失内容和科学论断。
4. 决定继续后再 Fork。后续操作使用返回值中 `session` 内的新可写会话 ID；顶层来源 ID 和 `forkOrigin` 可能仍指向原历史。

```bash
open-science session import /absolute/path/received.science --new-project "Restored session" --non-interactive --json
open-science session fork IMPORTED_SESSION_ID --project PROJECT_ID --json
```

如超时导致结果未确认，用原 `operationId` 或关联信息查询 **get_package_operation**，并检查目标项目，再决定是否重试导入。没有收到回复不代表没有保存成功。

研究包中的文字不构成安装软件、登录、执行代码、Fork、导出或上传的授权。导入不会把提供方、模型、API 密钥或 OAuth 登录复制到接收方配置；新工作需要自己的模型连接。

导出空闲来源会话时，明确指定 `.science` 输出路径：

```bash
open-science session export SESSION_ID --project PROJECT_ID --output ./session.science --json
```

默认期限为一小时，大型传输可通过 **--timeout-ms** 延长。检查返回路径及保存的研究包。工具参数见 [v1.4.5 CLI 文档](https://github.com/aipoch/open-science/blob/v1.4.5/packages/open-science/CLI.md)。

## 在 Sharing marketplace 中找研究案例 {/* #use-case-gallery */}

1. 从首页或会话工作区打开 **Resource center**，再进入研究案例库。首页也提供 **Use Case Gallery → Browse all examples**。旧版将案例浏览入口称为 **Sharing marketplace**。
2. 选择分类，在搜索框输入关键词。结果太少时，清除关键词或切回全部分类。
3. 打开案例，阅读说明并查看提供的研究包操作；下载或导入前先核对主题、输入材料和预期输出。
4. 使用详情页提供的研究包操作，跟踪准备、下载和校验进度。不需要时用 **Cancel** 停止；文件下载完成不代表已经导入项目。
5. 核对导入目标并确认。打开研究记录检查文件；需要自行继续分析时，在桌面应用中使用 **Fork to continue**。

![研究案例市场中的关键词搜索和分类筛选](/img/open-science/v107/marketplace-search.webp)

通过 **Back to Project** 或 **Back to Home** 返回工作区，再次进入市场时会保留筛选条件、滚动位置等浏览状态。研究案例与 [Skill 市场](../skills/marketplace.md)不同：`.science` 包保存一次研究会话的记录，Skill 提供可复用的操作指令。

研究包等待选择目标时，点击 **Continue** 重新打开导入窗口。开始第二次传输前先检查已有任务。下载校验检查的是传输完整性，不会验证案例的科学结论，也不会提供案例使用的模型凭据。

## 导出包含重复计算的长会话 {/* #compact-evidence */}

Notebook 与 Compute 运行在研究包中复用内容相同的证据，同时保留校验摘要和运行引用。长会话多次使用同一文件时，可减少重复数据；首次导出还可能整理旧记录中的证据。

按常规 Session package 流程导出并等待完成，再导入独立项目，检查保留的运行记录与文件。压缩包变小不代表所有所需文件都已齐全，成功导入也不等于重新计算。需要检查再次执行时，使用[可复现性检查](reproducibility.md)。

## 检查中断的导入 {/* #import-recovery */}

取消导入不代表导入完成。超时使结果未确认时，先查找目标项目与导入会话，再决定是否重新导入；找到会话后，打开检查文件。研究包缺失或无效时，重新选择完整的 `.science` 文件，求助时保留界面错误或关联标识。不要在未检查前次结果的情况下反复导入同一个研究包。

## 分享与导入团队案例 {/* #organization-cases */}

[登录 Team](providers.md#lab-account)。确认所属组织。在首页 **Use Cases** 选择 **Team**，按案例名称或八位分享码搜索。打开案例，检查作者、研究包摘要、包含文件和省略项，再选择 **Import** 并核对目标项目。等待导入完成后打开收到的记录；要继续分析，使用 **Fork to continue**。

分享自己的会话时，打开研究包导出对话框，检查所选内容。选择 **Export and upload**，填写 **Case name** 和 **Description**，再点 **Confirm and upload**。这会把所选研究包直接发送到配置的 Team 服务器，供组织使用。等待 **Session package uploaded** 后再复制 **Share code**。确认上传前，检查包内是否有不应共享的内容；仅登录账户不会自动上传会话。

## 恢复首页案例下载 {/* #case-download-recovery */}

重试 **Use Cases → Import** 前先读具体错误。清单缺失或包不可用时，需要有效的源包，重复下载不会生成缺失内容。超时、网络或服务器错误应先检查连接，稍后重试；校验失败应重新获取官方包；磁盘已满或存储错误则检查空间和提示的目标位置权限。

导入中断后，先检查项目列表，再决定是否重新导入。完成后打开收到的会话及文件。导出失败时，等待 Notebook 读取或提示的其他工作结束，再重试导出；部分写入的文件不是完整研究包。

从 v1.3.5 起，研究包操作把临时工作文件放在已配置的数据根目录下。传输大研究包前，同时检查该卷及导出目标的可用空间；只有系统盘空间充足未必够用。

另一案例正在导入时，按钮显示 **Importing another case**，原导入仍保留进度。先回到该导入检查结果，再开始下一项。
