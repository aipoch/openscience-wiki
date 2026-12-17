---
title: ".science 研究包"
description: "將會話、檔案和證據一起匯出，再匯入專案檢視與交接研究記錄。"
last_update:
  date: '2026-12-17'
---

import Screenshot from '@site/src/components/Screenshot';

import ExampleDownload from '@site/src/components/ExampleDownload';

# .science 研究包 {/* #science-研究包 */}

**.science** 研究包用於交接對話分支、檔案和證據。匯入後原始紀錄唯讀。需要繼續分析時，在桌面版、本機網頁版或透過 [CLI/MCP](#cli-package-transfer) 使用 **Fork** 建立可寫入的副本。

## 選擇要分享的內容 {/* #选择要分享的内容 */}

| 接收方需要什麼 | 使用哪種匯出 |
| --- | --- |
| 閱讀或編輯對話文字 | [對話 PDF 或 Markdown](sessions.md) |
| 使用選定的原始檔案 | [檔案下載或產物 ZIP](files.md) |
| 一起檢視會話分支、檔案和證據 | `.science` 研究包 |

研究包可能包含上傳的研究材料、對話文字和生成結果。分享前先檢查內容。匯出是獨立副本，刪除本地工作不會移除已經傳送給他人的包。

Side Chat 對話、私人[閱讀書籤](bookmarks.md)及備註不會包含在研究包中。同事需要的資訊，應在匯出前寫入儲存的報告或對話。

## 確認接收方版本 {/* #package-compatibility */}

**v0.33.0** 匯出的研究包在 `ro-crate-metadata.json` 中包含 **RO-Crate 1.1** 後設資料，描述最終匯出快照與選定的不可變檔案，包括檔名、媒體型別及相互關係。再次匯出時，會為新快照重新生成這些引用。

使用 **v0.33.0 或後續相容的讀取器** 開啟新匯出的研究包：它們宣告瞭必需的 `ro-crate` 能力。接收方版本較舊時，先更新應用再匯入；改名或刪除後設資料不能解決相容問題。原有舊研究包仍可讀取，無需遷移。

若包含補充檔案，請讓接收方使用 v1.4.4 或相容版本。[閱讀清單範例](#package-files)產生的研究包要求讀取端同時支援 `attachment` 和 `ro-crate`。

分享資源資料夾時，建議雙方都用 v1.4.4。接收端需支援 `attachment-resources-v1`。**Files** 最多容納 1,000 個一般檔案，資源數量及檔案大小仍各有限制。

這些後設資料隨 `.science` 研究包儲存，不會重新執行計算、授予憑證，也不替代[針對產物版本的可復現性檢查](reproducibility.md)。

## 匯出研究包 {/* #export-the-session */}

匯出工作階段或上傳 Team 案例前，請檢查附件和網頁研究紀錄。搜尋詞、來源連結、服務商傳回的摘錄和擷取的網頁內文都可能一起分享。若含有不宜分享的內容，請先暫停。

1. 完成或停止會話中的工作，開啟會話選單，選擇 **Export → Export Session package**。
2. 檢查匯出範圍，以及省略內容和大小限制。
3. 確認匯出，將 `.science` 檔案儲存到目標資料夾。
4. 等待進度完成，再用 **Show in folder** 找到檔案。

| 匯出選項 | 如何選擇 |
| --- | --- |
| Essential export | 保留必要記錄和文獻後設資料，不含可選的文獻 PDF |
| Full export | 包含可用的文獻 PDF 及預覽中顯示的更多內容 |
| Customize contents | 逐項選擇文獻 PDF、可選檔案和版本；必需證據仍會包含 |

文獻後設資料始終保留。如果某份文獻 PDF 是必需證據，**Essential export** 會不可用，應使用 **Full export** 或 **Customize contents** 並保留該檔案。匯出不會替你獲取缺失的全文；確認前檢查列出的 PDF 和大小，**Full export** 仍受內容及大小限制。

<p className="example-label"><strong>案例演示</strong> 交接樣本質控會話</p>

本例在 Open-Science v0.31.1 中，將彙總 [GSE60450 樣本質控表](../reference/example-data.md)的會話匯出，匯入同一臺 Mac 的另一個專案，再使用 **Codex subscription** 從 Fork 繼續分析。起點是已經生成 `gse60450-qc-summary.csv` 的會話；單獨的輸入表格不是研究包。

選擇 **Essential export**，檢查內容和預計大小，再選擇 **Export**。本例預覽估計為 **805.6 KiB**。等待 **Package operation completed** 後再匯入儲存的檔案；你的會話大小可能不同。

![實際質控會話的匯出選項與預計大小](/img/open-science/v0311/package-export.webp)

### 加入補充檔案 {/* #package-files */}

1. 在匯出視窗開啟 **Attachments → Files**，選取 **Upload files**，或從上傳選單選取 **Upload folder**。用 **New category** 和 **Move to category** 區分原始資料和分析結果。檢查是否有檔案被略過。
2. 在 **introduction.md** 中用 Markdown 寫明閱讀順序，輸入 **@** 連結已加入的檔案，用 **Preview** 檢查說明。等附件儲存好，再選擇匯出位置。
3. 匯入後，在專案檔案中以 **Science package attachments** 篩選。可以唯讀預覽，也可以複製到對話中。建立分支副本或再次匯出時，這些檔案也會保留。

<p className="example-label"><strong>案例示範</strong> 交接 PRISMA 閱讀順序</p>

沿用[從 PubMed 匯入的兩篇論文](library.md#pubmed-search)，把閱讀順序寫進 **reading-order.md**，放在 **Reading notes** 分類下。加上 **introduction.md**，共顯示兩個檔案。

<Screenshot src="/img/open-science/v143/package.webp" alt="匯出時預覽說明和 Reading notes 分類中的檔案" width={1440} height={1000} windowBounds={[220, 100, 1000, 295]} href="/docs/img/open-science/v143/package.webp" linkLabel="匯出時預覽說明和 Reading notes 分類中的檔案" />

<Screenshot src="/img/open-science/v143/readonly.webp" alt="匯入後的附件和 introduction.md 預覽" width={1440} height={1000} windowBounds={[267, 49, 1168, 295]} href="/docs/img/open-science/v143/readonly.webp" linkLabel="匯入後的附件和 introduction.md 預覽" />

### 加入 HTML 介紹頁 {/* #html-introduction */}

HTML 介紹頁需要 v1.4.5 或相容的讀取端。也可以載入本機 HTML 檔，用 **@** 插入附件連結或圖片。

<p className="example-label"><strong>案例示範</strong> 用介紹頁引導讀者閱讀 PRISMA 清單</p>

1. 下載 <ExampleDownload path="/examples/prisma/core-reading-list.md">core-reading-list.md</ExampleDownload>。在已完成的對話中開啟研究包匯出視窗，選 **Attachments → Files → Upload files** 新增檔案。
2. 在介紹頁名稱旁選 **html**。貼上下列程式碼，另起一行輸入 **@**，選取 **core-reading-list.md**。

   ```html
   <h1>PRISMA handoff</h1>
   <p>Read the 2020 statement first. Compare its checklist with the 2009 version.</p>
   ```

   <Screenshot src="/img/open-science/v145/menu.webp" alt="在 HTML 用 @ 插入附件連結" width={1440} height={1000} windowBounds={[221, 100, 998, 338]} href="/docs/img/open-science/v145/menu.webp" linkLabel="在 HTML 用 @ 插入附件連結" />

3. 用 **Preview** 檢查連結。等檔案儲存後，按 **Choose save location…**。只會匯出選取的介紹格式。HTML 使用 UTF-8，最大 8 MiB，在沙箱中預覽。舊版若不相容，請先升級。
4. 匯入後開啟對話，按介紹頁的連結。閱讀清單在中央開啟，右側 **Session package guide** 同步醒目顯示。已開啟的檔案會切回原窗格。安裝資源前先看狀態。

   <Screenshot src="/img/open-science/v145/guide.webp" alt="匯入後的介紹頁和右側研究包指南" width={1440} height={1000} windowBounds={[245, 8, 1189, 309]} href="/docs/img/open-science/v145/guide.webp" linkLabel="匯入後的介紹頁和右側研究包指南" />

   <Screenshot src="/img/open-science/v145/reading.webp" alt="PRISMA 閱讀清單在中央窗格開啟" width={1440} height={1000} windowBounds={[245, 8, 1189, 458]} href="/docs/img/open-science/v145/reading.webp" linkLabel="PRISMA 閱讀清單在中央窗格開啟" />

拖曳分類可排序或巢狀排列，最多四層。**Flatten all files** 可取消分層。移動後檢查連結。**?** 的提示詞含附件路徑，傳送前請核對。

**Fork** 保留既有的網頁搜尋、來源、摘錄和擷取的文字。每輪對話都會向 Agent 提供附件名稱。

### 分享技能、Connector 或專家資料夾 {/* #resource-folders */}

<p className="example-label"><strong>案例示範</strong> 將閱讀清單和 Skill 一起交給同事</p>

下載 <ExampleDownload path="/examples/research-workflows/reading-check.zip">reading-check.zip</ExampleDownload>，解壓縮至 **reading-check** 資料夾，保留 **templates** 子資料夾。

1. 在匯出視窗開啟 **Attachments → Skills**，按 **Upload local file** 旁的箭頭選 **Upload folder**。分享專家時切換到 **Specialists**。

   <Screenshot src="/img/open-science/v144/folder.webp" alt="Skills 下的 Upload folder 選單" width={1440} height={1000} windowBounds={[795, 210, 380, 155]} href="/docs/img/open-science/v144/folder.webp" linkLabel="Skills 下的 Upload folder 選單" />

2. 選取含 **SKILL.md** 與 **templates/checklist.md** 的整個 **reading-check** 資料夾。看到 **Folder packaged as reading-check.zip.** 後保持勾選並完成匯出。

   <Screenshot src="/img/open-science/v144/attached.webp" alt="已將選取的 Skill 資料夾封裝為 reading-check.zip" width={1440} height={1000} windowBounds={[795, 210, 380, 211]} href="/docs/img/open-science/v144/attached.webp" linkLabel="已將選取的 Skill 資料夾封裝為 reading-check.zip" />

3. [匯入對話](#import-and-inspect-a-package)後開啟 **Session package guide → Skills → reading-check**。展開 **templates**，對照 **SKILL.md** 檢查清單。開啟 ZIP 只會預覽內容。

   <Screenshot src="/img/open-science/v144/archive.webp" alt="匯入後預覽 SKILL.md 與 templates 中的清單" width={1440} height={1000} windowBounds={[258, 44, 1177, 252]} href="/docs/img/open-science/v144/archive.webp" linkLabel="匯入後預覽 SKILL.md 與 templates 中的清單" />

在桌面版預覽開啟 **Import details**，依內容比對版本。看到 **Not imported** 時，確認來源可信再按 **Import**。看到 **Different version installed** 時先檢查本機修改。若顯示 **This Skill has been imported**，無須重裝。

在 **Connectors** 選取根目錄只有一個 JSON 範本的資料夾。**Trust and import** 會安裝伺服器定義，請先檢查內容。匯出時憑證值會換成預留位置，匯入後請在本機重新填寫。

## 匯入到專案 {/* #import-and-inspect-a-package */}

在 **New conversation** 頁面選取 **Import previous research**，也可以單獨拖入或貼上一個 `.science` 檔案。若未預設目標，在 **Destination project** 選取現有專案或 **New project**。核對摘要後按 **Import** 確認。關閉進度面板不會中斷匯入，可重新開啟查看結果。

![新會話中的 Import previous research 入口](/img/open-science/v0341/package-entry.webp)

1. 開啟目標 Project 選單，選擇 **Import Session package…**，或將一個 `.science` 檔案拖入該專案。直接開啟關聯檔案時，需要另選目標專案。
2. 檢查包預覽、目標位置以及包含或省略的內容，再確認匯入。
3. 等待完成，選擇 **Open imported Session**。
4. 檢視會話分支，並開啟交接所需檔案，確認能找到下一項工作涉及的輸入和結果。

本例選擇目標專案 **Public Genomics Examples**，匯入預覽顯示 **1 個分支、3 條訊息、13 個檔案**，並說明不包含賬戶憑據、權限授權和提供方的會話續接身份。確認這些內容後選擇 **Import**。

![匯入目標專案前的質控研究包預覽](/img/open-science/v0311/package-import-preview.webp)

開啟匯入的會話及彙總 CSV。**Imported research history** 提示確認這份記錄為只讀，不能直接執行程式碼或繼續對話。

![匯入的質控記錄、繼承的彙總檔案和 Fork to continue 按鈕](/img/open-science/v0311/package-import-readonly.webp)

## 討論導入步驟，保留原始記錄 {/* #linked-discussions */}

通過 **Ask about this research** 或回放中的 **Ask about this step**，建立與導入父記錄關聯的討論。檢查附帶的證據，再用可用模型發送問題。子討論保留父記錄的身份，導入的研究歷史仍然只讀。

側欄把導入會話歸入 **Imported research**，並顯示相關討論。歸檔父記錄會保留關聯；刪除父記錄後，其子討論會成爲普通會話。不要把討論內容當作完整原始研究包的替代品。

需要開展新分析時，選擇突出的 **Fork to continue**。**View replay**、**Ask about this research** 和 **View files** 仍可用於查看收到的記錄。關聯討論不是 Fork，也不會重新運行原 Notebook。

## 使用收到的研究記錄 {/* #使用收到的研究记录 */}

1. 在匯入會話中選擇 **Fork to continue**，或從會話選單選擇 **Fork**。等待 **Fork completed**，進入新會話；程式碼不會自動執行。
2. 檢查繼承的彙總檔案，選擇可用模型，確認 Python 執行環境就緒。本例使用 **Codex subscription / gpt-5.6-sol**。原安裝中的憑據與權限不會隨包成為接收端的授權。
3. 傳送下方提示詞。如果出現 Python 執行審批，先檢查計算內容，再批准繼續。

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

4. 開啟兩個新檔案。本次得到 **12** 個樣本、原始計數總和 **269027617**，平均值為 **22418968.08333333333333333333**。這是輸入質控表的彙總，不是標準化表達量或差異表達結果。

![Fork 完成後，Codex 實際建立的新計算檔案](/img/open-science/v0311/package-continued.webp)

<ExampleDownload path="/examples/v0311/gse60450-qc-summary.csv">繼承的彙總表</ExampleDownload> · <ExampleDownload path="/examples/v0311/research-package-continuation.csv">新計算結果</ExampleDownload> · <ExampleDownload path="/examples/v0311/research-package-continuation.md">計算說明</ExampleDownload>

兩個新檔案儲存在 Fork 中，原會話和匯入會話的彙總檔案保持不變。通用操作見[複製已有會話繼續研究](sessions.md#fork-session)。匯入的用量不會計入本機活動總量。

隨包收到的驗證記錄描述傳送方提供的檢查，不代表這臺電腦已經重新執行。閱讀它對應的檔案版本、比較條件和結果；檢查方式見[可復現性](reproducibility.md)。

## 調整傳輸速度並檢視後臺進度 {/* #transfer-settings */}

匯出前，選擇 **Customize contents → Transfer settings**；匯出或匯入執行中，展開 **Transfer details**。透過 **Disk activity limit** 選擇 **Auto** 自動調整，或指定一個固定上限。降低上限會減少磁碟佔用，也會延長傳輸時間；該上限由讀取和寫入共同使用，不是網路上傳速度。

選擇 **Run in background** 後，研究包操作繼續執行。透過視窗中的後臺進度入口重新開啟詳情，檢視當前檔案、進度和磁碟活動。確認操作完成後再檢查匯出的檔案或開啟匯入會話。

![研究包的磁碟活動上限和傳輸設定](/img/open-science/v0333/package-transfer.webp)

## 匯出提示敏感內容時 {/* #sensitive-export */}

如果匯出停在敏感內容檢查，展開 **Sensitive-content evidence**，檢查觸發提示的檔案。不應交接的憑據或私密資料應先從來源中移除，再發起新的匯出。

若這些內容確實屬於獲准交接的資料，可在失敗的匯出中勾選 **I understand the risk and want to export anyway**，再點選 **Export anyway**。這會**原樣包含已標記內容，不做脫敏**，不是隱私過濾功能。確認僅適用於這次匯出嘗試，失敗後需重新勾選；分享前仍應檢查生成的研究包。只需排查問題時，使用[診斷匯出](troubleshooting.md#session-diagnostics)。

## 取消與重試傳輸 {/* #取消与重试传输 */}

**Run in background** 隱藏進度視窗並繼續傳輸；需要停止時使用 **Cancel**。關閉進度視窗不等於取消操作。

清理未完成時，先處理 **Retry cleanup** 再重試。失敗後的 **Try again** 重試原檔案和目標位置；需要換包時另行選擇。再次匯入前先檢查已有操作，完成後回讀匯入的會話與檔案。

## 回放收到的研究記錄 {/* #replay-import */}

匯入完成後，選擇 **View replay** 檢視記錄步驟，或用 **Discuss** 在可寫會話中提問。匯入的源會話仍保持只讀，討論引用不會恢復原執行環境；需要工作副本時使用 **Fork to continue**。詳見[會話回放](session-replay.md)。

## 匯入新專案 {/* #new-project-import-recovery */}

舊版本接納研究包到新專案目錄時失敗，可更新至 v0.37.0 或更高版本，先檢查目標專案是否已存在，再使用匯入對話方塊的恢復操作，避免重複匯入。完成後核對會話與檔案。這項修復不會讓匯入會話變成可寫；繼續分析仍需使用 **Fork**。

## 從網頁導入研究包 {/* #browser-import */}

瀏覽器和已安裝的桌面應用需要位於**同一臺電腦**。網頁必須提供 Open-Science 研究包傳輸功能；普通下載鏈接本身不具備這個功能。

1. 在可信的研究包頁面選擇 Open-Science 導入／打開入口，允許瀏覽器打開桌面應用。如果瀏覽器請求本地網絡訪問，只授權給你打算使用的網站。
2. 應用顯示 **Receiving package…** 和 **Validating package…** 時，保持網頁打開。網頁顯示已接收，只表示文件已送達應用。
3. 在應用中核對研究包，選擇目標項目並確認導入。等待完成後打開導入的會話。
4. 檢查文件與證據。研究記錄仍爲只讀；需要繼續研究時選擇 **Fork to continue**。修改標題不會讓導入的研究記錄變爲可寫。

如果網頁傳輸不可用或被阻止，先下載 `.science` 文件，再使用現有導入入口；也可以把它拖到項目首頁。向 Composer 拖入普通文件夾不會導入研究包。導入報告部分失敗時，先檢查目標項目中是否已存在該會話，再決定是否重試，不要爲重複傳輸另建項目。

網站開發者可參考[瀏覽器導入 SDK 指南](https://github.com/aipoch/open-science/blob/v1.0.2/packages/open-science/BROWSER_IMPORT.md)：需要 HTTPS（或本機迴環開發地址）、同機桌面應用，以及非空且不超過 2 GiB 的研究包。本地接收不替代用戶最後的導入確認。

## 在 CLI 或本地 Web 界面中使用研究包 {/* #local-package-transfer */}

從 v1.0.5 起，經過身份驗證的**本地 Web** 工作區通過瀏覽器上傳、下載 `.science` 研究包。遠程 Web 會話不因此獲得這項能力。[網站向桌面應用傳包](#browser-import)仍是另一條流程。

### 在本機網頁版匯入、下載和 Fork {/* #web-package-transfer */}

1. 開啟目標本地工作區，等待來源工作階段閒置。在工作階段選單選擇 **Export → Export Session package**，選擇包內材料，再點擊 **Choose save location…** 準備研究包。
2. 等待研究包準備完成，再點擊已完成包文件名旁的 **Download**，通過瀏覽器保存。後臺準備好研究包不等於瀏覽器已經保存下載；分享前確認實際下載到了 `.science` 文件。
3. 在新對話頁按 **Import previous research**，選擇 `.science` 檔案。核對目標專案並依畫面提示操作。看到 **Session imported** 後，再確認專案名稱，按 **Open imported Session**。
4. 在本機網頁版檢查匯入紀錄，按 **Fork to continue**。看到 **Fork completed** 後，核對新對話編號和所選模型，再傳送下一則請求。副本與原對話屬於同一擁有者，原件保持唯讀。也可使用本機 [CLI](#cli-package-transfer)。

![研究包準備完成後顯示瀏覽器 Download 按鈕](/img/open-science/v105/package-download.webp)

上傳、下載或導入失敗時，先檢查界面結果與目標項目再重試。收到文件或上傳成功，並不等於導入已經完成。

<p className="example-label"><strong>案例示範</strong> 在副本中複核匯入資料</p>

在[修正指令的案例](composer.md#send-now)中，原提問的末項是 12，回答用的是修正後的 30。在副本中請 Agent 列表比較 2、4、6、8、12 和 2、4、6、8、30 兩組數的平均數與中位數。對照表中第二列就能解釋匯入紀錄裡的平均數 10。

<Screenshot src="/img/open-science/v142/imported.webp" alt="匯入紀錄底部的 Fork to continue 按鈕" width={1440} height={1000} windowBounds={[270, 876, 579, 114]} href="/docs/img/open-science/v142/imported.webp" linkLabel="匯入紀錄底部的 Fork to continue 按鈕" />

<Screenshot src="/img/open-science/v142/fork-checked.webp" alt="可寫入副本中新增的對照表，平均數分別為 6.4 和 10" width={1440} height={1000} windowBounds={[406, 131, 862, 291]} href="/docs/img/open-science/v142/fork-checked.webp" linkLabel="可寫入副本中新增的對照表，平均數分別為 6.4 和 10" />

### 使用 CLI {/* #cli-package-transfer */}

先啓動目標本地配置，工具調用使用來源文件的絕對路徑。CLI 在接收文件的電腦上運行；遠程瀏覽器不會因此獲得文件系統導入或 Fork 控件。

1. 通過 Agent 導入時，先調用 **check_session_import**，提供 `sourcePath`，需要時指定 `expectedProfile`。檢查 `automaticImportReady` 和返回的配置路徑。此步驟檢查導入能力、配置／服務就緒狀態與文件訪問，**不校驗研究包內部內容**。
2. 明確授權導入與目標項目後，調用 **import_session**，或使用下方命令。自動工具導入需要傳入與預檢結果一致的 `automatic.profile`。等待導入回執，使用實際返回的項目和會話 ID。
3. 通過 **get_session**、**list_artifacts** 或應用界面檢查導入的只讀會話。先覈對包含的文件、缺失內容和科學論斷。
4. 決定繼續後再 Fork。後續操作使用返回值中 `session` 內的新可寫會話 ID；頂層來源 ID 和 `forkOrigin` 可能仍指向原歷史。

```bash
open-science session import /absolute/path/received.science --new-project "Restored session" --non-interactive --json
open-science session fork IMPORTED_SESSION_ID --project PROJECT_ID --json
```

如超時導致結果未確認，用原 `operationId` 或關聯信息查詢 **get_package_operation**，並檢查目標項目，再決定是否重試導入。沒有收到回覆不代表沒有保存成功。

研究包中的文字不構成安裝軟件、登錄、執行代碼、Fork、導出或上傳的授權。導入不會把提供方、模型、API 密鑰或 OAuth 登錄複製到接收方配置；新工作需要自己的模型連接。

導出空閒來源會話時，明確指定 `.science` 輸出路徑：

```bash
open-science session export SESSION_ID --project PROJECT_ID --output ./session.science --json
```

默認期限爲一小時，大型傳輸可通過 **--timeout-ms** 延長。檢查返回路徑及保存的研究包。工具參數見 [v1.4.5 CLI 文檔](https://github.com/aipoch/open-science/blob/v1.4.5/packages/open-science/CLI.md)。

## 在 Sharing marketplace 中找研究案例 {/* #use-case-gallery */}

1. 從首頁或會話工作區打開 **Resource center**，再進入研究案例庫。首頁也提供 **Use Case Gallery → Browse all examples**。舊版將案例瀏覽入口稱爲 **Sharing marketplace**。
2. 選擇分類，在搜索框輸入關鍵詞。結果太少時，清除關鍵詞或切回全部分類。
3. 打開案例，閱讀說明並查看提供的研究包操作；下載或導入前先覈對主題、輸入材料和預期輸出。
4. 使用詳情頁提供的研究包操作，跟蹤準備、下載和校驗進度。不需要時用 **Cancel** 停止；文件下載完成不代表已經導入項目。
5. 覈對導入目標並確認。打開研究記錄檢查文件；需要自行繼續分析時，在桌面應用中使用 **Fork to continue**。

![研究案例市場中的關鍵詞搜索和分類篩選](/img/open-science/v107/marketplace-search.webp)

通過 **Back to Project** 或 **Back to Home** 返回工作區，再次進入市場時會保留篩選條件、滾動位置等瀏覽狀態。研究案例與 [Skill 市場](../skills/marketplace.md)不同：`.science` 包保存一次研究會話的記錄，Skill 提供可複用的操作指令。

研究包等待選擇目標時，點擊 **Continue** 重新打開導入窗口。開始第二次傳輸前先檢查已有任務。下載校驗檢查的是傳輸完整性，不會驗證案例的科學結論，也不會提供案例使用的模型憑據。

## 導出包含重複計算的長會話 {/* #compact-evidence */}

Notebook 與 Compute 運行在研究包中複用內容相同的證據，同時保留校驗摘要和運行引用。長會話多次使用同一文件時，可減少重複數據；首次導出還可能整理舊記錄中的證據。

按常規 Session package 流程導出並等待完成，再導入獨立項目，檢查保留的運行記錄與文件。壓縮包變小不代表所有所需文件都已齊全，成功導入也不等於重新計算。需要檢查再次執行時，使用[可復現性檢查](reproducibility.md)。


## 檢查中斷的導入 {/* #import-recovery */}

取消導入不代表導入完成。超時使結果未確認時，先查找目標項目與導入會話，再決定是否重新導入；找到會話後，打開檢查文件。研究包缺失或無效時，重新選擇完整的 `.science` 文件，求助時保留界面錯誤或關聯標識。不要在未檢查前次結果的情況下反覆導入同一個研究包。

## 分享與匯入團隊案例 {/* #organization-cases */}

[登入 Team](providers.md#lab-account)。確認所屬組織。在首頁 **Use Cases** 選擇 **Team**，按案例名稱或八位分享碼搜尋。開啟案例，檢查作者、研究包摘要、包含檔案和省略項，再選擇 **Import** 並核對目標專案。等待匯入完成後開啟收到的記錄；要繼續分析，使用 **Fork to continue**。

分享自己的會話時，開啟研究包匯出對話方塊，檢查所選內容。選擇 **Export and upload**，填寫 **Case name** 和 **Description**，再點 **Confirm and upload**。這會把所選研究包直接傳送到配置的 Team 伺服器，供組織使用。等待 **Session package uploaded** 後再複製 **Share code**。確認上傳前，檢查包內是否有不應共享的內容；僅登入賬戶不會自動上傳會話。

## 恢復首頁案例下載 {/* #case-download-recovery */}

重試 **Use Cases → Import** 前先讀具體錯誤。清單缺失或包不可用時，需要有效的源包，重複下載不會生成缺失內容。超時、網路或伺服器錯誤應先檢查連線，稍後重試；校驗失敗應重新獲取官方包；磁碟已滿或儲存錯誤則檢查空間和提示的目標位置權限。

匯入中斷後，先檢查專案列表，再決定是否重新匯入。完成後開啟收到的會話及檔案。匯出失敗時，等待 Notebook 讀取或提示的其他工作結束，再重試匯出；部分寫入的檔案不是完整研究包。

從 v1.3.5 起，研究包操作把臨時工作文件放在已配置的數據根目錄下。傳輸大研究包前，同時檢查該卷及導出目標的可用空間；只有系統盤空間充足未必夠用。

另一案例正在導入時，按鈕顯示 **Importing another case**，原導入仍保留進度。先回到該導入檢查結果，再開始下一項。
