---
title: "文獻庫與引用"
last_update:
  date: '2026-12-17'
---

import Screenshot from '@site/src/components/Screenshot';
import ExampleDownload from '@site/src/components/ExampleDownload';

import ToolOperationGroup from '@site/src/components/ToolOperationGroup';

# 文獻庫與引用 {/* #文献库与引用 */}

想自己找論文？開啟完整文獻庫，選取 **Add → Search databases and import**，依 [PubMed 搜尋範例](#pubmed-search)選文入庫。想讓 Agent 推薦候選文獻，可以像[組會工作流程](../workflows/journal-club.md)那樣，在對話中說明主題、年份和篩選條件，再到 **Library → Inbox** 審閱。**Search references** 只篩選庫內現有紀錄。

文獻庫是共享的本地書目。專案和集合引用其中的條目，把同一論文加入另一個集合無需複製。本章使用[核心閱讀清單](../workflows/core-reading-list.md)中的三篇真實 PRISMA 論文；工作流負責研究目標和驗收，本頁說明頁面控制元件及條目生命週期。

需要複用附件 PDF 中的圖片或表格時，按 [PDF 圖表提取](previews.md#pdf-extraction)操作。匯入後設資料或自動獲取全文字身不會完成圖表提取。

## 選擇正確檢視 {/* #选择正确视图 */}

從 Home 開啟 **Library** 會進入完整文獻庫；在專案工作區點選左側 **Library**，則在右側開啟緊湊預覽。

1. 在預覽頂部選擇 **Inbox**、**Current project**、**All references** 或已開啟的 **Collection**，再用 **Search references** 查詢已有記錄。
2. 點選 **Abstract** 閱讀摘要，使用 **Show more** 展開。**No PDF attached** 表示該條目還沒有 PDF，不能把摘要當作全文。
3. 需要篩選集合、匯入或管理記錄時，選擇 **Open in Literature**，或條目中的 **View in Literature**。

![在檢索會話旁閱讀當前專案文獻摘要](/img/open-science/v0333/library-preview.webp)

完整文獻庫的 **Back to Project / Back to Home** 返回之前的位置；其 **Settings** 開啟引用樣式設定。

| 檢視 | 內容 | 用途 |
| --- | --- | --- |
| Inbox | Agent 發現、等待稽核的候選 | 接受前核對身份和來源 |
| All references | 已接受的活躍條目 | 搜尋、編輯、整理 |
| Duplicates | 識別符號/後設資料疑似重複組 | 比較後再決定合併 |
| Trash | 已移除條目 | 恢復或明確永久刪除 |
| Project | 與專案關聯的文獻 | 保持研究問題相關範圍 |
| Collection | 主題分組，可巢狀 | 跨專案複用閱讀集合 |

![真實 PRISMA 集合中的三篇論文](/img/open-science/guides-walkthrough/51-library-collection.webp)

### 將文獻加入會話草稿 {/* #add-reference-to-chat */}

在工作區 **Library** 預覽中點選文獻的 **Add to chat**，將引用放入當前會話的輸入框。透過旁邊的 **Choose another conversation** 可按標題或編號搜尋其他會話，或選擇新建會話。檢查目標專案和會話後，再補充問題並自行傳送；**Add to chat 不會自動傳送訊息**。

需要一次選擇多篇時，先開啟 **Batch actions**，勾選所需記錄，核對 Selected 數量後使用批次 **Add to chat**。**Clear selection** 清空本次選擇，**Done** 退出批次模式。批次開關屬於工作區緊湊預覽；完整文獻庫仍使用自己的表格選擇控制元件。

![把已有論文引用放入會話草稿，等待使用者輸入問題併傳送](/img/open-science/v0340/library-add-to-draft.webp)

**Reference details** 檢視後設資料和附件；**View in Literature** 開啟完整文獻庫記錄。加入引用不會自動下載全文；**No PDF attached** 的記錄仍只有現有後設資料和摘要等內容。

### 在會話旁稽核候選文獻 {/* #workspace-inbox */}

1. 開啟工作區 **Library → Inbox**，或點選代理儲存文獻卡片上的 **Open Inbox**。稽核佇列會在會話旁開啟，無需離開對話。
2. 先檢視 **All projects** 和 **Pending review**：此佇列包含所有專案的待審候選。用 **Search references** 縮小已有候選範圍，接受前檢查標題、DOI、來源和建議歸屬。
3. 核對後選擇 **Accept**；不需要的候選選擇 **Dismiss**。**Undo** 可把剛忽略的候選恢復到待審佇列，不會撤銷已接受的記錄。
4. 多篇一起處理時，開啟 **Batch actions**，明確勾選當前頁的記錄，核對 **Selected** 數量後點選 **Accept**。選擇只針對當前頁；更換查詢或頁碼會清空選擇。更換一組記錄前可用 **Clear selection** 或 **Done**。
5. 在 **Current project** 或 **All references** 檢查已接受記錄。接受只儲存書目資訊，不會取得缺失的 PDF。需要完整管理檢視或先前忽略的記錄時，選擇 **Open in Literature**。

<p className="example-label"><strong>案例演示</strong> 稽核兩篇 PRISMA 候選文獻</p>

下面的會話透過 Codex 查詢 PRISMA 2020 和 2009 宣告，將兩篇後設資料儲存到 Inbox。核對 DOI 後，先忽略一篇，再用 **Undo** 恢復；佇列從兩篇變為一篇後重新回到兩篇。

![在會話旁檢視兩篇待審候選及 Accept、Dismiss 操作](/img/open-science/v0341/inbox-review.webp)

開啟 **Batch actions** 並勾選兩篇，確認 **Selected: 2** 後點選 **Accept**。

![明確勾選兩篇候選後顯示 Selected: 2](/img/open-science/v0341/inbox-batch.webp)

Inbox 隨後顯示 **Inbox is clear**；切換到 **Current project** 可見 **2 references**，兩篇均為 **No PDF attached**。PRISMA 2020 宣告的實際發表年為 **2021**。

![接受後的兩篇專案文獻，仍未附加 PDF](/img/open-science/v0341/inbox-accepted.webp)

### 顯示期刊資料 {/* #journal-attributes */}

**Library → Journals** 可匯入帶來源及年份的期刊資料集，並在文獻詳情和列表中顯示匹配屬性。完整操作、示例 CSV 和截圖見[期刊資料集與文獻屬性](journal-datasets.md)。

## 與團隊分享文獻 {/* #team-literature */}

1. 在桌面版[登入團隊帳號](providers.md#lab-account)。在文獻庫開啟 **Team → All team literature**，可新增或編輯文獻，用多層集合整理條目。
2. 選取個人文獻，按 **Share to team library**。識別碼相符時，選 **Fill missing fields** 補齊空欄位。若是不同文獻，選 **Keep separate**。逐項核對衝突後再考慮 **Overwrite with my changes**。

團隊成員都能下載共享資料。中繼資料、清理過的來源連結和勾選的 PDF、補充資料、AI 概覽會上傳至團隊伺服器。PDF 原樣上傳，先檢查內嵌註記。閱讀狀態、評分、私人筆記和 Open-Science 註記保留在本機。

用 **Save to personal library** 儲存個人副本，或用 **Link to project** 連結本機專案。補齊書目後，用 **Sync local bibliographic details** 回傳至相符條目。誤刪可到 **Team trash** 還原，永久刪除會影響所有成員。

[團隊期刊資料集與引文樣式](journal-datasets.md#team-styles)

## 新增或匯入條目 {/* #添加或导入条目 */}

點選 **Add** 選擇來源。選擇一份 PDF 進入後設資料編輯器，選擇多份則開啟 **Import PDFs**。

| 入口 | 輸入 | 儲存前檢查 |
| --- | --- | --- |
| Add reference | 書目字段或 DOI、PMID 等標識符 | v1.2.0 允許提供標識符時不填標題；引用前檢查生成的標題並補全元數據 |
| Import PDFs | 一份或多份本地 PDF | 對照每篇論文檢查提取的後設資料；多檔案走下面的批次流程 |
| Import references | BibTeX、RIS、NBIB | 有效/無效記錄、目標和識別符號匹配 |
| Import from Zotero | 本機 Zotero 10+ 文獻庫或集合 | 覈對匹配、集合範圍與本地 PDF，見 [Zotero 導入](#zotero-import) |
| Search databases and import | 關鍵字或 PubMed 檢索式 | [PubMed 搜尋](#pubmed-search) |

### 搜尋 PubMed 並匯入文獻 {/* #pubmed-search */}

<p className="example-label"><strong>案例示範</strong> 建立 PRISMA 閱讀清單</p>

1. 開啟 **Library**，用 **Collections** 旁的 **New collection** 建立 **PRISMA reading list**。進入 **All references → Add → Search databases and import**。手邊沒有論文檔案時，直接用關鍵字就能開始。

   <Screenshot src="/img/open-science/v143/menu.webp" alt="Add 選單中的資料庫搜尋入口" width={1440} height={1000} windowBounds={[787, 46, 312, 360]} href="/docs/img/open-science/v143/menu.webp" linkLabel="Add 選單中的資料庫搜尋入口" />

2. 選取 **PubMed**，輸入下方檢索式並按 **Search**。展開 **Abstract**，區分 [Page 等（2021）](https://pubmed.ncbi.nlm.nih.gov/33782057/)的主聲明和 [Akl 等（2024）](https://pubmed.ncbi.nlm.nih.gov/39562017/)針對持續更新型系統性回顧的擴充。結果會隨時間變動，請核對期刊和年份。

   `PRISMA 2020 statement[Title] AND BMJ[Journal]`

3. 勾選這兩篇，翻頁時選擇會保留。在 **Import to** 選取 **PRISMA reading list**，按 **Import 2 references**。看到兩筆紀錄都顯示 **Already in this collection** 後，關閉視窗並開啟集合。

<Screenshot src="/img/open-science/v143/abstract.webp" alt="選取兩筆 BMJ 紀錄並指定 PRISMA 集合" width={1440} height={1000} windowBounds={[350, 50, 740, 900]} href="/docs/img/open-science/v143/abstract.webp" linkLabel="選取兩筆 BMJ 紀錄並指定 PRISMA 集合" />

本例兩筆紀錄的 **Attachment** 都是空白。如需全文，另用 **Find full-text PDF**。已入庫的文獻可直接按 **Add to this collection** 加入集合。標有 **In Trash** 的文獻需先還原。若識別碼衝突，先核對原文。

<Screenshot src="/img/open-science/v143/collection.webp" alt="集合中的兩筆文獻紀錄，Attachment 欄皆空白" width={1440} height={1000} windowBounds={[248, 18, 1183, 342]} href="/docs/img/open-science/v143/collection.webp" linkLabel="集合中的兩筆文獻紀錄，Attachment 欄皆空白" />

<ToolOperationGroup>
<summary>匯入一批選定的 PDF</summary>

### 匯入一批選定的 PDF {/* #导入一批选定的-pdf */}

1. 選擇本次閱讀集合需要的 PDF，等待後設資料提取。應用可透過識別出的 DOI 補全書目欄位，仍需與論文核對。
2. 確認 **Import to** 顯示的是預期目標；目標來自啟動匯入時所在的文獻庫檢視，在 **When identifiers match** 選擇下表中的處理方式。
3. 使用單項核取方塊或 **Select all** 選擇本批檔案；**Show more** 顯示更多已列出的檔案。
4. 點選 **Import selected**，檢查總進度與每個檔案的狀態；失敗檔案不算匯入完成。
5. 需要停止時點選 **Stop**，等待 **Stopping…** 結束。已經提交的條目保留，正在提交的操作可能先完成。
6. 停止後，選擇仍為 Ready 的檔案，點選 **Import selected** 繼續。如果失敗後顯示 **Retry unfinished**，用它重試未完成項。尤其在 PDF 上傳中斷後，先檢查保留下來的條目，再決定是否重新發起匯入。
7. 對話方塊提供 **Done / Close** 後退出，開啟目標位置核對條目和 PDF。匯入前的 **Cancel** 放棄準備。

| 識別符號匹配策略 | 結果 |
| --- | --- |
| Reuse existing reference | 複用匹配記錄，不重複建立書目 |
| Keep as separate reference | 保留獨立記錄，之後再比較和去重 |
| Fill empty fields | 補空欄位，保留已有及衝突值 |

批次狀態包括 **Pending、Reading…、Ready、Importing…、Completed、Failed、Skipped**。選中檔案、後設資料準備就緒和匯入完成是不同階段。若顯示 **PDF upload cancelled. The reference was kept.**，檢查保留條目的附件；取消上傳沒有刪除書目條目。

![選擇兩份真實 PRISMA PDF 並核對匹配策略](/img/open-science/v0.27.0/02-pdf-batch-ready.webp)

選擇 **Reuse existing reference** 時，如果 PDF 提取的標題或 DOI 未匹配，仍可能建立獨立條目。匯入後逐篇開啟，核對標題和 DOI；修正身份後再[合併重複條目](#去重与恢复条目)。**Completed** 表示匯入完成，不代表識別準確。

![兩份 PDF 的實際匯入結果](/img/open-science/v0.27.0/03-pdf-batch-completed.webp)


</ToolOperationGroup>

<ToolOperationGroup>
<summary>停止批次匯入並保留已完成項</summary>

### 停止批次匯入並保留已完成項 {/* #停止批量导入并保留已完成项 */}

**Stop** 允許當前條目先完成。逐行檢查狀態：**Completed** 條目保留且不能再次勾選；選擇剩餘 **Ready** 行，再用 **Import selected** 繼續。失敗後若出現 **Retry unfinished**，先處理所報原因，再重試並檢查已完成記錄沒有重複匯入。

![停止 PDF 匯入後保留已完成行](/img/open-science/local-todo-batch/09-pdf-import-stopped.webp)

出現 **The reference was kept. Retry to finish adding its PDF.** 時，文獻條目已儲存，附件尚未完成。確認原 PDF 仍在選取的位置、可以開啟，再點選 **Retry unfinished**。重試會繼續處理未完成行；完成後回到原集合，開啟 PDF 檢查內容。若提示結果無法確認，先檢查文獻庫，再決定是否重新匯入。


</ToolOperationGroup>

<ToolOperationGroup>
<summary>從其他文獻管理器遷入書目</summary>

### 從其他文獻管理器遷入書目 {/* #从其他文献管理器迁入书目 */}

<p className="example-label"><strong>案例演示</strong> 用三種匹配策略匯入 PRISMA 書目</p>

先開啟目標集合，再選擇 **Import references** 和 `.bib`、`.ris` 或 `.nbib` 檔案。預覽顯示識別格式、目標位置、新增／已有／跳過數量和匹配條目。展開 **View details**，核對題名與作者後再匯入。書目匯入不會下載 PDF。

| 策略 | PRISMA 宣告的實測結果 |
| --- | --- |
| Keep as separate reference | BibTeX 新建一條記錄，Duplicates 隨後出現一個 DOI 匹配組 |
| Reuse existing reference | RIS 複用一條記錄，新增、跳過、失敗均為零 |
| Fill empty fields | [PubMed NBIB 記錄](https://pubmed.ncbi.nlm.nih.gov/19621072/)補入 PMID `19621072` 和 PMCID `PMC2707599`，原題名與五個作者條目保留 |

點選 **Import selected**，等待 **Import complete**，核對 Created／Reused／Skipped／Failed 後選擇 **Done**。重新開啟條目檢查欄位，匯入數量不能證明後設資料準確。補空欄位可以增加識別符號和期刊縮寫，同時保留完整期刊名。

![明確選擇重複策略的 BibTeX 匯入](/img/open-science/local-todo-batch/02-bibtex-import.webp)

![透過 NBIB 補充缺少的書目欄位](/img/open-science/local-todo-batch/05-nbib-fill-fields.webp)


</ToolOperationGroup>

## 從編號或鏈接添加文獻 {/* #doi-link-import */}

用 **View examples** 查看 DOI 連結、DOI、arXiv ID、PMID 和 PMCID 的格式。查詢時逐列查看狀態，按 **Retry** 只重試該列。匯入前在審核頁篩選衝突和無效紀錄。 先看哪個來源回報問題。Crossref 找不到相符紀錄時檢查 DOI。逾時或受限時，稍後只重試這一列。


1. **Library → All references → Add → Add from identifiers or links**
2. 每行填寫一個編號或鏈接，支持 DOI、doi.org 鏈接、arXiv ID 或摘要/PDF 鏈接、PMID、PMCID，以及官方 PubMed/PMC 論文鏈接。PubMed 編號建議明確寫成 `PMID: 19621072`。此入口不接受普通出版商頁面 URL。
3. 選擇 **Find references**。每批最多 **100 個非空行**，按去重前的輸入行數計算；更長的清單應分批處理。查找時會規範化編號，併合並指向同一文獻的等價輸入。
4. 多條輸入時，檢查查找結果，選擇 **Review references**。修正失敗條目或將其排除，失敗的查找尚未保存。在 **Import references** 中核對所選文獻和 **When identifiers match**，再點擊 **Import selected**。
5. 只有一條輸入時，進入 **Review reference details**，檢查或編輯元數據，選擇重複記錄處理方式，最後點擊 **Save**。
6. 查看 **Import complete** 的 Created/Reused/Skipped/Failed 數量，再重新打開文獻覈對。**Reuse existing reference** 保留已有元數據；選擇其他策略前應先比較記錄。全文需另用 **Find full-text PDF** 或 **Add files** 獲取。

<p className="example-label"><strong>案例演示</strong> 導入兩篇 PRISMA 聲明，避免重複建檔</p>

粘貼以下三行：

```text
10.1136/bmj.n71
https://doi.org/10.1136/bmj.n71
PMID: 19621072
```

<Screenshot src="/img/open-science/v108/batch-input.webp" alt="批量導入窗口中的 DOI 與 PubMed 混合輸入" width={1280} height={720} windowBounds={[320, 206, 640, 310]} href="/docs/img/open-science/v108/batch-input.webp" linkLabel="批量導入窗口中的 DOI 與 PubMed 混合輸入" />

DOI 和 DOI 鏈接指向同一篇論文，因此查找後得到兩條文獻：BMJ 的 PRISMA 2020 聲明，以及 PLoS Medicine 的 PRISMA 2009 聲明。在審覈窗口覈對標題和編號。

<Screenshot src="/img/open-science/v108/batch-review.webp" alt="審覈兩篇 PRISMA 文獻，並選擇已有記錄的處理方式" width={1280} height={720} windowBounds={[270, 16, 740, 688]} href="/docs/img/open-science/v108/batch-review.webp" linkLabel="審覈兩篇 PRISMA 文獻，並選擇已有記錄的處理方式" />

本例文獻庫中已有這兩條記錄。選擇 **Reuse existing reference** 後，結果爲 **0 Created、2 Reused、0 Skipped、0 Failed**，沒有產生額外副本。新文獻庫會創建所選記錄，數量會與本例不同。

<Screenshot src="/img/open-science/v108/batch-complete.webp" alt="導入完成後複用兩條已有文獻" width={1280} height={720} windowBounds={[270, 124, 740, 474]} href="/docs/img/open-science/v108/batch-complete.webp" linkLabel="導入完成後複用兩條已有文獻" />

帶版本號的 arXiv 鏈接返回當前元數據，可能與舊 PDF 版本不同，應覈對後來附加的 PDF。編號無法識別時，修正後重試，或使用書目文件導入。查到元數據不代表已取得全文。

## 生成論文概覽 {/* #study-overview */}

1. 在 **Settings → Model** 配置可用的 **Main model**，並檢查提供方連接。打開包含摘要或可讀取 PDF 附件的文獻。
2. 在詳情中找到 **Paper overview**，選擇 **Generate overview**，生成期間保持詳情打開。
3. 使用結果前先看來源標籤：**Based on abstract**、**Based on full text** 或 **Based on selected passages**。五個部分分別是 **Research question**（研究問題）、**Study population**（研究對象）、**Research methods**（研究方法）、**Main findings**（主要發現）和 **Study limitations**（研究侷限）。來源沒有提供的信息會標爲 **Not reported in the available source**。
4. 重要論斷、數值和侷限應回到原文覈對。基於摘要的概覽不能作爲已經閱讀全文的證據。
5. 重新打開文獻可查看已保存的概覽；來源變化或需要重新生成時，使用 **Regenerate**。結果使用當前界面語言，切換語言或修改來源後可能需要重新生成。

提示缺少來源時，補充摘要或可讀取的 PDF。瀏覽器中的較長請求可能先顯示失敗，概覽隨後才儲存完成。先稍等，再關閉並重新打開文獻檢查結果，避免立即重複生成。如果仍無結果，檢查主模型和提供方登入，再重新生成。已儲存但無法讀取的 PDF 不能作為可用的全文證據。

<p className="example-label"><strong>案例演示</strong> 從摘要了解一篇單原子催化論文</p>

透過 **Add from identifiers or links** 添加 DOI `10.1038/s41467-018-08136-3`。打開 **Non defect-stabilized thermally stable single-atom catalyst**，核對 **Abstract**，再選擇 **Generate overview**。本例使用 Codex 的 `gpt-6-astra`，沒有附加 PDF。

<Screenshot src="/img/open-science/v108/study-overview.webp" alt="已儲存的英文論文概覽：五項內容、基於摘要的來源標籤和 Codex 模型" width={2082} height={1239} windowBounds={[661, 200, 760, 664]} href="/docs/img/open-science/v108/study-overview.webp" linkLabel="已儲存的英文論文概覽：五項內容、基於摘要的來源標籤和 Codex 模型" />

儲存的結果標註為 **Based on abstract**。**Study limitations** 顯示 **Not reported in the available source**，表示這份摘要沒有說明研究局限，並不代表研究沒有局限。關閉並重新打開文獻，即可查看已儲存的概覽，無需再次生成。


## 用思維導圖閱讀論文概覽 {/* #overview-mind-map */}

1. 打開已保存的 **Paper overview**，或根據文獻的摘要／可讀全文生成概覽。先確認 **Based on abstract**、**Based on full text** 或 **Based on selected passages** 的來源範圍。
2. 從 **Text** 切換到 **Mind map**，複用同一份概覽，不會新增模型請求。五類分別是 **Research question**、**Study population**、**Research methods**、**Main findings** 和 **Study limitations**。
3. 選擇類別或論文主題節點，閱讀引用原文及來源標記，再回到原摘要或對應 PDF 頁覈查。沒有報告某項信息，不代表研究得到了否定結果。 面板較窄時，說明會出現在所選主題正下方。用鍵盤切換焦點時，畫面會自動捲動到對應節點。
4. 使用縮放控件查看導圖；點 **Export full overview as SVG** 保存完整概覽，再打開 SVG 檢查文字和來源。

較早保存的概覽可能沒有論文主題節點數據。需要重新生成導圖內容時使用 **Regenerate**，這會使用所選模型；僅切換視圖或導出已保存概覽不會重新生成。

下圖為同一篇 Lang 論文附加 PDF 後的概覽，來源標籤為 **Based on selected passages**。目前節點引用摘要，其他節點可能引用 PDF 頁；應逐項查看來源標記。

<Screenshot src="/img/open-science/v141/overview-mind-map.webp" alt="論文概覽心智圖、主題引用與來源標記" width={1440} height={1000} windowBounds={[340, 80, 760, 840]} href="/docs/img/open-science/v141/overview-mind-map.webp" linkLabel="論文概覽心智圖、主題引用與來源標記" />

## 批量生成論文概覽 {/* #batch-overviews */}

1. 在文獻庫選擇 **一至五篇文獻**，確保有摘要或可讀取的全文。先配置 Main，概覽生成使用該主模型。
2. 選擇 **More actions → Generate overviews**，在 **Batch overviews** 查看進度。逐行檢查結果，不只看完成數量。
3. 需要暫停時選擇 **Pause**，等待正在進行的請求結束；已保存的批次會保留完成結果。
4. 中斷後重新打開 **Batch overviews**，選擇 **Continue remaining**；修復具體問題後，可選擇 **Retry failed overviews**。已經完成的概覽會保留。
5. 對已保存的條目打開 **View details**，檢查來源標籤，並將重要論斷與原文覈對。摘要概覽完成不等於已經閱讀全文。

批次推進時保持文獻庫視圖打開。關閉視圖後不再安排後續項目，返回時仍可繼續已保存的進度。條目缺少可用證據時，先補充摘要或可讀取的 PDF 再重試；來源變化後可能需要重新生成概覽。

![批量概覽完成狀態與基於摘要的論文概覽](/img/open-science/v120/batch-overviews.webp)

## 從 Zotero 導入 {/* #zotero-import */}

在運行 Open-Science 服務的同一臺電腦上打開 **Zotero 10 或更高版本**。進入 Zotero 的 **Settings → Advanced**，啓用 **Allow other applications on this computer to communicate with Zotero**，並保持 Zotero 運行。這種本地導入不需要 Zotero 賬號或雲端 API Key；如果通過另一臺設備的瀏覽器訪問 Open-Science，那臺設備上的 Zotero 不是導入源。

### 預覽並選擇條目 {/* #zotero-preview */}

1. 打開 **Library → All references → Add → Import from Zotero**。
2. 選擇 **All references** 或一個集合。選中父集合會包含其子集合，可用 **Search collections** 篩選列表。
3. 需要複製本機已有的 PDF 時，保留 **Copy local PDF attachments**。若附件僅存於雲端，先在 Zotero 中打開並下載；只導入元數據時取消勾選。
4. 點擊 **Preview Zotero library**，覈對標題、作者、日期和標識。**New reference** 與 **Reuse existing** 表示擬採用的處理方式；遇到 **Needs review** 或 **Identifier conflict**，先展開覈對再選擇。
5. 已匹配的記錄可在 **When identifiers match** 中選擇複用、補空字段或保留獨立記錄。複用會保留已有元數據，不要僅憑某個字段相同就合併不同論文。
6. 覈對選中數量，點擊 **Import N references**。大文獻庫可按集合分批，每批不超過 1,000 條。選中的空集合可以通過 **Import collections** 導入。

<p className="example-label"><strong>案例演示</strong> 導入兩條 PRISMA 文獻及其本地 PDF</p>

下圖預覽包含一條新記錄，以及一條需要比較元數據的已有記錄。覈對匹配後選中兩條，已有記錄採用複用方式。

![Zotero 預覽中選中的兩條 PRISMA 文獻及本地 PDF 附件](/img/open-science/v106/zotero-preview.webp)

### 覈對導入後的文獻庫 {/* #zotero-result */}

等待 **Import complete**，檢查文獻、PDF 和集合數量，再點擊 **Done**。打開導入的集合和附件，比較 PDF 中的標題、DOI 和發表信息：導入會沿用 Zotero 的文件關聯，其他發表版本或關聯錯誤的 PDF 仍需自己覈對。

![Zotero 導入完成：兩條文獻、兩個 PDF 和一個集合](/img/open-science/v106/zotero-complete.webp)

導入會帶入元數據、標籤、集合層級和來源鏈接，不包含 Zotero 的筆記與批註，也不會把後續修改同步回 Zotero。需要導入後來新增的條目時，再次預覽並覈對已有記錄的匹配結果。

PDF 複製不成功時，已保存的文獻記錄會保留。先在 Zotero 中恢復缺失文件，再點擊 **Retry PDFs**。如果預覽後 Zotero 內容發生變化，應重新預覽後再導入。連接錯誤需要檢查 Zotero 版本、運行狀態和本地通信開關，反覆導入無法解決連接問題。

## 稽核 Inbox 來源 {/* #审核-inbox-来源 */}

<p className="example-label"><strong>案例演示</strong> 稽核三篇 PRISMA 候選</p>

開啟候選標題或 **View details**，檢查 Provider、源連結、DOI 等識別符號，與出版社核對年份、作者順序、期刊。**Accept** 加入文獻庫，**Dismiss** 移出待審佇列。批次操作前確認勾選範圍。

![等待稽核的三篇真實 PRISMA 候選](/img/open-science/prisma-walkthrough/04-inbox-three-papers.webp)

本例的三篇候選已逐條接受，Inbox 清空。Provider 匹配只是初始記錄，不代表書目完整無誤。標題中的 2020 對應宣告論文的發表年份是 **2021**；兩篇 2009 論文的 DOI 和作者列表不同。

## 檢查和修正後設資料 {/* #检查和修正元数据 */}

從 v0.33.3 起，透過 Crossref 補全後設資料時會帶入來源返回的摘要。補全後檢查 **Abstract** 和原始記錄；來源未提供摘要時，該更新不會生成摘要或取得全文。

條目 **More actions → Edit metadata** 開啟當前欄位。**Complete metadata** 會查詢來源，與純本地編輯不同。

若儲存因識別符號衝突被拒絕，重新開啟當前條目，將 DOI、PMID、arXiv ID 等與原始出版物核對。不要把不同文獻的識別符號合在一起，也不要僅為強行儲存而刪掉識別符號。修正目標條目後再次儲存，並重新開啟確認；若編輯期間另一客戶端修改了條目，先與最新儲存狀態比較再重試。

![已儲存並重新開啟的機構作者欄位](/img/open-science/v0.27.0/04-organization-author.webp)

| 欄位/控制元件 | 輸入與作用 |
| --- | --- |
| Reference type | 論文、綜述、預印本、書籍、資料集等支援的型別 |
| Title | 必填，保留髮表標題 |
| Year / Publication | 發表年份與期刊/載體，不一定等於標題中的年份 |
| Advanced settings | Volume、Issue、Pages、Publisher、Place、Edition |
| Add creator / Remove creator | 新增或移除草稿中的作者行 |
| Creator role | 按來源選擇 Author、Editor 或 Translator |
| Name type → Person | 填寫 Given name 和 Family name |
| Name type → Organization | 填寫機構完整名稱，不拆成虛構人名 |
| Add identifier | DOI、PMID、PMCID、ARXIV、ISBN、ISSN、OTHER 型別和值 |
| Preferred for DOI / ISSN 等 | 選擇該型別的首選識別符號；不是所有型別共用一個單選項 |
| Remove identifier | 移除草稿識別符號行 |
| URL / Abstract | 來源地址與摘要 |
| Save | 儲存有效更改 |
| Cancel / Close | 放棄草稿 |

<p className="example-label"><strong>案例演示</strong> 將 The PRISMA Group 保留為機構作者</p>

補充 **The PRISMA Group** 時，選擇 **Add creator → Creator role: Author → Name type: Organization**，填寫完整名稱並 **Save**。重新開啟條目，確認機構位於四位個人作者之後，再將生成引用與[出版方作者列表](https://journals.plos.org/plosmedicine/article?id=10.1371/journal.pmed.1000097)比較。

![APA 引文保留機構作者](/img/open-science/v0.27.0/05-organization-citation.webp)

v0.30.2 更正了 PubMed 作者姓名的解析，包括姓氏、名字縮寫和字尾。匯入或補全文獻後設資料後，對照來源檢查作者欄位及生成的引用。不要假定安裝更新會自動重寫文獻庫中已有的後設資料。

## 智慧集合 {/* #smart-collections */}

在 **New collection** 開啟 **Smart collection**，即可按明確規則篩選文獻庫記錄。選擇 **Scope**（全部記錄、某專案或某集合），填寫必需的 **Inclusion criteria** 和可選的 **Exclusion criteria**，再選擇證據與更新選項。與普通集合的說明不同，智慧集合的說明會為模型評估提供上下文。

先配置 **Settings → Model → Classification models → Smart collections**，此功能沒有預設模型。**Included**、**Needs review**、**Excluded**、**Not evaluated** 分別表示匹配、不確定、排除和未評估。開啟 **Evaluation details** 並核對真實來源後，再選 **Include** 或 **Exclude**。更新會保留人工決定，直到恢復模型判斷。

**Trial run (up to 20 references)** 儲存結果，**Live rule preview** 只評估草稿而不儲存。**Update automatically** 適用於所選範圍內新增或變化的記錄，預設需主動開啟，並可能產生分類費用；它不會去文獻庫之外發現新論文。完整操作見[從檢索到複核匯出的篩選工作流](../workflows/screen-literature.md)。

執行時開啟 **Screening process** 檢視進度，使用 **Pause / Resume analysis** 暫停或繼續；規則、文獻或進度變化可能使原執行無法繼續。**Back to results** 返回結果列表。範圍中的 **Project** 和 **Collection** 標記區分來源型別，點選範圍可跳轉到來源；它們不表示多人共享權限。

### 結束不再需要繼續的篩選 {/* #abandon-screening */}

在暫停或中斷的評估旁出現 **Abandon run** 時，點選它並閱讀確認框。確認放棄後，已完成結果會保留，這次執行不能再恢復；它不會刪除論文或清空集合。若只是暫時離開，使用 **Pause / Resume analysis**。

若自動更新仍開啟，今後新建或變更的記錄仍可觸發新評估；放棄一次執行不等於關閉 **Update automatically**。日常文獻操作的批准規則見 [Auto 模式](approval-modes.md#library-auto)。

## 整理已接受記錄 {/* #整理已接受记录 */}

建立普通集合時，使用 **New collection** 並保持 **Smart collection** 關閉，填寫必填 **Name** 與可選 **Description**，點選 **Create collection**。說明用於整理，不是 Agent Context；Cancel/Close 放棄草稿。在 All references 勾選條目，使用 **Add to collection / Add to project**。完成後勾選清空，增加另一個目標時重新選擇。

詳情中的專案/集合核取方塊顯示關聯。**Manage Tags** 分配標籤，表格一至五星是人工標記，不是自動證據質量評估。**Clear selection** 清除選擇而不改變條目。

| 表格控制元件 | 範圍 |
| --- | --- |
| Search references | 標題、作者、期刊、識別符號、摘要、筆記等書目欄位 |
| Sort references | 更改顯示順序 |
| Filters | 按型別、年份、標籤、全文狀態等篩選 |
| Customize | 選擇/重排顯示列 |
| References per page | 25、50、100 行 |
| 行復選框 / Select all | 設定批次操作目標 |
| Export | 匯出所選書目，不自動打包全部 PDF |

文獻庫總數與當前搜尋、篩選結果數分別統計。批次操作前核對當前檢視和選擇數量，篩選結果變少不代表條目被刪除。

判斷條目丟失前清除搜尋和篩選。關聯專案/集合不會為各目標建立獨立後設資料副本。

## 新增並閱讀全文 {/* #添加并阅读全文 */}

**Find full-text PDF** 檢查適用的 Europe PMC/PMC、OpenAlex、Unpaywall、arXiv；識別符號和聯絡方式/憑據決定適用來源。點選 **Add attachment** 前核對來源、版本標記和 URL。 若出版方拒絕下載，Open-Science 可嘗試從官方開放取用鏡像尋找同一篇論文。取得 PDF 後仍需核對版本。

<p className="example-label"><strong>案例演示</strong> 為 PRISMA 2020 條目補充出版社 PDF</p>

找到來源後，如果 **Add attachment** 失敗，從出版社下載公開 PDF，再透過同一條目的 **Add PDF** 上傳。開啟附件，對照出版記錄檢查標題及 DOI。本例的 **Preview prisma-2020-statement.pdf** 顯示了對應的 PRISMA 2020 論文：**806.1 KB、15 頁**。

![成功關聯的出版社 PDF](/img/open-science/prisma-walkthrough/10-publisher-pdf-preview.webp)

找到來源不等於附件已儲存，附件存在不等於 Agent 已閱讀全文。**Read with agent** 為後續請求提供上下文。Composer 的 `@` 可選精確條目、專案 Library 或 Collection；集合提供檢索範圍，不會自動裝入全部全文。PDF 控制元件見[預覽](previews.md)。

找不到公開副本時保留已核對後設資料，適當使用合法獲取的本地 PDF。後臺查詢/下載任務可提供當前條目後暫停、恢復、稽核、取消；取消不撤銷已完成的前麵條目。

<ToolOperationGroup>
<summary>分批補全文，暫停後繼續</summary>

### 分批補全文，暫停後繼續 {/* #分批补全文暂停后继续 */}

1. 在文獻列表選擇目標條目，開啟所選項的 **More actions → Find full-text PDF**。
2. 等待檢索開始。需要暫停時點選 **Pause**；當前條目處理完後才進入暫停狀態。
3. 核對 **Checked** 和 **Pending** 數量，再選擇 **Continue search**。關閉面板後，可從 **Background tasks → Open** 返回同一任務。
4. 檢索結束後檢查每條候選來源與警告，選擇需要的專案，再點選 **Add selected**。
5. 下載階段也可暫停，之後用 **Continue download** 繼續。檢查最終 **Added / Failed / Skipped** 狀態，並重新開啟成功附件。
6. 不再需要待稽核任務時，在 **Background tasks** 使用 **Remove task**。移除後檢查該任務已消失，並確認文獻與附件仍可開啟；移除任務不等於刪除文獻或附件。

![檢索在當前條目完成後暫停，保留剩餘專案](/img/open-science/priority-completion/14-literature-batch-paused.webp)

暫停的檢索會保留已檢查與待處理條目。繼續或重新開啟任務後，檢查最終數量和每條結果。找到候選來源與成功附加 PDF 是兩個不同結果。

![從後臺任務重新開啟已完成的五條檢索](/img/open-science/priority-completion/15-literature-batch-resumed.webp)


</ToolOperationGroup>

<ToolOperationGroup>
<summary>有來源但無法新增 PDF</summary>

### 有來源但無法新增 PDF {/* #有来源但无法添加-pdf */}

若出現 **PDF could not be added**，檢查來源是否要求登入、連結是否有效、檔案是否超過提示的大小限制，以及當前代理/DNS。不要反覆建立同一文獻。

全文下載提示位址檢查錯誤時，見[全文代理排查](troubleshooting.md#full-text-proxy)。v1.0.7 起支援透過已設定的代理處理 Fake-IP DNS，不要關閉位址檢查。若已有合法取得的副本，可用 **Add files** 新增，再核對標題、DOI 和頁數。


</ToolOperationGroup>

## 格式化與複製引文 {/* #格式化与复制引文 */}

進入 **More actions → Citation**，選擇 **Citation style**，檢查完整條目及文內形式，再用 **Copy reference / Copy in-text citation / Copy BibTeX / Copy RIS**。使用前對照原來源核對作者、年份、標點和 DOI，格式轉換不會修復缺失欄位。

**Manage citation styles…** 開啟樣式管理，內建 APA、MLA、Chicago author-date、Vancouver、IEEE、Nature、AMA、Harvard。**Preview** 顯示格式樣例，**Browse styles** 開啟外部目錄，**Import CSL** 匯入本地樣式。下文已驗證 PLOS CSL 的匯入和使用。複製與檔案匯出是不同操作，遷移書目時應分別檢查。

<ToolOperationGroup>
<summary>匯入期刊樣式後核對真實引文</summary>

### 匯入期刊樣式後核對真實引文 {/* #导入期刊样式后核对真实引文 */}

<p className="example-label"><strong>案例演示</strong> 為 PRISMA 條目應用 PLOS 引文樣式</p>

在 **Library → Settings → Import CSL** 選擇從 [CSL 樣式倉庫](https://github.com/citation-style-language/styles/blob/master/plos.csl)下載的獨立 `plos.csl`。本例中，**Imported styles** 由 0 變為 1，並顯示 **Public Library of Science**。返回真實 PRISMA 條目的 **Citation**，在 **Citation style** 中選擇該樣式，核對生成的編號引文與 `[1]` 文內引用。樣式預覽中的示例文章不屬於你的文獻庫，正式引用應以實際條目為準。

![匯入的 PLOS 樣式用於真實 PRISMA 條目](/img/open-science/v0.27.0/06-imported-csl-citation.webp)


</ToolOperationGroup>

<ToolOperationGroup>
<summary>複製引文或匯出可複用記錄</summary>

### 複製引文或匯出可複用記錄 {/* #复制引文或导出可复用记录 */}

<p className="example-label"><strong>案例演示</strong> 複製並往返匯出 PRISMA 引文記錄</p>

Citation 的四個複製按鈕寫入不同格式。貼上到目標編輯器，檢查結果後再離開面板。

| 按鈕 | PRISMA 2009 的核對結果 |
| --- | --- |
| Copy reference | APA 引文保留四位個人作者、The PRISMA Group、年份和 DOI |
| Copy in-text citation | `(Moher et al., 2009)` |
| Copy BibTeX | `@article` 記錄，機構作者使用額外花括號包圍 |
| Copy RIS | `TY  - JOUR` 記錄，含作者、題名、年份和 DOI 欄位 |

![真實 PRISMA 條目的引文複製控制元件](/img/open-science/local-todo-batch/01-citation-copy.webp)

需要檔案時，關閉 Citation，勾選表格行，選擇 **Export → BibTeX** 或 **RIS**。在系統儲存視窗選擇位置，等待 **Saved**。匯出的是書目記錄，不包含 PDF 附件包。將儲存的檔案重新匯入測試集合，選擇 **Reuse existing reference** 並核對匹配數量。兩份 PRISMA 匯出檔案均複用了已有 DOI，沒有新增記錄。

這裡的 BibTeX 儲存年份和月份，往返後為 `2009-7`；RIS 保留 `2009-07-21`，合併時應核對日期精度。普通 RIS 作者欄位在其他管理器中不一定保留獨立的機構型別；如需保持該區別，應檢查匯入後的作者編輯器。


</ToolOperationGroup>

## 將書目元數據導出爲 CSV {/* #bibliography-csv */}

需要在表格中檢查或分享文獻清單時，可使用 CSV。它只導出書目字段，不包含附件、篩選結論和個人筆記；與引用管理軟件交換記錄時，可選擇 BibTeX 或 RIS。

1. 打開 **Library**，進入目標項目或集合，選擇需要的文獻。跨頁選擇可能多於當前可見條目，導出前檢查選中數量並排除不需要的記錄。
2. 選擇 **More actions → Export → CSV**。導出整個項目或集合時，使用對應的導出操作並選擇 **CSV**。
3. 通過桌面保存對話框或瀏覽器下載流程保存，等待導出結束；取消保存不會生成文件。
4. 在表格軟件中按 UTF-8 打開 CSV，覈對行數與選擇數量，並抽查標題、作者和標識符。空單元格表示元數據缺失，不代表已經覈實該字段不存在。

16 個列名在各界面語言中都保持英文：

```text
item_id, title, authors, year, item_type, publication, volume, issue,
pages, doi, pmid, pmcid, arxiv_id, url, abstract, language
```

![文獻庫中與 BibTeX、RIS 並列的 CSV 導出選項](/img/open-science/v121/library-csv.webp)

## 去重與恢復條目 {/* #去重与恢复条目 */}

<p className="example-label"><strong>案例演示</strong> 合併並恢復 PRISMA 條目及其附件</p>

<ToolOperationGroup>
<summary>保留一條記錄及其附件</summary>

### 保留一條記錄及其附件 {/* #保留一条记录及其附件 */}

1. 開啟 **Duplicates → Review duplicates**。檢查範圍是整個文獻庫的活躍記錄，不限當前集合。
2. 在 **Keep reference** 選擇身份已核對的記錄，比較 DOI、作者、附件數量和新增時間。**Show all fields** 展示衝突檢視中隱藏的其他欄位。
3. 逐項選擇衝突欄位來源。例如 PRISMA 的 BibTeX 往返中，保留完整日期 `2009-07-21`，而不是 `2009-7`。空欄位可從另一條記錄補入。
4. 核對 **After merging** 的附件、集合和專案數量，再點選 **Merge references**；**Cancel** 保持記錄分開。
5. 重新開啟保留條目，檢查後設資料、關聯和 PDF 正文。被合併的條目在 Trash 中標為 **Merged duplicate**。

![比較保留條目和衝突日期](/img/open-science/local-todo-batch/03-merge-bibtex.webp)

標題被提取為 `pmed.1000097 1..6` 的 PDF 最初沒有進入重複組。核對論文後，修正標題並補入 DOI `10.1371/journal.pmed.1000097`，才出現匹配組。本例合併到已核對的書目條目後，保留了 **1 份 PDF、2 個集合關聯和 1 個專案關聯**；六頁 PDF 可重新開啟。先確認論文身份，不能只憑檔名相似就合併。

![合併後保留 PDF 和組織關聯](/img/open-science/local-todo-batch/06-merged-attachment-links.webp)


</ToolOperationGroup>

<ToolOperationGroup>
<summary>恢復誤移入回收站的文獻</summary>

### 恢復誤移入回收站的文獻 {/* #恢复误移入回收站的文献 */}

行選單 **More actions → Move to Trash** 會從活躍文獻、專案和集合檢視移除該條目。在 **Trash** 搜尋標題或識別符號，開啟行選單並選擇 **Restore**。應先恢復再編輯、預覽或匯出：這些控制元件在 Trash 中被禁用。返回原專案與集合檢查關聯。本例的 PRISMA 條目恢復後，PDF 和三個關聯均保留。

![透過回收站行選單恢復文獻](/img/open-science/local-todo-batch/07-trash-restore.webp)


</ToolOperationGroup>

<ToolOperationGroup>
<summary>永久刪除不需要的重複條目</summary>

### 永久刪除不需要的重複條目 {/* #永久删除不需要的重复条目 */}

在 Trash 選擇 **More actions → Delete permanently**，閱讀確認範圍；**Cancel** 保留條目。確認後刪除選中文獻及後設資料，不再共享的附件檔案隨後清理。歷史輸出保留，搜尋索引另行過期，因此它不是安全擦除。刪除前匯出仍需保留的內容。

刪除後檢查所選記錄已從 Trash 消失，保留的文獻及附件仍可開啟。解除集合關聯、移入回收站和永久刪除分別作用於不同範圍。

![核對永久刪除的具體範圍](/img/open-science/local-todo-batch/08-reference-delete-scope.webp)


</ToolOperationGroup>

## 附件更改與併發編輯 {/* #附件更改与并发编辑 */}

移除附件前，閱讀刪除確認並核對目標檔案和版本；透過可用的版本歷史檢視舊附件版本。刪除 PDF、把文獻移入 Trash、永久刪除文獻的範圍不同，歷史對話中保留的證據還可能限制檔案清理。

另一客戶端在編輯期間修改了集合時，過期儲存可能被拒絕。重新開啟最新集合，比較已儲存值與本次修改，再重試。儲存後的重新整理或清理報錯不一定表示儲存失敗，應先檢查實際條目再重複操作。


原始碼：[批次匯入](https://github.com/aipoch/open-science/blob/v0.27.0/src/renderer/src/pages/literature/LiteraturePdfBatchImportDialog.tsx)、[後設資料編輯器](https://github.com/aipoch/open-science/blob/v0.27.0/src/renderer/src/pages/literature/LiteratureMetadataEditor.tsx)、[附件歷史與刪除](https://github.com/aipoch/open-science/commit/f4a82d4a)、[併發編輯](https://github.com/aipoch/open-science/commit/dbb9560a)。

## 儲存 PDF 閱讀筆記 {/* #保存-pdf-阅读笔记 */}

在文獻附件中開啟 PDF，使用 **Notes & Annotations** 儲存批註、頁級問題和整篇筆記。同一文獻庫檔案版本在不同專案和會話中共享這些筆記。透過全域搜尋的 **Library** 結果找到筆記，再選擇 **Show annotation source** 返回原文。步驟和匯出方法見 [PDF 批註與文件筆記](pdf-notes.md)。

## 選擇已載入頁面進行批次操作 {/* #loaded-page-selection */}

使用 Library 或 Inbox 的全選核取方塊，選中該檢視已載入的記錄。選擇批次操作前，核對已選數量與可見記錄。勾選此框會用已載入行替換選擇範圍，取消勾選會清除選擇。

Library 中還有更多匹配記錄時，獨立的 **Select all matching references** 操作可以把範圍擴充套件到已載入頁面之外。使用前先核對總數與當前篩選條件；僅勾選頁面核取方塊不會執行這一擴充套件。需要重新選擇時，使用 **Clear selection**。選中記錄不會直接接受 Inbox 候選或匯出檔案，還需要選擇對應操作。

<p className="example-label"><strong>案例示範</strong> 核對三篇 PRISMA 文獻的候選來源</p>

1. 在 **All references** 點 **Add → Import references**，開啟 <ExampleDownload path="/examples/prisma/reading.ris">reading.ris</ExampleDownload>。核對三筆紀錄及識別碼比對結果，按 **Import selected**。已有這三篇可略過匯入。
2. 點第一列，按住 Shift 點末列或核取方塊。按住 Ctrl 或 ⌘ 點選可切換單列。在選取範圍按右鍵，確認數量後用 **Copy** 複製標題、DOI 或格式化引文，或用 **Export** 匯出。按 Esc 關閉選單，再按一次取消選取。

   <Screenshot src="/img/open-science/v145/select.webp" alt="選取三篇文獻的右鍵選單" width={1440} height={1000} windowBounds={[254, 8, 1172, 581]} href="/docs/img/open-science/v145/select.webp" linkLabel="選取三篇文獻的右鍵選單" />

3. 選取這三篇，按右鍵選擇 **Find full-text PDF**。對照總數查看待審核、完成、略過、待處理和失敗的數量。圖中三篇都有待審核的候選來源。某個來源無法使用，仍可檢查其他來源。新增後請開啟 PDF 核對。**Retry** 只重試符合條件的失敗項，重新搜尋用 **Search again**。

   <Screenshot src="/img/open-science/v145/batch.webp" alt="三個待審核的 PDF 候選來源" width={1440} height={1000} windowBounds={[303, 168, 834, 664]} href="/docs/img/open-science/v145/batch.webp" linkLabel="三個待審核的 PDF 候選來源" />

## 繼續失敗的智慧集合批次 {/* #smart-collection-retry */}

智慧集合評估停在失敗批次時，先檢查錯誤與剩餘進度，再使用介面提供的重試操作。v0.37.0 起，重試繼續失敗批次並保留已完成的評估。此次重試保持範圍和規則不變，完成後檢查 Included、Needs review 與 Excluded 的結果。不要透過建立重複集合來恢復中斷評估。

## 探索文獻引用圖 {/* #citation-discovery */}

1. 在 **Library** 開啟論文，在 **Citation discovery** 下點 **References** 或 **Cited by**，再從 **List** 切換到 **Citation graph**，先核對原始論文標題和識別符號。
2. 選擇來源：**Europe PMC**、**OpenCitations · Index v2** 或 **OpenCitations · SKG-IF**。預設是 Europe PMC，不同來源的覆蓋範圍和可用引用關係不同。
3. 用 **All**、**References** 或 **Cited by** 篩選圖中的關係。箭頭由施引論文指向被引用論文。選擇節點或 **Paper list** 中的條目，檢視論文詳情。
4. 選擇 **Set as center**，圍繞相關論文繼續探索。**Back** 返回上一步，**Original paper** 回到最初的論文。切換圖中心不會替換文獻庫中的原始記錄。
5. 對需要保留的候選選擇 **Add to Inbox**，再到 Inbox 稽核接收。這一步儲存候選題錄，不會取得論文全文。

引用圖展示的是已載入結果，不是完整的引用統計。空圖或部分結果需要結合當前來源及覆蓋提示理解；查詢不可用時，稍後重試或選擇合適的其他來源。存在引用關係，不代表一篇論文支援另一篇的具體論斷。

![探索文獻引用圖](/img/open-science/v1.3.1/citation-graph.webp)

## 導入文件與補充材料 {/* #supplementary-materials */}

將 PDF 或支持的文獻目錄文件拖入文獻庫，檢查導入結果。查找論文的附屬文件時，打開詳情並選擇 **Find supplementary materials**。下載前核對來源、與論文的關係、文件名和許可。搜索覆蓋 Figshare、DataCite 和 Europe PMC；找到來源鏈接或搜索爲空，都不能證明已經找全補充材料。

逐個查看附件的下載進度。遇到壓縮包時，選擇需要解壓的文件；下載完成後使用對應格式的預覽打開，Word 文件也支持預覽。區分正文與補充附件，重試前檢查已保存的內容，只重試失敗的下載。

## 檢查撤稿與更正 {/* #publication-checks */}

1. 打開具有一個有效 DOI 的文獻，選擇 **More actions → Retractions and corrections**，再選擇 **Check now**。刷新已保存結果用 **Check again**；出錯後用 **Retry**。
2. 檢查會將這個 DOI 發送給 Crossref。逐項閱讀通知類型、來源、日期和 DOI 鏈接；打開通知正文後，再決定如何使用這篇論文。
3. 留意結果旁的 **Last checked**。重新打開面板顯示的是之前保存的觀察結果，不會自動重新查詢。

**No related notices found** 只表示本次查詢沒有返回通知，不代表論文不受影響。Crossref 覆蓋並不完整。檢查不會改寫文獻元數據或篩選結論。刷新失敗時，查看上次成功結果的日期，稍後重試。

![已儲存的 Crossref 檢查結果與 Last checked 時間](/img/open-science/v105/publication-check.webp)

## 標記閱讀進度 {/* #reading-status */}

閱讀狀態由你手動維護。打開 PDF、添加附件或請 Agent 閱讀，都不會自動把論文標成已讀。

1. 在文獻庫中，如未顯示狀態列，通過 **Customize** 顯示 **Status**。點擊行內狀態，或打開文獻詳情中的 **Reading status** 控件。
2. 選擇 **Unread**、**Reading** 或 **Read**，分別表示未讀、閱讀中、已讀。尚未保存狀態的記錄默認爲 **Unread**。
3. 批量修改時，選中目標記錄，在批量操作中選擇 **Set reading status**。確認選中數量；只有需要包含當前已加載頁面之外的記錄時，才使用[選中全部匹配項](#loaded-page-selection)。
4. 使用 **Filters → Reading status** 篩選同一閱讀階段的論文。修改後的記錄若離開當前篩選結果，清除篩選即可重新找到。

狀態屬於文獻記錄，在項目和集合視圖中共用；它與智能集合的篩選結論、證據質量是不同信息。保存失敗時，先檢查記錄的現有狀態再重試。

![依 Reading status 篩選文獻庫](/img/open-science/v105/reading-filter.webp)

## 按自己的筆記找回論文 {/* #personal-note-search */}

1. 在完整文獻庫表格中打開 **Customize**，顯示 **Notes** 列。
2. 在論文的 **Notes** 單元格中寫下簡短提醒，按 **Enter** 或離開輸入框保存。
3. 在 **Search references** 中輸入筆記裏的獨特詞組。需要跨集合檢索時切到 **All references**，必要時清除其他篩選條件。

<p className="example-label"><strong>案例演示</strong> 找回準備在下次組會討論的論文</p>

給 PRISMA 2020 記錄保存筆記 **Discuss at next lab meeting.** 後，搜索 **lab meeting** 就能找到它，即使標題中沒有這些詞。清空搜索可回到完整列表。

![通過已保存的個人筆記檢索到 PRISMA 文獻](/img/open-science/v106/personal-note-search.webp)

這裏檢索的是文獻庫內已保存的個人筆記，不會聯網找文獻、導入 Zotero 筆記，也不替代 [PDF 批註檢索](pdf-notes.md)。
