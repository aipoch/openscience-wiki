---
title: "開啟與預覽檔案"
last_update:
  date: '2026-12-03'
---

import ExampleDownload from '@site/src/components/ExampleDownload';

# 開啟與預覽檔案 {/* #打开与预览文件 */}

開啟儲存結果，檢查所選版本。本頁說明通用檢視控制元件與普通文件格式。資料解釋見[表格](../tools/tables.md)，序列與結構專用控制元件見[科學檢視器](../tools/viewers.md)。


## 查找選中的段落 {/* #search-selection */}

在 **Original PDF**、譯文 PDF 或翻譯側欄中選中單詞或單行短語，macOS 按 **⌘F**，Windows/Linux 按 **Ctrl+F**。查找框會使用選中文字，按 **Enter** 繼續查看高亮匹配；也可以直接修改查找框中的內容。

搜索還可以匹配原文中跨行的短語。沒有結果時，確認當前閱讀區域及頁面是否具有可搜索文本。找到文字只說明定位成功，不等於論文論斷成立。

![使用選中的 PDF 文本查找](/img/open-science/v1.4.0/pdf-selection-search.webp)

[Lang et al., 2019](https://doi.org/10.1038/s41467-018-08136-3) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

## 開啟、放大和返回 {/* #打开放大和返回 */}

點選生成檔案卡片開啟預覽。**Open … in split view beside the session** 將檔案放在對話旁。切換標籤檢視其他檔案，**Open full screen preview of …** 放大單個檔案，**Close preview of …** 關閉相應檢視。**Collapse preview panel** 隱藏面板，不刪除檔案。檔案預覽全屏與 Files 檔案庫全屏是不同檢視。

| 標題欄控制元件 | 含義 |
| --- | --- |
| 檔名與版本 | 下載或引用前確認目標 |
| Download | 儲存該結果的副本 |
| File actions → Provenance | 檢視託管產物版本的證據 |
| View in context | 返回產出會話 |
| Previous / Next file version | 切換已有不可變版本 |
| Edit / Compare | 僅適用於支援的託管內容，見[檔案](files.md) |
| Close | 關閉檢視，不是刪除 |

以上關閉行為適用於檔案預覽。[Side Chat 標籤](delegation.md)會另行要求確認：關閉後停止該旁聊並移除對話。完整重啟應用也會清除其餘旁聊；已經送達 Main 的訊息仍會保留。

想為自己儲存閱讀位置時，選中文字或 PDF 區域後選擇 **For me**，參閱[閱讀書籤](bookmarks.md)。

## 按格式閱讀檔案 {/* #按格式阅读文件 */}

### 閱讀結果表 {/* #阅读结果表 */}

<p className="example-label"><strong>案例演示</strong> 閱讀 RNA-seq 質控表、圖表與報告</p>

開啟 `rnaseq-sample-qc.csv`，本例顯示 **12 rows · 6 columns**，首行作為表頭。橫向滾動可檢視較長的原始列名及右側指標。行號是顯示位置，不是基因或樣本編號。

![十二樣本質控表](/img/open-science/guides-walkthrough/42-rnaseq-table.webp)

檢查列名與完整標識是否可讀。欄位解釋與公共基準核對見[表格與資料集](../tools/tables.md)。

原 `.txt` 是製表符分隔矩陣，可能以文字而非 CSV 網格顯示。改副檔名不會自動改變分隔符或資料含義。大檔案預覽可能受限，應閱讀顯示的行列限制，不能把可見部分當作全部資料。格式限制見[參考](../reference/formats.md)。

### 檢查圖表 {/* #检查图表 */}

開啟 `rnaseq-library-sizes.png`，使用 **Zoom in / Zoom out / Reset zoom**。標籤太小時開啟全屏。縮放只改變顯示，不重新取樣，也不更新統計結果。

![全屏顯示實際原始計數總量圖](/img/open-science/guides-walkthrough/54-rnaseq-figure.webp)

核對原始計數座標軸、十二個樣本標籤以及 CSV/報告中的名稱對應。柱高不同不能單獨證明差異表達。本例只做分析前的描述性檢查，沒有歸一化或假設檢驗。

### 結合方法與溯源閱讀 {/* #结合方法与溯源阅读 */}

Markdown 渲染標題、列表、程式碼和連結。接受圖表前檢查校驗和及方法。連結透過相應來源預覽或外部瀏覽器開啟，先核對完整域名。載入失敗不等於已閱讀來源。

透過 **Provenance** 檢查所選產物的程式碼、執行日誌、訊息、環境及審查。出現 **partial / bounded / No review for this version** 時，按 [Notebook 與執行證據](notebook.md)理解其範圍。

### 閱讀 Office 檔案與多頁影象 {/* #阅读-office-文件与多页图像 */}

<p className="example-label"><strong>案例演示</strong> 檢視質控結果的 Office 與 TIFF 閱讀副本</p>

<ExampleDownload path="/examples/gse60450/office/GSE60450-qc-reading.docx">Word 報告</ExampleDownload>、<ExampleDownload path="/examples/gse60450/office/GSE60450-sample-qc.xlsx">Excel 工作簿</ExampleDownload>、<ExampleDownload path="/examples/gse60450/office/GSE60450-qc-overview.pptx">PowerPoint 幻燈片</ExampleDownload>和<ExampleDownload path="/examples/gse60450/office/GSE60450-qc-figures.tiff">雙頁 TIFF</ExampleDownload>整理了同一份 GSE60450 QC 結果，屬於閱讀副本，不是新的分析。

| 格式 | 操作與檢查重點 |
| --- | --- |
| DOCX | 打開報告，使用 **Previous / Next** 查看兩頁，或從 **Outline** 跳到標題。使用 ⌘F（macOS）或 Ctrl+F（Windows/Linux）查找 `raw-count`，覈對匹配位置和方法說明。可全屏閱讀；此處沒有 Word 編輯工具欄 |
| XLSX | 打開工作簿，在底部選擇 **Summary** 或 **Samples**。橫向滾動查看最後一列。Samples 有 12 行樣本，加上表頭、間隔和來源說明共 17 個已用行；預覽顯示 17 行不表示有 17 個生物樣本。已保存的單元格數值也不證明重新計算過公式 |
| PPTX | 打開幻燈片，選擇左側 **Page 2** 縮略圖或 **Next**，檢查 **2 / 2**。使用 **Find** 搜索 `normalization`，覈對方法頁的匹配。**Notes** 顯示文件自帶的講者備註；修改幻燈片文字與格式，使用[演示文稿編輯](presentation-editing.md) |
| TIFF | 用 **Next page / Previous page** 切換。兩頁分別顯示原始文庫大小和有計數基因的中位數。**Zoom in / Zoom out / Reset zoom** 只改變視圖；解釋圖像前確認 **Page 1 of 2** 或 **Page 2 of 2** |
| JSON | 打開<ExampleDownload path="/examples/gse60450/office/GSE60450-qc-summary.json">摘要文件</ExampleDownload>檢查源碼、標識符和數值。它以代碼顯示，不是可展開的對象樹 |
| HTML | 打開<ExampleDownload path="/examples/gse60450/office/GSE60450-qc-summary.html">閱讀表格</ExampleDownload>，**Source** 查看 HTML，**Render** 返回排版視圖，兩者都不會重跑 QC |

![Word 中的分頁控制元件和正文搜尋結果](/img/open-science/v0333/word-search.webp)

![PowerPoint 第二頁、縮圖和搜尋結果](/img/open-science/v0333/powerpoint-pages.webp)

![實際工作簿中選擇 Samples](/img/open-science/local-todo-batch/47-workbook-samples.webp)

![實際 TIFF 的第二頁](/img/open-science/local-todo-batch/50-tiff-second-page.webp)

出現 **Preview unavailable → Open this Office file in your default app to view it.** 時，本地檔案可使用 **Open**，託管上傳檔案可使用 **Download**，再透過相容應用開啟。內建預覽無法顯示時，仍可用這條路徑檢視原檔案。

### 其他受支援的預覽 {/* #其他受支持的预览 */}

下表列出各類檔案可用的預覽方式與控制入口。

| 類型 | 檢查重點 | 控件與邊界 |
| --- | --- | --- |
| PDF | 頁碼、可讀文字、源文件 | 縮略圖、目錄、文檔搜索、翻頁、縮放、文字/區域選擇；掃描頁可能沒有可搜索文字 |
| 代碼/文本 | 所需代碼塊是否完整、語言 | 行號、語法顯示、複製/下載；超大內容可能受限 |
| JSON / HTML | 結構或渲染內容 | 渲染不代表允許以應用權限執行代碼 |
| 圖像 / TIFF | 分辨率與目標圖 | 縮放/平移；TIFF 使用專用渲染流程 |
| Office | 託管渲染是否成功 | DOCX/XLSX/PPTX 不可預覽時下載後外部打開；PPTX 支持[幻燈片編輯](presentation-editing.md)，DOCX/XLSX 預覽不等於完整 Office 編輯器 |
| 生物序列 | 序列身份和範圍 | 支持的 FASTA 使用序列視圖 |
| 分子結構 | 解析模型和表現方式 | 旋轉、縮放、平移及支持的 Cartoon/Stick/Sphere/Surface/Line；缺少結構信息可能禁用某種表現 |
| 未知格式 | 文件名、大小、回退提示 | 下載到合適軟件查看；擴展名不證明內容有效 |

PDF 上下文只關聯當前任務需要的論文，後續不應使用時取消關聯。每會話最多關聯三份 PDF。沒有附全文的文獻條目提供後設資料，不代表模型已閱讀全文，見[文獻庫](library.md)。

### 圖表原始碼與不同格式的控制元件 {/* #图表源码与不同格式的控件 */}

對話中的 Mermaid 圖渲染完成後，可在操作欄點選 **View source** 檢視圖表原文，**View diagram** 返回圖形。渲染前不提供此切換；圖表被錯誤面板替代時，切換不可用。切換僅改變顯示，不修改分析或原始檔。

<p className="example-label"><strong>示例</strong> 切換 Mermaid 圖表與原始碼</p>

在新會話請求：**显示一个 Mermaid 流程图，包含三个步骤：附加文件 → 检查预览 → 保存报告，不要加入文件链接。** 渲染完成後，將指標移到圖上，選擇 **View source**，核對三個節點。選擇 **View diagram** 返回；標籤過小時使用 **View fullscreen**。

流程圖展示請求中的步驟。檢查已儲存檔案時，請開啟實際檔案卡片；流程圖節點本身不是產物引用。

| 格式 | 應檢查的行為 |
| --- | --- |
| 單頁 PDF | 不顯示多頁 Reading 入口，使用普通 PDF 預覽控制元件 |
| CSV | 檢查顯示範圍，有限預覽不能當作完整輸入或匯出 |
| Office 工作簿 | 檢查所選可見工作表及渲染錯誤，不支援的編輯使用原檔案 |
| TIFF | 先檢查選中頁和渲染結果，再解釋畫素或樣本值 |
| JSON | 格式重要時核對保留的源文字 |
| Markdown 表格 | 聚焦表格操作，使用鍵盤訪問複製、下載和全屏控制元件 |

## 提取 PDF 圖片與表格 {/* #pdf-extraction */}

需要從 PDF 取得圖片或可複用表格時，開啟會話中上傳的 PDF、生成的 PDF，或[文獻庫](library.md)中可讀取的 PDF。只有文獻後設資料不能作為提取輸入。上傳的 PDF 同樣支援 **Figures & Tables** 分析，無需先建立文獻庫記錄。

1. 開啟 PDF 預覽，選擇 **Original PDF** 旁的 **Figures & Tables**。
2. 首次使用時選擇 **Download and continue**，等待模型下載和完整性檢查，隨後會自動開始分析。資源已安裝且頁面提供 **Analyze PDF** 時，選擇該按鈕。
3. 檢視逐頁進度。完成後選擇候選圖表，用 **Show in PDF** 對照原文頁面、圖注及周圍文字。
4. 圖片可在影象預覽中使用 **Copy image** 或 **Download image**。表格選擇 **Table**，再選擇 **TSV**、**HTML** 或 **Markdown**，使用對應複製/下載操作；需要檢查原始裁圖時選擇 **Image**。
5. 重新開啟匯出檔案，檢查行列對應、合併表頭、單位、腳註和跨頁內容，再用於分析或報告。

模型資源下載後，提取在本地執行。重新開啟同一 PDF 可以複用快取結果；需要重新提取時使用 **Analyze again**。需要停止時使用進度中的取消控制元件。分析未完成時，先檢查失敗頁提示，不要把當前可見候選項當作整篇文件的全部圖表。

**Unplaced table text** 和 **Table notes** 保留需要人工核對的內容。結構化單元格不可用時，對照原始裁圖和 PDF，不要推測缺失單元格。此提取流程暫不支援掃描頁和旋轉頁；提取不可用不等於 PDF 本身不能閱讀。

### 從上傳的論文中提取圖片 {/* #uploaded-pdf-extraction */}

<p className="example-label"><strong>案例演示</strong> 檢查 Lang 等人 2019 年論文的圖 1</p>

使用 [Non defect-stabilized thermally stable single-atom catalyst](https://doi.org/10.1038/s41467-018-08136-3) 的出版方 PDF，作者為 Lang 等人，採用 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) 許可。截圖展示該論文圖片在 Open-Science 中的實際顯示。

1. 在會話中透過 **+ → Attach files** 新增 PDF，傳送訊息後開啟上傳的附件卡片。
2. 選擇 **Figures & Tables**。首次使用時完成 **Download and continue**，等待頁面顯示 **Analysis complete**。
3. 在索引中選擇 **Fig. 1**。本例上傳副本的圖片位於 **PDF 第 3 頁**。對照影象分面與圖注；提取出的圖片是供檢查的證據，不是新的研究發現。

![上傳的 Lang 論文已完成本地圖表提取](/img/open-science/v0371/pdf-extraction.webp)

4. 選擇 **Show in PDF**，確認原文預覽顯示 **3 / 10**，對照分面標籤、比例尺和曲線。引用前，用原文解決頁碼或圖注不一致的問題。

![Show in PDF 返回原文第 3 頁的圖 1](/img/open-science/v0350/uploaded-pdf-source.webp)

### 讓 Agent 讀取已提取的圖表 {/* #pdf-agent-evidence */}

1. 開啟目標 PDF，使用 **Read with agent** 將它連結到當前會話，並在 **Figures & Tables** 完成相關頁面的分析。傳送問題前，確認輸入框中仍有該 PDF 的閱讀上下文。只有文獻庫記錄不等於已連結 PDF，連結本身也不會啟動這項分析。
2. 提問時指明具體的圖、表或演算法，提供編號或頁碼，以及要回答的問題。
3. 檢視工具活動：**list_pdf_elements** 列出可用的提取元素，**read_pdf_element** 讀取所選證據。要求回答標明來源頁碼，以及缺失或不確定的內容。
4. 對照原圖或原表，核對表頭、單位和註釋。若尚未提取或結果不完整，先分析缺失頁面再重試；只有圖注不能證明趨勢或精確表值。

<p className="example-label"><strong>示例</strong> 要求讀取已連結論文的表格證據</p>

> 從已連結 PDF 的提取元素中讀取 Table 1，報告物理 PDF 頁碼、列標題和與我的問題有關的數值。保留單位與腳註，明確說明缺失單元格或提取不完整的地方。

這些工具讀取已有提取結果，不會自行啟動 PDF 分析。表格可能分批返回，圖和演算法內容可能以圖片提供。需要圖片證據時，確認所選模型支援相應輸入；圖片已送達不等於已正確解讀。

## 主動載入遠端媒體 {/* #remote-media */}

模型回覆引用的遠端圖片、音訊和影片，需要你主動載入。操作前閱讀控制元件顯示的目標主機。授權只針對當前媒體元素及其地址，不覆蓋所有後續回覆或整個域名；關閉預覽也不能撤回已經發出的請求。

含遠端圖片的 Mermaid 圖可能在載入前被阻止；需要時可要求生成不含嵌入圖片的普通圖。圖片傳送給模型時，Open-Science 會移除模型輸入副本的附加後設資料，原檔案保留。這不會移除圖片畫面中直接可見的敏感內容。

大尺寸靜態圖片發送給模型前，會縮放模型接收的副本以滿足尺寸限制。科研測量需要原始分辨率時，保留並檢查原文件。

## 下載後核對原檔案 {/* #下载后核对原文件 */}

開啟目標預覽，選擇 **Download**，在系統儲存視窗確認檔名和位置，然後儲存。重新開啟下載副本，檢查內容。下載儲存的是原檔案；TIFF 翻到第二頁或 Excel 切換工作表不會把下載限制為當前頁或工作表。

## 預覽失敗時 {/* #预览失败时 */}

先確認儲存成功，再核對版本和格式。嘗試下載，區分渲染器限制與檔案不可用。本地檔案在外部修改後，可用 Reload 重新讀取。不要為修復顯示而覆蓋輸入。排查時記錄檔名、型別、大小、應用版本和報錯，不必分享無關私有內容。

實現依據：[Mermaid](https://github.com/aipoch/open-science/commit/5f6e7995)、[PDF 條件](https://github.com/aipoch/open-science/commit/2722da2a)、[CSV](https://github.com/aipoch/open-science/commit/9275c2c0)、[Office](https://github.com/aipoch/open-science/commit/0291871f)、[TIFF](https://github.com/aipoch/open-science/commit/52152ed4)。

專業格式的入口、控制元件和檔案要求見[科學檢視器](../tools/viewers.md)。

## 批註 PDF {/* #批注-pdf */}

開啟 **Notes & Annotations** 管理高亮、區域標記、頁面筆記和文件筆記。**Show notes sidebar** 可以把筆記顯示在原文旁。下載選單區分 **Download original PDF** 與 **Download PDF with annotations**。完整的閱讀、搜尋與匯出步驟見 [PDF 批註與文件筆記](pdf-notes.md)。

首次使用 **Figures & Tables** 安裝本地模型時，如果主下載源無法訪問，應用可以嘗試受認可的備用映象。等待下載和完整性檢查完成後，再選擇 **Analyze PDF**。映象不會省去本地資源安裝；已有快取結果可以直接重新開啟。

## 第一條訊息就讀取 PDF {/* #first-message-pdf */}

1. 在 **Library** 開啟一篇已有可讀 PDF 的論文，選擇 **Read with agent**。
2. 選擇目標專案和 **New conversation**。確認輸入框的 **Reading** 下出現該 PDF，預覽顯示 **In session context**。
3. 直接傳送問題，不需要先發一條介紹訊息再關聯論文。

<p className="example-label"><strong>案例演示</strong> 詢問 Lang 等人 2019 年論文中的穩定機制</p>

本例使用 [Non defect-stabilized thermally stable single-atom catalyst](https://doi.org/10.1038/s41467-018-08136-3) 這篇 CC BY 4.0 開放獲取論文，主模型採用 **Codex subscription**。

![首次傳送訊息前，PDF 已在新會話的 Reading 中關聯](/img/open-science/v0331/pdf-first-message.webp)

```text
Using the linked PDF, explain how Lang et al. distinguish non-defect
stabilization from defect trapping. Give the paper title and DOI,
two specific findings with PDF page or figure locations, and one
limitation. Keep the answer in English and cite only evidence you
can actually read.
```

回覆檢索關聯 PDF 中的段落，給出論文身份、機制和可回查的位置。並排開啟原文與回覆，逐條核對引用。正文提到某個圖號，不代表影象已經提取或被模型識別；需要影象證據時，使用 [Figures & Tables](#pdf-extraction)。

![英文回覆與原始 PDF 並排展示，Reading 關聯仍然保留](/img/open-science/v0331/pdf-first-response.webp)

高亮和整篇筆記的用法見 [PDF 批註](pdf-notes.md)。

## 保留來源網頁的登入狀態 {/* #persistent-source-preview */}

來源網頁的內建瀏覽器預覽會在再次訪問及應用重啟後保留登入會話等站點狀態。若頁面需要已有賬戶訪問，可在該來源頁面完成登入後繼續閱讀。關閉預覽不等於退出站點賬戶；需要退出時使用站點自己的退出入口。保留登入狀態不會自動授予代理全文讀取權限，也不會改變網路訪問規則。

## 直接提問剛上傳的 PDF {/* #uploaded-first-message */}

<p className="example-label"><strong>案例演示</strong> 在上傳論文中定位熱穩定性的證據</p>

本例使用上文同一篇開放獲取的 Lang 等人論文，將本地 PDF 上傳到使用 **Codex subscription** 的新會話。

1. 點選 **New → + → Attach files**，選擇 PDF，等待上傳完成。
2. 開啟附件，確認首條請求傳送前已經顯示 **Reading** 上下文。
3. 傳送以下問題，再展開閱讀工具結果，檢查回答中的頁碼。

```text
Read the attached paper. Identify its title and DOI, and tell me which
figure shows the experimental evidence for thermal stability. Give the
PDF page and distinguish the paper text from any figure image you can
inspect. Keep the response in English.
```

![首次請求前已上傳的 PDF 及 Reading 上下文](/img/open-science/v0351/first-pdf-draft.webp)

回答根據論文正文及圖註定位到 **PDF 第 3 頁的圖 1**，並給出 DOI `10.1038/s41467-018-08136-3`。開啟第 3 頁，逐一核對引用的面板。文字檢索本身沒有提供提取後的影象：回答明確區分了可讀文字與無法檢視的圖片。需要影象解讀時，先使用 [Figures & Tables](#pdf-extraction)，並檢查提取區域。

![首次請求完成後的回答、原始 PDF 及明確的影象讀取範圍](/img/open-science/v0351/first-pdf-answer.webp)

## 翻譯整篇文件 {/* #full-text-translation */}

在 PDF 工具欄開啟 **Full-text translation**，準備全文、選擇受支援的模型並儲存可繼續的譯本。模型要求、原文／譯文對照和 PDF 匯出見 [PDF 全文翻譯](pdf-translation.md)。核對圖表與引文時應保留原文。

## 檢查提取後的科學結構 {/* #scientific-structure-check */}

完成 **Analyze PDF** 後，將一張圖和一張表與原始頁面對照。確認影象包含所有面板及對應圖注／圖例，表格保留分組表頭、行分組、單位和腳註。相鄰公式或正文不應被誤當成單元格或圖注。v0.37.1 改進這些邊界與單元格來源引用，複用數值前仍須核對。舊的提取結果不完整時，使用閱讀器提供的重新分析入口，再比較新元素，之後才替換下游表格。

v0.37.2 進一步修正圖表內容的歸屬以及舊式 PDF 數學符號的解碼。複製公式或表格數值前，對照原始頁面檢查負號、希臘字母、上下標和運算子；提取結果更整齊不代表科學表達已核對無誤。

v1.0.0 進一步改進原生表格與圖片內容歸屬，包括重複記錄、稀疏列和科學分式。核對表格時，原文未說明重複的行應保留為獨立記錄；對照原頁檢查分子分母、分組標籤和空單元格，不要從相鄰正文猜填空值。

## 檢查 PDF 搜索覆蓋範圍 {/* #pdf-search-coverage */}

PDF 搜索提示覆蓋不完整時，當前匹配僅來自可搜索的文本。沒有命中不代表整篇論文不存在該內容。請回到原 PDF 檢查相關頁面，特別是掃描頁、圖、公式和表格。Reader 模式提取和翻譯能夠保留更多結構，但覈對內容仍應以原 PDF 爲準。

查看 DOCX 預覽時，引用或分享前將連續編號和表格邊框與下載的文檔覈對。

## 生成 DOCX 時保留 Word 模板 {/* #docx-templates */}

將 `.docx` 模板附到會話中，請 Agent 在保留佈局、表格格式、邊框和分頁結構的基礎上生成另一份報告。明確哪些內容需要替換、哪些模板元素需要保留。v1.0.5 改進了這些格式的保留，但不同 Word 兼容閱讀器的顯示仍可能存在差異。

打開生成文件的預覽，再下載到實際用於交付的 Word 應用中檢查。分享前覈對表格寬度、分頁、頁眉頁腳和長文本。保留原模板，方便對照與修改。

## PDF 自動讀取順序 {/* #automatic-pdf-reading-order */}

從 v1.0.6 起，關聯 PDF 使用自動文本讀取順序。打開附件後，需要提問時使用 **Read with agent**，不再需要通過 PDF 上方的持久化控件設置讀取區域；保存過手動區域的歷史消息也使用自動順序。

完整、有效的邏輯標籤優先。對於沒有標籤、未旋轉且從左向右排列的文本，可以按版面組織順序；標籤不完整或版面不適用時，回退到 PDF 原生文本順序。這些回退方式不保證每張多欄頁面、表格或公式都能被正確讀取。

審閱回答時保持原文打開，覈對引用頁碼、分欄及圖表，尤其留意句子是否被交叉拼接。如果問題主要針對圖表，可使用[圖表提取工具](#pdf-extraction)。

v1.0.8 的自動排序還會結合文字位置區分正文分欄與表格行；PDF 提取會對照原始頁面檢查裁剪邊界。單元格存在歧義時，應同時保留原始文字和可靠性提示，先對照頁面圖像覈查，再把數值用於分析。

## 用 OCR 閱讀掃描版 PDF {/* #scanned-pdf-ocr */}

OCR 是可選的本地組件，用於識別沒有可用文本的頁面。它從頁面圖像中識別文字，不會翻譯論文、驗證表格，也不代表整篇文檔已經讀完。

1. 打開 **Settings → Model → Local capabilities**，找到 **Text recognition (OCR)**。
2. 保留始終選中的 **English**，再勾選文檔實際使用的語言。其他選項包括簡體中文、繁體中文、德語、西班牙語、法語、日語、韓語和俄語。
3. 點擊 **Install**，等待 **Installed**。新增語言後，通過顯示的 **Install** 或 **Update** 下載識別數據；勾選語言本身不等於完成下載。
4. 打開 PDF，選擇 **Read with agent**，先詢問一個明確的小範圍頁面。若讀取工具因缺少文本提供 OCR 安裝入口，完成安裝後再讓 Agent 重新讀取這些頁面。
5. 展開讀取結果，查看 **Pages with text** 和缺頁提示。**OCR was used. Verify recognized text against the PDF.** 表示內容使用了 OCR；採用姓名、數值、單位或引文前，應對照原圖覈查。

![OCR 語言選項及已安裝的本地識別組件](/img/open-science/v107/ocr-settings.webp)

OCR 有頁數和處理時間限制。有文字的頁面仍可能包含未讀出的圖形、公式或表格結構，因此一次讀取成功不代表完整提取。下載失敗時，根據提示處理下載或存儲問題，再點擊 **Retry**；普通文本 PDF 不需要無限等待 OCR 下載。需要在原文旁保存閱讀記錄時，參見 [PDF 批註](pdf-notes.md)。

## 從正文引用預覽圖表 {/* #inline-figure-preview */}

1. 打開原始 PDF，找到 **Fig. 1** 或 **Table 1** 一類正文引用，點擊已識別的引用，在段落旁打開預覽。識別也支持只給數字加鏈接的引用，以及部分沒有 PDF 鏈接的引用。
2. 覈對圖表編號和圖注。預覽可能展示匹配的裁剪圖；無法取得準確裁剪時，也可能展示目標整頁。需要時縮放或拖動。
3. 點擊 **Show in PDF** 查看原始頁及上下文。關閉預覽或按 **Escape** 回到閱讀。

無法預覽時，直接翻到原始頁，或使用 [Figures & Tables](#pdf-extraction)。引用預覽是閱讀輔助；引用前仍應檢查面板標籤、單位和圖注。

![點擊 Fig. 2 後，在原文旁預覽目標第 4 頁](/img/open-science/v1.3.5/inline-figure-preview.webp)

## 在遠程網頁提取 PDF 圖表 {/* #remote-pdf-extraction */}

在已配對的[遠程瀏覽器](remote-access.md)中打開 PDF，選擇 **Figures & Tables**。現在可使用與桌面端對應的提取、取消、OCR 語言、模型資源管理及緩存清理操作。下載和提取在運行 Open-Science 的主機上執行，主機須保持運行與連接；取消僅針對發起請求的會話。使用結果前，覈對原始頁面及導出的表格或圖片。
