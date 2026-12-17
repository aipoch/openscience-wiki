---
title: "文献库与引用"
last_update:
  date: '2026-12-17'
---

import Screenshot from '@site/src/components/Screenshot';
import ExampleDownload from '@site/src/components/ExampleDownload';

import ToolOperationGroup from '@site/src/components/ToolOperationGroup';

# 文献库与引用

想自己找论文？打开完整文献库，选择 **Add → Search databases and import**，按 [PubMed 检索示例](#pubmed-search)选文入库。想让 Agent 推荐候选文献，可以像[组会工作流](../workflows/journal-club.md)那样，在会话中说明主题、年份和筛选条件，再到 **Library → Inbox** 审阅。**Search references** 只筛选库内已有记录。

文献库是共享的本地书目。项目和集合引用其中的条目，把同一论文加入另一个集合无需复制。本章使用[核心阅读清单](../workflows/core-reading-list.md)中的三篇真实 PRISMA 论文；工作流负责研究目标和验收，本页说明页面控件及条目生命周期。

需要复用附件 PDF 中的图片或表格时，按 [PDF 图表提取](previews.md#pdf-extraction)操作。导入元数据或自动获取全文本身不会完成图表提取。

## 选择正确视图

从 Home 打开 **Library** 会进入完整文献库；在项目工作区点击左侧 **Library**，则在右侧打开紧凑预览。

1. 在预览顶部选择 **Inbox**、**Current project**、**All references** 或已打开的 **Collection**，再用 **Search references** 查找已有记录。
2. 点击 **Abstract** 阅读摘要，使用 **Show more** 展开。**No PDF attached** 表示该条目还没有 PDF，不能把摘要当作全文。
3. 需要筛选集合、导入或管理记录时，选择 **Open in Literature**，或条目中的 **View in Literature**。

![在检索会话旁阅读当前项目文献摘要](/img/open-science/v0333/library-preview.webp)

完整文献库的 **Back to Project / Back to Home** 返回之前的位置；其 **Settings** 打开引用样式设置。

| 视图 | 内容 | 用途 |
| --- | --- | --- |
| Inbox | Agent 发现、等待审核的候选 | 接受前核对身份和来源 |
| All references | 已接受的活跃条目 | 搜索、编辑、整理 |
| Duplicates | 标识符/元数据疑似重复组 | 比较后再决定合并 |
| Trash | 已移除条目 | 恢复或明确永久删除 |
| Project | 与项目关联的文献 | 保持研究问题相关范围 |
| Collection | 主题分组，可嵌套 | 跨项目复用阅读集合 |

![真实 PRISMA 集合中的三篇论文](/img/open-science/guides-walkthrough/51-library-collection.webp)

### 将文献加入会话草稿 {/* #add-reference-to-chat */}

在工作区 **Library** 预览中点击文献的 **Add to chat**，将引用放入当前会话的输入框。通过旁边的 **Choose another conversation** 可按标题或编号搜索其他会话，或选择新建会话。检查目标项目和会话后，再补充问题并自行发送；**Add to chat 不会自动发送消息**。

需要一次选择多篇时，先开启 **Batch actions**，勾选所需记录，核对 Selected 数量后使用批量 **Add to chat**。**Clear selection** 清空本次选择，**Done** 退出批量模式。批量开关属于工作区紧凑预览；完整文献库仍使用自己的表格选择控件。

![把已有论文引用放入会话草稿，等待用户输入问题并发送](/img/open-science/v0340/library-add-to-draft.webp)

**Reference details** 查看元数据和附件；**View in Literature** 打开完整文献库记录。加入引用不会自动下载全文；**No PDF attached** 的记录仍只有现有元数据和摘要等内容。

### 在会话旁审核候选文献 {/* #workspace-inbox */}

1. 打开工作区 **Library → Inbox**，或点击代理保存文献卡片上的 **Open Inbox**。审核队列会在会话旁打开，无需离开对话。
2. 先查看 **All projects** 和 **Pending review**：此队列包含所有项目的待审候选。用 **Search references** 缩小已有候选范围，接受前检查标题、DOI、来源和建议归属。
3. 核对后选择 **Accept**；不需要的候选选择 **Dismiss**。**Undo** 可把刚忽略的候选恢复到待审队列，不会撤销已接受的记录。
4. 多篇一起处理时，开启 **Batch actions**，明确勾选当前页的记录，核对 **Selected** 数量后点击 **Accept**。选择只针对当前页；更换查询或页码会清空选择。更换一组记录前可用 **Clear selection** 或 **Done**。
5. 在 **Current project** 或 **All references** 检查已接受记录。接受只保存书目信息，不会取得缺失的 PDF。需要完整管理视图或先前忽略的记录时，选择 **Open in Literature**。

<p className="example-label"><strong>案例演示</strong> 审核两篇 PRISMA 候选文献</p>

下面的会话通过 Codex 查询 PRISMA 2020 和 2009 声明，将两篇元数据保存到 Inbox。核对 DOI 后，先忽略一篇，再用 **Undo** 恢复；队列从两篇变为一篇后重新回到两篇。

![在会话旁查看两篇待审候选及 Accept、Dismiss 操作](/img/open-science/v0341/inbox-review.webp)

开启 **Batch actions** 并勾选两篇，确认 **Selected: 2** 后点击 **Accept**。

![明确勾选两篇候选后显示 Selected: 2](/img/open-science/v0341/inbox-batch.webp)

Inbox 随后显示 **Inbox is clear**；切换到 **Current project** 可见 **2 references**，两篇均为 **No PDF attached**。PRISMA 2020 声明的实际发表年为 **2021**。

![接受后的两篇项目文献，仍未附加 PDF](/img/open-science/v0341/inbox-accepted.webp)

### 显示期刊数据 {/* #journal-attributes */}

**Library → Journals** 可导入带来源及年份的期刊数据集，并在文献详情和列表中显示匹配属性。完整操作、示例 CSV 和截图见[期刊数据集与文献属性](journal-datasets.md)。

## 与团队共享文献 {/* #team-literature */}

1. 在桌面版[登录团队账号](providers.md#lab-account)。在文献库打开 **Team → All team literature**，可以新建、编辑文献，用多级集合整理条目。
2. 选中个人文献，点 **Share to team library**。标识符匹配时，选 **Fill missing fields** 补齐空字段。若确为不同文献，选 **Keep separate**。逐项核对冲突后再考虑 **Overwrite with my changes**。

团队成员都能下载共享资料。元数据、经过清理的来源链接和勾选的 PDF、补充材料、AI 概览会上传到团队服务器。PDF 原样上传，先检查内嵌批注。阅读状态、评分、私人笔记和 Open-Science 批注留在本地。

用 **Save to personal library** 保存个人副本，或用 **Link to project** 关联本地项目。补齐书目信息后，用 **Sync local bibliographic details** 回传到匹配条目。误删可到 **Team trash** 恢复，永久删除将影响全体成员。

[团队期刊数据集与引文样式](journal-datasets.md#team-styles)

## 添加或导入条目

点击 **Add** 选择来源。选择一份 PDF 进入元数据编辑器，选择多份则打开 **Import PDFs**。

| 入口 | 输入 | 保存前检查 |
| --- | --- | --- |
| Add reference | 书目字段或 DOI、PMID 等标识符 | v1.2.0 允许提供标识符时不填标题；引用前检查生成的标题并补全元数据 |
| Import PDFs | 一份或多份本地 PDF | 对照每篇论文检查提取的元数据；多文件走下面的批量流程 |
| Import references | BibTeX、RIS、NBIB | 有效/无效记录、目标和标识符匹配 |
| Import from Zotero | 本机 Zotero 10+ 文献库或集合 | 核对匹配、集合范围与本地 PDF，见 [Zotero 导入](#zotero-import) |
| Search databases and import | 关键词或 PubMed 检索式 | [PubMed 检索](#pubmed-search) |

### 检索 PubMed 并导入文献 {/* #pubmed-search */}

<p className="example-label"><strong>案例演示</strong> 创建 PRISMA 阅读清单</p>

1. 打开 **Library**，用 **Collections** 旁的 **New collection** 新建 **PRISMA reading list**。进入 **All references → Add → Search databases and import**。手头没有论文文件时，直接用关键词就能开始。

   <Screenshot src="/img/open-science/v143/menu.webp" alt="Add 菜单中的数据库检索入口" width={1440} height={1000} windowBounds={[787, 46, 312, 360]} href="/docs/img/open-science/v143/menu.webp" linkLabel="Add 菜单中的数据库检索入口" />

2. 选择 **PubMed**，输入下方检索式并点击 **Search**。展开 **Abstract**，区分 [Page 等（2021）](https://pubmed.ncbi.nlm.nih.gov/33782057/)的主声明和 [Akl 等（2024）](https://pubmed.ncbi.nlm.nih.gov/39562017/)针对持续更新型系统综述的扩展。结果会随时间变化，请核对期刊和年份。

   `PRISMA 2020 statement[Title] AND BMJ[Journal]`

3. 勾选这两篇，翻页时选择会保留。在 **Import to** 选择 **PRISMA reading list**，点击 **Import 2 references**。看到两条记录都显示 **Already in this collection** 后，关闭窗口并打开集合。

<Screenshot src="/img/open-science/v143/abstract.webp" alt="选中两条 BMJ 记录并指定 PRISMA 集合" width={1440} height={1000} windowBounds={[350, 50, 740, 900]} href="/docs/img/open-science/v143/abstract.webp" linkLabel="选中两条 BMJ 记录并指定 PRISMA 集合" />

本例中两条记录的 **Attachment** 都为空。如需全文，另用 **Find full-text PDF**。已入库的文献可直接点 **Add to this collection** 加入集合。标有 **In Trash** 的文献需先恢复。若标识符冲突，先核对原文。

<Screenshot src="/img/open-science/v143/collection.webp" alt="集合中的两条文献记录，Attachment 列均为空" width={1440} height={1000} windowBounds={[248, 18, 1183, 342]} href="/docs/img/open-science/v143/collection.webp" linkLabel="集合中的两条文献记录，Attachment 列均为空" />

<ToolOperationGroup>
<summary>导入一批选定的 PDF</summary>

### 导入一批选定的 PDF

1. 选择本次阅读集合需要的 PDF，等待元数据提取。应用可通过识别出的 DOI 补全书目字段，仍需与论文核对。
2. 确认 **Import to** 显示的是预期目标；目标来自启动导入时所在的文献库视图，在 **When identifiers match** 选择下表中的处理方式。
3. 使用单项复选框或 **Select all** 选择本批文件；**Show more** 显示更多已列出的文件。
4. 点击 **Import selected**，检查总进度与每个文件的状态；失败文件不算导入完成。
5. 需要停止时点击 **Stop**，等待 **Stopping…** 结束。已经提交的条目保留，正在提交的操作可能先完成。
6. 停止后，选择仍为 Ready 的文件，点击 **Import selected** 继续。如果失败后显示 **Retry unfinished**，用它重试未完成项。尤其在 PDF 上传中断后，先检查保留下来的条目，再决定是否重新发起导入。
7. 对话框提供 **Done / Close** 后退出，打开目标位置核对条目和 PDF。导入前的 **Cancel** 放弃准备。

| 标识符匹配策略 | 结果 |
| --- | --- |
| Reuse existing reference | 复用匹配记录，不重复创建书目 |
| Keep as separate reference | 保留独立记录，之后再比较和去重 |
| Fill empty fields | 补空字段，保留已有及冲突值 |

批量状态包括 **Pending、Reading…、Ready、Importing…、Completed、Failed、Skipped**。选中文件、元数据准备就绪和导入完成是不同阶段。若显示 **PDF upload cancelled. The reference was kept.**，检查保留条目的附件；取消上传没有删除书目条目。

![选择两份真实 PRISMA PDF 并核对匹配策略](/img/open-science/v0.27.0/02-pdf-batch-ready.webp)

选择 **Reuse existing reference** 时，如果 PDF 提取的标题或 DOI 未匹配，仍可能创建独立条目。导入后逐篇打开，核对标题和 DOI；修正身份后再[合并重复条目](#去重与恢复条目)。**Completed** 表示导入完成，不代表识别准确。

![两份 PDF 的实际导入结果](/img/open-science/v0.27.0/03-pdf-batch-completed.webp)


</ToolOperationGroup>

<ToolOperationGroup>
<summary>停止批量导入并保留已完成项</summary>

### 停止批量导入并保留已完成项

**Stop** 允许当前条目先完成。逐行检查状态：**Completed** 条目保留且不能再次勾选；选择剩余 **Ready** 行，再用 **Import selected** 继续。失败后若出现 **Retry unfinished**，先处理所报原因，再重试并检查已完成记录没有重复导入。

![停止 PDF 导入后保留已完成行](/img/open-science/local-todo-batch/09-pdf-import-stopped.webp)

出现 **The reference was kept. Retry to finish adding its PDF.** 时，文献条目已保存，附件尚未完成。确认原 PDF 仍在选取的位置、可以打开，再点击 **Retry unfinished**。重试会继续处理未完成行；完成后回到原集合，打开 PDF 检查内容。若提示结果无法确认，先检查文献库，再决定是否重新导入。


</ToolOperationGroup>

<ToolOperationGroup>
<summary>从其他文献管理器迁入书目</summary>

### 从其他文献管理器迁入书目

<p className="example-label"><strong>案例演示</strong> 用三种匹配策略导入 PRISMA 书目</p>

先打开目标集合，再选择 **Import references** 和 `.bib`、`.ris` 或 `.nbib` 文件。预览显示识别格式、目标位置、新增／已有／跳过数量和匹配条目。展开 **View details**，核对题名与作者后再导入。书目导入不会下载 PDF。

| 策略 | PRISMA 声明的实测结果 |
| --- | --- |
| Keep as separate reference | BibTeX 新建一条记录，Duplicates 随后出现一个 DOI 匹配组 |
| Reuse existing reference | RIS 复用一条记录，新增、跳过、失败均为零 |
| Fill empty fields | [PubMed NBIB 记录](https://pubmed.ncbi.nlm.nih.gov/19621072/)补入 PMID `19621072` 和 PMCID `PMC2707599`，原题名与五个作者条目保留 |

点击 **Import selected**，等待 **Import complete**，核对 Created／Reused／Skipped／Failed 后选择 **Done**。重新打开条目检查字段，导入数量不能证明元数据准确。补空字段可以增加标识符和期刊缩写，同时保留完整期刊名。

![明确选择重复策略的 BibTeX 导入](/img/open-science/local-todo-batch/02-bibtex-import.webp)

![通过 NBIB 补充缺少的书目字段](/img/open-science/local-todo-batch/05-nbib-fill-fields.webp)


</ToolOperationGroup>

## 从编号或链接添加文献 {/* #doi-link-import */}

用 **View examples** 查看 DOI 链接、DOI、arXiv ID、PMID 和 PMCID 的格式。查询时逐行查看状态，点 **Retry** 只重试该行。导入前在审核页筛查冲突和无效记录。 先看是哪家来源返回提示。Crossref 无匹配记录时检查 DOI。遇到超时或限流，稍后只重试这一行。


1. **Library → All references → Add → Add from identifiers or links**
2. 每行填写一个编号或链接，支持 DOI、doi.org 链接、arXiv ID 或摘要/PDF 链接、PMID、PMCID，以及官方 PubMed/PMC 论文链接。PubMed 编号建议明确写成 `PMID: 19621072`。此入口不接受普通出版商页面 URL。
3. 选择 **Find references**。每批最多 **100 个非空行**，按去重前的输入行数计算；更长的清单应分批处理。查找时会规范化编号，并合并指向同一文献的等价输入。
4. 多条输入时，检查查找结果，选择 **Review references**。修正失败条目或将其排除，失败的查找尚未保存。在 **Import references** 中核对所选文献和 **When identifiers match**，再点击 **Import selected**。
5. 只有一条输入时，进入 **Review reference details**，检查或编辑元数据，选择重复记录处理方式，最后点击 **Save**。
6. 查看 **Import complete** 的 Created/Reused/Skipped/Failed 数量，再重新打开文献核对。**Reuse existing reference** 保留已有元数据；选择其他策略前应先比较记录。全文需另用 **Find full-text PDF** 或 **Add files** 获取。

<p className="example-label"><strong>案例演示</strong> 导入两篇 PRISMA 声明，避免重复建档</p>

粘贴以下三行：

```text
10.1136/bmj.n71
https://doi.org/10.1136/bmj.n71
PMID: 19621072
```

<Screenshot src="/img/open-science/v108/batch-input.webp" alt="批量导入窗口中的 DOI 与 PubMed 混合输入" width={1280} height={720} windowBounds={[320, 206, 640, 310]} href="/docs/img/open-science/v108/batch-input.webp" linkLabel="批量导入窗口中的 DOI 与 PubMed 混合输入" />

DOI 和 DOI 链接指向同一篇论文，因此查找后得到两条文献：BMJ 的 PRISMA 2020 声明，以及 PLoS Medicine 的 PRISMA 2009 声明。在审核窗口核对标题和编号。

<Screenshot src="/img/open-science/v108/batch-review.webp" alt="审核两篇 PRISMA 文献，并选择已有记录的处理方式" width={1280} height={720} windowBounds={[270, 16, 740, 688]} href="/docs/img/open-science/v108/batch-review.webp" linkLabel="审核两篇 PRISMA 文献，并选择已有记录的处理方式" />

本例文献库中已有这两条记录。选择 **Reuse existing reference** 后，结果为 **0 Created、2 Reused、0 Skipped、0 Failed**，没有产生额外副本。新文献库会创建所选记录，数量会与本例不同。

<Screenshot src="/img/open-science/v108/batch-complete.webp" alt="导入完成后复用两条已有文献" width={1280} height={720} windowBounds={[270, 124, 740, 474]} href="/docs/img/open-science/v108/batch-complete.webp" linkLabel="导入完成后复用两条已有文献" />

带版本号的 arXiv 链接返回当前元数据，可能与旧 PDF 版本不同，应核对后来附加的 PDF。编号无法识别时，修正后重试，或使用书目文件导入。查到元数据不代表已取得全文。

## 生成论文概览 {/* #study-overview */}

1. 在 **Settings → Model** 配置可用的 **Main model**，并检查提供方连接。打开包含摘要或可读取 PDF 附件的文献。
2. 在详情中找到 **Paper overview**，选择 **Generate overview**，生成期间保持详情打开。
3. 使用结果前先看来源标签：**Based on abstract**、**Based on full text** 或 **Based on selected passages**。五个部分分别是 **Research question**（研究问题）、**Study population**（研究对象）、**Research methods**（研究方法）、**Main findings**（主要发现）和 **Study limitations**（研究局限）。来源没有提供的信息会标为 **Not reported in the available source**。
4. 重要论断、数值和局限应回到原文核对。基于摘要的概览不能作为已经阅读全文的证据。
5. 重新打开文献可查看已保存的概览；来源变化或需要重新生成时，使用 **Regenerate**。结果使用当前界面语言，切换语言或修改来源后可能需要重新生成。

提示缺少来源时，补充摘要或可读取的 PDF。浏览器中的较长请求可能先显示失败，概览随后才保存完成。先稍等，再关闭并重新打开文献检查结果，避免立即重复生成。如果仍无结果，检查主模型和提供方登录，再重新生成。已保存但无法读取的 PDF 不能作为可用的全文证据。

<p className="example-label"><strong>案例演示</strong> 从摘要了解一篇单原子催化论文</p>

通过 **Add from identifiers or links** 添加 DOI `10.1038/s41467-018-08136-3`。打开 **Non defect-stabilized thermally stable single-atom catalyst**，核对 **Abstract**，再选择 **Generate overview**。本例使用 Codex 的 `gpt-6-astra`，没有附加 PDF。

<Screenshot src="/img/open-science/v108/study-overview.webp" alt="已保存的英文论文概览：五项内容、基于摘要的来源标签和 Codex 模型" width={2082} height={1239} windowBounds={[661, 200, 760, 664]} href="/docs/img/open-science/v108/study-overview.webp" linkLabel="已保存的英文论文概览：五项内容、基于摘要的来源标签和 Codex 模型" />

保存的结果标注为 **Based on abstract**。**Study limitations** 显示 **Not reported in the available source**，表示这份摘要没有说明研究局限，并不代表研究没有局限。关闭并重新打开文献，即可查看已保存的概览，无需再次生成。


## 用思维导图阅读论文概览 {/* #overview-mind-map */}

1. 打开已保存的 **Paper overview**，或根据文献的摘要／可读全文生成概览。先确认 **Based on abstract**、**Based on full text** 或 **Based on selected passages** 的来源范围。
2. 从 **Text** 切换到 **Mind map**，复用同一份概览，不会新增模型请求。五类分别是 **Research question**、**Study population**、**Research methods**、**Main findings** 和 **Study limitations**。
3. 选择类别或论文主题节点，阅读引用原文及来源标记，再回到原摘要或对应 PDF 页核查。没有报告某项信息，不代表研究得到了否定结果。 面板较窄时，说明会出现在所选主题正下方。用键盘切换焦点时，视图会自动滚动到相应节点。
4. 使用缩放控件查看导图；点 **Export full overview as SVG** 保存完整概览，再打开 SVG 检查文字和来源。

较早保存的概览可能没有论文主题节点数据。需要重新生成导图内容时使用 **Regenerate**，这会使用所选模型；仅切换视图或导出已保存概览不会重新生成。

下图为同一篇 Lang 论文附加 PDF 后的概览，来源标签为 **Based on selected passages**。当前节点引用摘要，其他节点可能引用 PDF 页；应逐项查看来源标记。

<Screenshot src="/img/open-science/v141/overview-mind-map.webp" alt="论文概览思维导图、主题引用与来源标记" width={1440} height={1000} windowBounds={[340, 80, 760, 840]} href="/docs/img/open-science/v141/overview-mind-map.webp" linkLabel="论文概览思维导图、主题引用与来源标记" />

## 批量生成论文概览 {/* #batch-overviews */}

1. 在文献库选择 **一至五篇文献**，确保有摘要或可读取的全文。先配置 Main，概览生成使用该主模型。
2. 选择 **More actions → Generate overviews**，在 **Batch overviews** 查看进度。逐行检查结果，不只看完成数量。
3. 需要暂停时选择 **Pause**，等待正在进行的请求结束；已保存的批次会保留完成结果。
4. 中断后重新打开 **Batch overviews**，选择 **Continue remaining**；修复具体问题后，可选择 **Retry failed overviews**。已经完成的概览会保留。
5. 对已保存的条目打开 **View details**，检查来源标签，并将重要论断与原文核对。摘要概览完成不等于已经阅读全文。

批次推进时保持文献库视图打开。关闭视图后不再安排后续项目，返回时仍可继续已保存的进度。条目缺少可用证据时，先补充摘要或可读取的 PDF 再重试；来源变化后可能需要重新生成概览。

![批量概览完成状态与基于摘要的论文概览](/img/open-science/v120/batch-overviews.webp)

## 从 Zotero 导入 {/* #zotero-import */}

在运行 Open-Science 服务的同一台电脑上打开 **Zotero 10 或更高版本**。进入 Zotero 的 **Settings → Advanced**，启用 **Allow other applications on this computer to communicate with Zotero**，并保持 Zotero 运行。这种本地导入不需要 Zotero 账号或云端 API Key；如果通过另一台设备的浏览器访问 Open-Science，那台设备上的 Zotero 不是导入源。

### 预览并选择条目 {/* #zotero-preview */}

1. 打开 **Library → All references → Add → Import from Zotero**。
2. 选择 **All references** 或一个集合。选中父集合会包含其子集合，可用 **Search collections** 筛选列表。
3. 需要复制本机已有的 PDF 时，保留 **Copy local PDF attachments**。若附件仅存于云端，先在 Zotero 中打开并下载；只导入元数据时取消勾选。
4. 点击 **Preview Zotero library**，核对标题、作者、日期和标识。**New reference** 与 **Reuse existing** 表示拟采用的处理方式；遇到 **Needs review** 或 **Identifier conflict**，先展开核对再选择。
5. 已匹配的记录可在 **When identifiers match** 中选择复用、补空字段或保留独立记录。复用会保留已有元数据，不要仅凭某个字段相同就合并不同论文。
6. 核对选中数量，点击 **Import N references**。大文献库可按集合分批，每批不超过 1,000 条。选中的空集合可以通过 **Import collections** 导入。

<p className="example-label"><strong>案例演示</strong> 导入两条 PRISMA 文献及其本地 PDF</p>

下图预览包含一条新记录，以及一条需要比较元数据的已有记录。核对匹配后选中两条，已有记录采用复用方式。

![Zotero 预览中选中的两条 PRISMA 文献及本地 PDF 附件](/img/open-science/v106/zotero-preview.webp)

### 核对导入后的文献库 {/* #zotero-result */}

等待 **Import complete**，检查文献、PDF 和集合数量，再点击 **Done**。打开导入的集合和附件，比较 PDF 中的标题、DOI 和发表信息：导入会沿用 Zotero 的文件关联，其他发表版本或关联错误的 PDF 仍需自己核对。

![Zotero 导入完成：两条文献、两个 PDF 和一个集合](/img/open-science/v106/zotero-complete.webp)

导入会带入元数据、标签、集合层级和来源链接，不包含 Zotero 的笔记与批注，也不会把后续修改同步回 Zotero。需要导入后来新增的条目时，再次预览并核对已有记录的匹配结果。

PDF 复制不成功时，已保存的文献记录会保留。先在 Zotero 中恢复缺失文件，再点击 **Retry PDFs**。如果预览后 Zotero 内容发生变化，应重新预览后再导入。连接错误需要检查 Zotero 版本、运行状态和本地通信开关，反复导入无法解决连接问题。

## 审核 Inbox 来源

<p className="example-label"><strong>案例演示</strong> 审核三篇 PRISMA 候选</p>

打开候选标题或 **View details**，检查 Provider、源链接、DOI 等标识符，与出版社核对年份、作者顺序、期刊。**Accept** 加入文献库，**Dismiss** 移出待审队列。批量操作前确认勾选范围。

![等待审核的三篇真实 PRISMA 候选](/img/open-science/prisma-walkthrough/04-inbox-three-papers.webp)

本例的三篇候选已逐条接受，Inbox 清空。Provider 匹配只是初始记录，不代表书目完整无误。标题中的 2020 对应声明论文的发表年份是 **2021**；两篇 2009 论文的 DOI 和作者列表不同。

## 检查和修正元数据

从 v0.33.3 起，通过 Crossref 补全元数据时会带入来源返回的摘要。补全后检查 **Abstract** 和原始记录；来源未提供摘要时，该更新不会生成摘要或取得全文。

条目 **More actions → Edit metadata** 打开当前字段。**Complete metadata** 会查询来源，与纯本地编辑不同。

若保存因标识符冲突被拒绝，重新打开当前条目，将 DOI、PMID、arXiv ID 等与原始出版物核对。不要把不同文献的标识符合在一起，也不要仅为强行保存而删掉标识符。修正目标条目后再次保存，并重新打开确认；若编辑期间另一客户端修改了条目，先与最新保存状态比较再重试。

![已保存并重新打开的机构作者字段](/img/open-science/v0.27.0/04-organization-author.webp)

| 字段/控件 | 输入与作用 |
| --- | --- |
| Reference type | 论文、综述、预印本、书籍、数据集等支持的类型 |
| Title | 必填，保留发表标题 |
| Year / Publication | 发表年份与期刊/载体，不一定等于标题中的年份 |
| Advanced settings | Volume、Issue、Pages、Publisher、Place、Edition |
| Add creator / Remove creator | 新增或移除草稿中的作者行 |
| Creator role | 按来源选择 Author、Editor 或 Translator |
| Name type → Person | 填写 Given name 和 Family name |
| Name type → Organization | 填写机构完整名称，不拆成虚构人名 |
| Add identifier | DOI、PMID、PMCID、ARXIV、ISBN、ISSN、OTHER 类型和值 |
| Preferred for DOI / ISSN 等 | 选择该类型的首选标识符；不是所有类型共用一个单选项 |
| Remove identifier | 移除草稿标识符行 |
| URL / Abstract | 来源地址与摘要 |
| Save | 保存有效更改 |
| Cancel / Close | 放弃草稿 |

<p className="example-label"><strong>案例演示</strong> 将 The PRISMA Group 保留为机构作者</p>

补充 **The PRISMA Group** 时，选择 **Add creator → Creator role: Author → Name type: Organization**，填写完整名称并 **Save**。重新打开条目，确认机构位于四位个人作者之后，再将生成引用与[出版方作者列表](https://journals.plos.org/plosmedicine/article?id=10.1371/journal.pmed.1000097)比较。

![APA 引文保留机构作者](/img/open-science/v0.27.0/05-organization-citation.webp)

v0.30.2 更正了 PubMed 作者姓名的解析，包括姓氏、名字缩写和后缀。导入或补全文献元数据后，对照来源检查作者字段及生成的引用。不要假定安装更新会自动重写文献库中已有的元数据。

## 智能集合 {/* #smart-collections */}

在 **New collection** 开启 **Smart collection**，即可按明确规则筛选文献库记录。选择 **Scope**（全部记录、某项目或某集合），填写必需的 **Inclusion criteria** 和可选的 **Exclusion criteria**，再选择证据与更新选项。与普通集合的说明不同，智能集合的说明会为模型评估提供上下文。

先配置 **Settings → Model → Classification models → Smart collections**，此功能没有默认模型。**Included**、**Needs review**、**Excluded**、**Not evaluated** 分别表示匹配、不确定、排除和未评估。打开 **Evaluation details** 并核对真实来源后，再选 **Include** 或 **Exclude**。更新会保留人工决定，直到恢复模型判断。

**Trial run (up to 20 references)** 保存结果，**Live rule preview** 只评估草稿而不保存。**Update automatically** 适用于所选范围内新增或变化的记录，默认需主动开启，并可能产生分类费用；它不会去文献库之外发现新论文。完整操作见[从检索到复核导出的筛选工作流](../workflows/screen-literature.md)。

运行时打开 **Screening process** 查看进度，使用 **Pause / Resume analysis** 暂停或继续；规则、文献或进度变化可能使原运行无法继续。**Back to results** 返回结果列表。范围中的 **Project** 和 **Collection** 标记区分来源类型，点击范围可跳转到来源；它们不表示多人共享权限。

### 结束不再需要继续的筛选 {/* #abandon-screening */}

在暂停或中断的评估旁出现 **Abandon run** 时，点击它并阅读确认框。确认放弃后，已完成结果会保留，这次运行不能再恢复；它不会删除论文或清空集合。若只是暂时离开，使用 **Pause / Resume analysis**。

若自动更新仍开启，今后新建或变更的记录仍可触发新评估；放弃一次运行不等于关闭 **Update automatically**。日常文献操作的批准规则见 [Auto 模式](approval-modes.md#library-auto)。

## 整理已接受记录

创建普通集合时，使用 **New collection** 并保持 **Smart collection** 关闭，填写必填 **Name** 与可选 **Description**，点击 **Create collection**。说明用于整理，不是 Agent Context；Cancel/Close 放弃草稿。在 All references 勾选条目，使用 **Add to collection / Add to project**。完成后勾选清空，增加另一个目标时重新选择。

详情中的项目/集合复选框显示关联。**Manage Tags** 分配标签，表格一至五星是人工标记，不是自动证据质量评估。**Clear selection** 清除选择而不改变条目。

| 表格控件 | 范围 |
| --- | --- |
| Search references | 标题、作者、期刊、标识符、摘要、笔记等书目字段 |
| Sort references | 更改显示顺序 |
| Filters | 按类型、年份、标签、全文状态等筛选 |
| Customize | 选择/重排显示列 |
| References per page | 25、50、100 行 |
| 行复选框 / Select all | 设置批量操作目标 |
| Export | 导出所选书目，不自动打包全部 PDF |

文献库总数与当前搜索、筛选结果数分别统计。批量操作前核对当前视图和选择数量，筛选结果变少不代表条目被删除。

判断条目丢失前清除搜索和筛选。关联项目/集合不会为各目标建立独立元数据副本。

## 添加并阅读全文

**Find full-text PDF** 检查适用的 Europe PMC/PMC、OpenAlex、Unpaywall、arXiv；标识符和联系方式/凭据决定适用来源。点击 **Add attachment** 前核对来源、版本标记和 URL。 若出版方拒绝下载，Open-Science 可尝试从官方开放获取镜像查找同一篇论文。拿到 PDF 后仍需核对版本。

<p className="example-label"><strong>案例演示</strong> 为 PRISMA 2020 条目补充出版社 PDF</p>

找到来源后，如果 **Add attachment** 失败，从出版社下载公开 PDF，再通过同一条目的 **Add PDF** 上传。打开附件，对照出版记录检查标题及 DOI。本例的 **Preview prisma-2020-statement.pdf** 显示了对应的 PRISMA 2020 论文：**806.1 KB、15 页**。

![成功关联的出版社 PDF](/img/open-science/prisma-walkthrough/10-publisher-pdf-preview.webp)

找到来源不等于附件已保存，附件存在不等于 Agent 已阅读全文。**Read with agent** 为后续请求提供上下文。Composer 的 `@` 可选精确条目、项目 Library 或 Collection；集合提供检索范围，不会自动装入全部全文。PDF 控件见[预览](previews.md)。

找不到公开副本时保留已核对元数据，适当使用合法获取的本地 PDF。后台查询/下载任务可提供当前条目后暂停、恢复、审核、取消；取消不撤销已完成的前面条目。

<ToolOperationGroup>
<summary>分批补全文，暂停后继续</summary>

### 分批补全文，暂停后继续

1. 在文献列表选择目标条目，打开所选项的 **More actions → Find full-text PDF**。
2. 等待检索开始。需要暂停时点击 **Pause**；当前条目处理完后才进入暂停状态。
3. 核对 **Checked** 和 **Pending** 数量，再选择 **Continue search**。关闭面板后，可从 **Background tasks → Open** 返回同一任务。
4. 检索结束后检查每条候选来源与警告，选择需要的项目，再点击 **Add selected**。
5. 下载阶段也可暂停，之后用 **Continue download** 继续。检查最终 **Added / Failed / Skipped** 状态，并重新打开成功附件。
6. 不再需要待审核任务时，在 **Background tasks** 使用 **Remove task**。移除后检查该任务已消失，并确认文献与附件仍可打开；移除任务不等于删除文献或附件。

![检索在当前条目完成后暂停，保留剩余项目](/img/open-science/priority-completion/14-literature-batch-paused.webp)

暂停的检索会保留已检查与待处理条目。继续或重新打开任务后，检查最终数量和每条结果。找到候选来源与成功附加 PDF 是两个不同结果。

![从后台任务重新打开已完成的五条检索](/img/open-science/priority-completion/15-literature-batch-resumed.webp)


</ToolOperationGroup>

<ToolOperationGroup>
<summary>有来源但无法添加 PDF</summary>

### 有来源但无法添加 PDF

若出现 **PDF could not be added**，检查来源是否要求登录、链接是否有效、文件是否超过提示的大小限制，以及当前代理/DNS。不要反复创建同一文献。

全文下载提示地址检查错误时，见[全文代理排查](troubleshooting.md#full-text-proxy)。v1.0.7 起支持通过已配置的代理处理 Fake-IP DNS，不要关闭地址检查。若已有合法取得的副本，可用 **Add files** 添加，再核对标题、DOI 和页数。


</ToolOperationGroup>

## 格式化与复制引文

进入 **More actions → Citation**，选择 **Citation style**，检查完整条目及文内形式，再用 **Copy reference / Copy in-text citation / Copy BibTeX / Copy RIS**。使用前对照原来源核对作者、年份、标点和 DOI，格式转换不会修复缺失字段。

**Manage citation styles…** 打开样式管理，内置 APA、MLA、Chicago author-date、Vancouver、IEEE、Nature、AMA、Harvard。**Preview** 显示格式样例，**Browse styles** 打开外部目录，**Import CSL** 导入本地样式。下文已验证 PLOS CSL 的导入和使用。复制与文件导出是不同操作，迁移书目时应分别检查。

<ToolOperationGroup>
<summary>导入期刊样式后核对真实引文</summary>

### 导入期刊样式后核对真实引文

<p className="example-label"><strong>案例演示</strong> 为 PRISMA 条目应用 PLOS 引文样式</p>

在 **Library → Settings → Import CSL** 选择从 [CSL 样式仓库](https://github.com/citation-style-language/styles/blob/master/plos.csl)下载的独立 `plos.csl`。本例中，**Imported styles** 由 0 变为 1，并显示 **Public Library of Science**。返回真实 PRISMA 条目的 **Citation**，在 **Citation style** 中选择该样式，核对生成的编号引文与 `[1]` 文内引用。样式预览中的示例文章不属于你的文献库，正式引用应以实际条目为准。

![导入的 PLOS 样式用于真实 PRISMA 条目](/img/open-science/v0.27.0/06-imported-csl-citation.webp)


</ToolOperationGroup>

<ToolOperationGroup>
<summary>复制引文或导出可复用记录</summary>

### 复制引文或导出可复用记录

<p className="example-label"><strong>案例演示</strong> 复制并往返导出 PRISMA 引文记录</p>

Citation 的四个复制按钮写入不同格式。粘贴到目标编辑器，检查结果后再离开面板。

| 按钮 | PRISMA 2009 的核对结果 |
| --- | --- |
| Copy reference | APA 引文保留四位个人作者、The PRISMA Group、年份和 DOI |
| Copy in-text citation | `(Moher et al., 2009)` |
| Copy BibTeX | `@article` 记录，机构作者使用额外花括号包围 |
| Copy RIS | `TY  - JOUR` 记录，含作者、题名、年份和 DOI 字段 |

![真实 PRISMA 条目的引文复制控件](/img/open-science/local-todo-batch/01-citation-copy.webp)

需要文件时，关闭 Citation，勾选表格行，选择 **Export → BibTeX** 或 **RIS**。在系统保存窗口选择位置，等待 **Saved**。导出的是书目记录，不包含 PDF 附件包。将保存的文件重新导入测试集合，选择 **Reuse existing reference** 并核对匹配数量。两份 PRISMA 导出文件均复用了已有 DOI，没有新增记录。

这里的 BibTeX 保存年份和月份，往返后为 `2009-7`；RIS 保留 `2009-07-21`，合并时应核对日期精度。普通 RIS 作者字段在其他管理器中不一定保留独立的机构类型；如需保持该区别，应检查导入后的作者编辑器。


</ToolOperationGroup>

## 将书目元数据导出为 CSV {/* #bibliography-csv */}

需要在表格中检查或分享文献清单时，可使用 CSV。它只导出书目字段，不包含附件、筛选结论和个人笔记；与引用管理软件交换记录时，可选择 BibTeX 或 RIS。

1. 打开 **Library**，进入目标项目或集合，选择需要的文献。跨页选择可能多于当前可见条目，导出前检查选中数量并排除不需要的记录。
2. 选择 **More actions → Export → CSV**。导出整个项目或集合时，使用对应的导出操作并选择 **CSV**。
3. 通过桌面保存对话框或浏览器下载流程保存，等待导出结束；取消保存不会生成文件。
4. 在表格软件中按 UTF-8 打开 CSV，核对行数与选择数量，并抽查标题、作者和标识符。空单元格表示元数据缺失，不代表已经核实该字段不存在。

16 个列名在各界面语言中都保持英文：

```text
item_id, title, authors, year, item_type, publication, volume, issue,
pages, doi, pmid, pmcid, arxiv_id, url, abstract, language
```

![文献库中与 BibTeX、RIS 并列的 CSV 导出选项](/img/open-science/v121/library-csv.webp)

## 去重与恢复条目

<p className="example-label"><strong>案例演示</strong> 合并并恢复 PRISMA 条目及其附件</p>

<ToolOperationGroup>
<summary>保留一条记录及其附件</summary>

### 保留一条记录及其附件

1. 打开 **Duplicates → Review duplicates**。检查范围是整个文献库的活跃记录，不限当前集合。
2. 在 **Keep reference** 选择身份已核对的记录，比较 DOI、作者、附件数量和添加时间。**Show all fields** 展示冲突视图中隐藏的其他字段。
3. 逐项选择冲突字段来源。例如 PRISMA 的 BibTeX 往返中，保留完整日期 `2009-07-21`，而不是 `2009-7`。空字段可从另一条记录补入。
4. 核对 **After merging** 的附件、集合和项目数量，再点击 **Merge references**；**Cancel** 保持记录分开。
5. 重新打开保留条目，检查元数据、关联和 PDF 正文。被合并的条目在 Trash 中标为 **Merged duplicate**。

![比较保留条目和冲突日期](/img/open-science/local-todo-batch/03-merge-bibtex.webp)

标题被提取为 `pmed.1000097 1..6` 的 PDF 最初没有进入重复组。核对论文后，修正标题并补入 DOI `10.1371/journal.pmed.1000097`，才出现匹配组。本例合并到已核对的书目条目后，保留了 **1 份 PDF、2 个集合关联和 1 个项目关联**；六页 PDF 可重新打开。先确认论文身份，不能只凭文件名相似就合并。

![合并后保留 PDF 和组织关联](/img/open-science/local-todo-batch/06-merged-attachment-links.webp)


</ToolOperationGroup>

<ToolOperationGroup>
<summary>恢复误移入回收站的文献</summary>

### 恢复误移入回收站的文献

行菜单 **More actions → Move to Trash** 会从活跃文献、项目和集合视图移除该条目。在 **Trash** 搜索标题或标识符，打开行菜单并选择 **Restore**。应先恢复再编辑、预览或导出：这些控件在 Trash 中被禁用。返回原项目与集合检查关联。本例的 PRISMA 条目恢复后，PDF 和三个关联均保留。

![通过回收站行菜单恢复文献](/img/open-science/local-todo-batch/07-trash-restore.webp)


</ToolOperationGroup>

<ToolOperationGroup>
<summary>永久删除不需要的重复条目</summary>

### 永久删除不需要的重复条目

在 Trash 选择 **More actions → Delete permanently**，阅读确认范围；**Cancel** 保留条目。确认后删除选中文献及元数据，不再共享的附件文件随后清理。历史输出保留，搜索索引另行过期，因此它不是安全擦除。删除前导出仍需保留的内容。

删除后检查所选记录已从 Trash 消失，保留的文献及附件仍可打开。解除集合关联、移入回收站和永久删除分别作用于不同范围。

![核对永久删除的具体范围](/img/open-science/local-todo-batch/08-reference-delete-scope.webp)


</ToolOperationGroup>

## 附件更改与并发编辑

移除附件前，阅读删除确认并核对目标文件和版本；通过可用的版本历史查看旧附件版本。删除 PDF、把文献移入 Trash、永久删除文献的范围不同，历史对话中保留的证据还可能限制文件清理。

另一客户端在编辑期间修改了集合时，过期保存可能被拒绝。重新打开最新集合，比较已保存值与本次修改，再重试。保存后的刷新或清理报错不一定表示保存失败，应先检查实际条目再重复操作。


源码：[批量导入](https://github.com/aipoch/open-science/blob/v0.27.0/src/renderer/src/pages/literature/LiteraturePdfBatchImportDialog.tsx)、[元数据编辑器](https://github.com/aipoch/open-science/blob/v0.27.0/src/renderer/src/pages/literature/LiteratureMetadataEditor.tsx)、[附件历史与删除](https://github.com/aipoch/open-science/commit/f4a82d4a)、[并发编辑](https://github.com/aipoch/open-science/commit/dbb9560a)。

## 保存 PDF 阅读笔记

在文献附件中打开 PDF，使用 **Notes & Annotations** 保存批注、页级问题和整篇笔记。同一文献库文件版本在不同项目和会话中共享这些笔记。通过全局搜索的 **Library** 结果找到笔记，再选择 **Show annotation source** 返回原文。步骤和导出方法见 [PDF 批注与文档笔记](pdf-notes.md)。

## 选择已加载页面进行批量操作 {/* #loaded-page-selection */}

使用 Library 或 Inbox 的全选复选框，选中该视图已加载的记录。选择批量操作前，核对已选数量与可见记录。勾选此框会用已加载行替换选择范围，取消勾选会清除选择。

Library 中还有更多匹配记录时，独立的 **Select all matching references** 操作可以把范围扩展到已加载页面之外。使用前先核对总数与当前筛选条件；仅勾选页面复选框不会执行这一扩展。需要重新选择时，使用 **Clear selection**。选中记录不会直接接受 Inbox 候选或导出文件，还需要选择对应操作。

<p className="example-label"><strong>案例演示</strong> 核对三篇 PRISMA 文献的候选来源</p>

1. 在 **All references** 里点 **Add → Import references**，打开 <ExampleDownload path="/examples/prisma/reading.ris">reading.ris</ExampleDownload>。核对三条记录和标识符匹配情况，点 **Import selected**。库里已有这三篇可跳过导入。
2. 点第一行，按住 Shift 点末行或其复选框，按显示顺序连续选择。按住 Ctrl 或 ⌘ 点击可单独切换一行。右键点选区，核对数量后选 **Copy** 复制标题、DOI 或格式化引文，也可选 **Export**。按一次 Esc 关闭菜单，再按一次清空选择。

   <Screenshot src="/img/open-science/v145/select.webp" alt="选中三篇文献后的右键菜单" width={1440} height={1000} windowBounds={[254, 8, 1172, 581]} href="/docs/img/open-science/v145/select.webp" linkLabel="选中三篇文献后的右键菜单" />

3. 选中这三篇，右键选择 **Find full-text PDF**。对照总数查看待审核、完成、跳过、待处理和失败的数量。图中三篇都找到了待审核的候选来源。某个来源不可用，仍可检查其他来源。添加后要打开 PDF 核对。**Retry** 只重试符合条件的失败项，重新检索用 **Search again**。

   <Screenshot src="/img/open-science/v145/batch.webp" alt="三个待审核的 PDF 候选来源" width={1440} height={1000} windowBounds={[303, 168, 834, 664]} href="/docs/img/open-science/v145/batch.webp" linkLabel="三个待审核的 PDF 候选来源" />

## 继续失败的智能集合批次 {/* #smart-collection-retry */}

智能集合评估停在失败批次时，先检查错误与剩余进度，再使用界面提供的重试操作。v0.37.0 起，重试继续失败批次并保留已完成的评估。此次重试保持范围和规则不变，完成后检查 Included、Needs review 与 Excluded 的结果。不要通过创建重复集合来恢复中断评估。

## 探索文献引用图 {/* #citation-discovery */}

1. 在 **Library** 打开论文，在 **Citation discovery** 下点 **References** 或 **Cited by**，再从 **List** 切换到 **Citation graph**，先核对原始论文标题和标识符。
2. 选择来源：**Europe PMC**、**OpenCitations · Index v2** 或 **OpenCitations · SKG-IF**。默认是 Europe PMC，不同来源的覆盖范围和可用引用关系不同。
3. 用 **All**、**References** 或 **Cited by** 筛选图中的关系。箭头由施引论文指向被引用论文。选择节点或 **Paper list** 中的条目，查看论文详情。
4. 选择 **Set as center**，围绕相关论文继续探索。**Back** 返回上一步，**Original paper** 回到最初的论文。切换图中心不会替换文献库中的原始记录。
5. 对需要保留的候选选择 **Add to Inbox**，再到 Inbox 审核接收。这一步保存候选题录，不会取得论文全文。

引用图展示的是已加载结果，不是完整的引用统计。空图或部分结果需要结合当前来源及覆盖提示理解；查询不可用时，稍后重试或选择合适的其他来源。存在引用关系，不代表一篇论文支持另一篇的具体论断。

![探索文献引用图](/img/open-science/v1.3.1/citation-graph.webp)

## 导入文件与补充材料 {/* #supplementary-materials */}

将 PDF 或支持的文献目录文件拖入文献库，检查导入结果。查找论文的附属文件时，打开详情并选择 **Find supplementary materials**。下载前核对来源、与论文的关系、文件名和许可。搜索覆盖 Figshare、DataCite 和 Europe PMC；找到来源链接或搜索为空，都不能证明已经找全补充材料。

逐个查看附件的下载进度。遇到压缩包时，选择需要解压的文件；下载完成后使用对应格式的预览打开，Word 文件也支持预览。区分正文与补充附件，重试前检查已保存的内容，只重试失败的下载。

## 检查撤稿与更正 {/* #publication-checks */}

1. 打开具有一个有效 DOI 的文献，选择 **More actions → Retractions and corrections**，再选择 **Check now**。刷新已保存结果用 **Check again**；出错后用 **Retry**。
2. 检查会将这个 DOI 发送给 Crossref。逐项阅读通知类型、来源、日期和 DOI 链接；打开通知正文后，再决定如何使用这篇论文。
3. 留意结果旁的 **Last checked**。重新打开面板显示的是之前保存的观察结果，不会自动重新查询。

**No related notices found** 只表示本次查询没有返回通知，不代表论文不受影响。Crossref 覆盖并不完整。检查不会改写文献元数据或筛选结论。刷新失败时，查看上次成功结果的日期，稍后重试。

![已保存的 Crossref 检查结果和 Last checked 时间](/img/open-science/v105/publication-check.webp)

## 标记阅读进度 {/* #reading-status */}

阅读状态由你手动维护。打开 PDF、添加附件或请 Agent 阅读，都不会自动把论文标成已读。

1. 在文献库中，如未显示状态列，通过 **Customize** 显示 **Status**。点击行内状态，或打开文献详情中的 **Reading status** 控件。
2. 选择 **Unread**、**Reading** 或 **Read**，分别表示未读、阅读中、已读。尚未保存状态的记录默认为 **Unread**。
3. 批量修改时，选中目标记录，在批量操作中选择 **Set reading status**。确认选中数量；只有需要包含当前已加载页面之外的记录时，才使用[选中全部匹配项](#loaded-page-selection)。
4. 使用 **Filters → Reading status** 筛选同一阅读阶段的论文。修改后的记录若离开当前筛选结果，清除筛选即可重新找到。

状态属于文献记录，在项目和集合视图中共用；它与智能集合的筛选结论、证据质量是不同信息。保存失败时，先检查记录的现有状态再重试。

![按 Reading status 筛选文献库](/img/open-science/v105/reading-filter.webp)

## 按自己的笔记找回论文 {/* #personal-note-search */}

1. 在完整文献库表格中打开 **Customize**，显示 **Notes** 列。
2. 在论文的 **Notes** 单元格中写下简短提醒，按 **Enter** 或离开输入框保存。
3. 在 **Search references** 中输入笔记里的独特词组。需要跨集合检索时切到 **All references**，必要时清除其他筛选条件。

<p className="example-label"><strong>案例演示</strong> 找回准备在下次组会讨论的论文</p>

给 PRISMA 2020 记录保存笔记 **Discuss at next lab meeting.** 后，搜索 **lab meeting** 就能找到它，即使标题中没有这些词。清空搜索可回到完整列表。

![通过已保存的个人笔记检索到 PRISMA 文献](/img/open-science/v106/personal-note-search.webp)

这里检索的是文献库内已保存的个人笔记，不会联网找文献、导入 Zotero 笔记，也不替代 [PDF 批注检索](pdf-notes.md)。
