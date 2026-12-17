---
title: "對話與排隊請求"
last_update:
  date: '2026-12-17'
---

import Screenshot from '@site/src/components/Screenshot';

# 對話與排隊請求 {/* #对话与排队请求 */}

Composer 向當前會話傳送指令與輸入引用，並允許在執行期間準備後續請求。**Queue · Not saved** 表示排隊請求尚未成為已儲存的對話指令。

## 從研究任務建議開始 {/* #research-starters */}

空會話提供 **Find literature**、**Deep paper reading**、**Statistical analysis**、**Scientific plotting** 等快捷任務。使用箭頭或橫向滾動查看更多。

1. 在目標項目中打開 **New**。先保存需要保留的草稿：點擊快捷任務會替換當前草稿，包括先前填入的模板。
2. 懸停在任務上預覽完整提示詞；移開鼠標後恢復原草稿。懸停不會發送請求。
3. 點擊任務將模板放入輸入框。填寫高亮佔位項，例如時間範圍和研究主題；用 **Tab / Shift+Tab** 切換佔位項，也可以修改其他文字。
4. 附加實際論文或數據，等待上傳完成。按自己的問題調整方法、對象與交付要求；模板不會提供證據或示例文件。
5. 檢查完整請求、附件和所選模型，再發送。接受結果前，打開返回的來源與文件覈對。

**Import previous research** 是導入 `.science` 研究包的獨立入口。

<Screenshot src="/img/open-science/v141/quick-task.webp" alt="Find literature 提示詞中的主題與時間範圍佔位項" width={1440} height={1000} windowBounds={[460, 360, 770, 365]} href="/docs/img/open-science/v141/quick-task.webp" linkLabel="Find literature 提示詞中的主題與時間範圍佔位項" />

## 準備可驗收的請求 {/* #准备可验收的请求 */}

在目標專案中選擇 **New**，於 **Ask anything** 輸入請求，說明輸入、希望得到的檔案及方法約束。完整起步示例見[第一個專案](first-project.md)。

| 入口 | 操作 | 傳送前檢查 |
| --- | --- | --- |
| + → Attach files | 選本地檔案並等待上傳 | 目標附件存在且傳輸結束 |
| 附件 chip | 預覽待發輸入 | 名稱與內容正確 |
| 移除附件 | 取消草稿引用 | 不刪除本地原檔案 |
| + → Your files | 選擇已有專案檔案 | 精確檔案/版本，不只看類似名稱 |
| `@` | 選檔案、產物或文獻 | 從建議中選擇實際引用 |
| `/` | 選可用 Skill | 方法相關且前提具備 |
| `#` | 引用本次所需會話歷史 | 不保證包含該會話全部檔案和核心 |
| + → Save as skill | [把已完成分支整理為可複用 Skill](../skills/create.md) | 先結束當前活動；不可用時讀具體提示，完成後核對實際儲存的包 |
| + → Context | 檢視上下文 | 新建未傳送會話可能禁用 |
| + → Review | 在滿足條件時請求審查 | 需已有結果和相容審查能力 |

超過 10,000 字元或 300 行的長純文字貼上會轉為託管附件；出現 **Show in text field** 時可恢復到輸入框。空輸入開頭按上/下瀏覽歷史，重新傳送前檢查附件。

## 選擇開始方式 {/* #选择开始方式 */}

模型選擇器使用已配置模型，推理檔位取決於模型/框架。更改影響後續請求，不改變正在執行的輪次。**Agent controls** 中權限、Auto-review、Specialist、Delegation 各有獨立作用。

| 傳送控制元件 | 用途 | 結果/邊界 |
| --- | --- | --- |
| Send message | 空閒會話中的完整請求 | 儲存使用者訊息並開始 |
| More send options → Plan first | 執行前審閱步驟 | 回應計劃後才繼續批准工作 |
| Side chat | 在獨立標籤中討論，工具受限 | 新草稿繼承會話模型與推理強度，傳送前檢查旁聊中的選擇，見 [Side Chat](delegation.md) |
| Branch | 支援時獨立延續 | 核對繼承歷史與檔案，見[會話](sessions.md) |
| Add message to queue | 執行中準備後續指令 | 送達前仍是 Not saved |
| Cancel run | 停止當前執行 | 等待停止，已儲存結果不自動撤銷 |

## 離線聽寫草稿 {/* #dictation */}

1. 在 macOS 或 Windows x64 上，將游標放在草稿或範本欄位中，按一下 **Send** 旁的 **Voice input**。首次需連網下載語音引擎和基礎模型，支援普通話、英語、粵語、日語和韓語。法語和西班牙語共用一個選用模型，在 **Settings → Model → Local capabilities** 中安裝。
2. 允許存取麥克風，依提示按 **Start dictation**，看到 **Recording…** 後再說話。錄音在本機轉寫。查看即時預覽，按 **Stop dictation** 保留文字，或按 **Esc** 捨棄。這一步不會送出訊息。
3. 切換對話後，請回到開始聽寫的對話或範本欄位。若草稿未變，文字會插回原游標位置。若已編輯，先核對新內容，再用 **Insert dictation** 插入。送出前請檢查專有名詞和數字。

### 在本機網頁版聽寫 {/* #web-dictation */}

1. 在執行 Open-Science 的電腦上登入本機網頁版，點選 **Send** 旁的 **Voice input**。若顯示 **Enable offline dictation** 或 **Update available**，請選 **Open Settings**，在 **Model → Local capabilities** 檢查語音模型。網頁麥克風無法直接啟動模型下載。

   <Screenshot src="/img/open-science/v144/voice.webp" alt="尚未安裝語音模型時，Voice input 顯示 Open Settings" width={1440} height={1000} windowBounds={[452, 500, 782, 304]} href="/docs/img/open-science/v144/voice.webp" linkLabel="尚未安裝語音模型時，Voice input 顯示 Open Settings" />

2. 在支援的 Mac 或 Windows 電腦上選取 **Offline voice input → Install**。其他裝置上的瀏覽器無法使用這台電腦的語音引擎。Linux 桌面版沒有麥克風入口。

   <Screenshot src="/img/open-science/v144/speech.webp" alt="Local capabilities 中的離線語音輸入" width={1440} height={1000} windowBounds={[445, 602, 744, 231]} href="/docs/img/open-science/v144/speech.webp" linkLabel="Local capabilities 中的離線語音輸入" />

3. 模型就緒後，再按 **Voice input**，在瀏覽器的網站設定允許使用麥克風。音訊留在本機。選 **Stop dictation** 後文字會插入原草稿。切換對話會停止錄音，回到原對話即可編輯。選 **Cancel** 或按 **Esc** 捨棄錄音。校對後再按 **Send**。

## 優化問題草稿 {/* #optimize-question */}

在項目的 **Ask anything** 中寫好草稿，點擊 Agent 控制旁的 **Optimize question**。此操作需要已配置且可用的模型，使用 **Settings → Model → Conversation models → Prompt optimization** 中的任務模型；**Same as main model** 表示跟隨 Main。

1. 在草稿中保留研究問題、真實輸入和重要約束。點擊 **Optimize question** 纔會開始，單純輸入文字不會調用優化。
2. 等待改寫結果，也可用 **Cancel optimization** 停止。如果等待期間修改了草稿，較晚返回的結果不會覆蓋你的編輯。
3. 發送前檢查數值、標識符、研究範圍和新增要求。改寫結果會替換輸入框中的草稿，但尚未作爲會話消息發送。
4. 點擊 **Undo optimization** 恢復原文，或直接編輯結果。手動編輯後不再提供這次一鍵撤銷。已移除的粘貼文本附件可能恢復爲行內文字，避免恢復無效的附件鏈接。
5. 確認問題合適後再點 **Send message**。優化失敗時保留原草稿，檢查所選模型，處理後再重試。

<p className="example-label"><strong>案例演示</strong> 保留教學問題的證據邊界</p>

選擇 Codex 後，輸入下面的問題，優化結果保留了五個數值與假設教學場景：

```text
Explain the mean and median of 2, 4, 6, 8, 10 for a hypothetical
teaching example. Why can we not generalize to a population?
Keep it concise.
```

改寫後的問題明確要求說明侷限，不編造參與者、測量值或引用。**Undo optimization** 可恢復原始問題。本例的[項目模板](projects.md#optimization-template)提供了這些約束；問題優化本身不驗證後續答案。

![輸入框中的英文優化結果與 Undo optimization 操作](/img/open-science/v121/optimized-question.webp)

## 傳送明確反饋 {/* #发送明确反馈 */}

<p className="example-label"><strong>示例</strong> 要求計劃補充輸入與輸出檢查</p>

需要計劃補充輸入完整性與結果重開檢查時，可以使用下面的反饋，並按自己的任務調整輸出要求：

```text
Add an explicit before/after SHA-256 check and reopen all three saved
outputs. Use compact sample labels in the plot, and include their exact
original column-name mapping in the CSV/report.
```

透過 **Respond to Plan → Send Plan feedback** 傳送，再批准修改後的計劃。這是計劃反饋，不是佇列送達演示。控制元件與截圖見[計劃](planning.md)。

執行中的任務可用佇列修改下一步，明確變更與保留要求。傳送修正不等於授權新安裝或更大目錄範圍。

## 管理執行中佇列 {/* #管理运行中队列 */}

1. 執行時在 Ask anything 填追問。
2. 點選 **Add message to queue**，展開數量檢視待發內容。
3. **Edit queued message** 恢復到 Composer；若已有草稿，按提示先保留/清空。
4. **Remove queued message** 移除待發項，不取消已送達指令。
5. 拖動手柄，或聚焦後用上下鍵調整順序。
6. 要在本輪補充指令，按該則訊息旁的 **Send now**。
7. 核對回覆是否採用了修正後的要求。

留意 **Sending…** 和 **Stopping…**。若顯示 **Queued message will send after the current run finishes**，訊息會等本輪結束後再傳送。標有 **Not saved** 的文字尚未存入對話，重新整理或關閉前請先複製。若出現分支提示，請核對佇列所屬的分支。傳送失敗時，先處理佇列中原有的訊息，以免重複傳送。

### 在下一次工具呼叫前修正指令 {/* #send-now */}

使用內建 Agent 時，展開佇列，在需要修正的那條指令旁按 **Send now**。它會排在尚未開始的工具呼叫前，已執行的操作不會撤銷。模型確認收到後，執行中的對話裡會單獨顯示這則使用者訊息。確認未送達時，指令會等到下一輪。若送達狀態不明，先複製佇列中的文字並核對對話，再決定刪除或重送。

<p className="example-label"><strong>案例示範</strong> 修正最後一個觀測值</p>

請 Agent 計算 2、4、6、8、12 的平均數和中位數。計算時，把「將最後一個數從 12 改為 30」加入佇列，按 **Send now**。核對回答，平均數應從 6.4 變為 10，中位數仍為 6。交接結果時，把修正後的輸入一併寫清楚。

<Screenshot src="/img/open-science/v142/queued.webp" alt="佇列中的修正指令與 Send now 按鈕" width={1440} height={1000} windowBounds={[389, 793, 891, 195]} href="/docs/img/open-science/v142/queued.webp" linkLabel="佇列中的修正指令與 Send now 按鈕" />

<Screenshot src="/img/open-science/v142/ack.webp" alt="執行過程中單獨顯示的修正訊息" width={1440} height={1000} windowBounds={[400, 84, 862, 228]} href="/docs/img/open-science/v142/ack.webp" linkLabel="執行過程中單獨顯示的修正訊息" />

### 找回草稿或重試目前回合 {/* #retry-turn */}

儲存較慢時，訊息會維持待送出狀態。請等待儲存確認，避免重複送出。追問還在準備時，可按 **Stop** 撤回並找回草稿。看到 **Message not sent**，先檢查輸入框中還原的文字和附件，再傳送。若提示 **Message delivery unconfirmed**，先查看對話裡是否已有這則訊息，以免重複傳送。

若訊息已送出，但最近一輪執行失敗，先排除錯誤並檢查已寫入的檔案或已執行的操作。按該輪的 **Retry**，應用程式會沿用原訊息和原回合，保留已有輸出、錯誤詳情及尚未傳送的草稿和附件。要更改原指令時，請[編輯訊息建立修訂](sessions.md)。

預覽、**Retry** 和編輯後重送都沿用原請求的上傳版本。要用新版，請在新訊息重新附加檔案。

### 在報告生成期間編輯和排序追問 {/* #在报告生成期间编辑和排序追问 */}

修改多條排隊訊息時，先編輯目標請求，再調整順序，最後刪除不再需要的請求：

1. 點選目標條目旁的 **Edit queued message**，該條移入輸入框，並暫時離開佇列。
2. 修改文字後點選 **Add message to queue**，重新核對位置；編輯後的請求可能回到隊尾。
3. 需要提前傳送時，聚焦該條的 **Reorder queued message** 手柄，按 **Space**，用方向鍵移動，再按 **Space** 確認。
4. 對不再需要的提醒或指令，點選旁邊的 **Remove queued message**。
5. 送達後核對已儲存對話中的最終文字和順序。被移除的請求不應作為已傳送指令出現。

![編輯和排序後保留的兩條請求](/img/open-science/local-todo-batch/14-queue-reordered.webp)

檢查已送達請求的內容和順序。標為 **Not saved** 的條目尚未進入已儲存對話，關閉或重啟前請複製重要的未傳送文字。

**Exit queued editing** 結束佇列編輯，文字仍留在輸入框。開始編輯時原條目已經離開佇列，退出不會自動放回。要保留請求，請檢查草稿並重新入隊；要放棄，則清空草稿。

### 編輯時保留附件 {/* #编辑时保留附件 */}

排隊請求包含檔案時，每次重新開啟編輯器，都要確認附件標籤仍在。修改指令後點選 **Add message to queue**。送達後，核對已儲存使用者訊息中的檔案是否為目標輸入；需要確認準確檔案身份時，可以要求計算檔案校驗值。

![編輯後的附件請求已送達，並返回檔案校驗值](/img/open-science/sept11-completion/queue-result.webp)

### 佇列附件提示不可用 {/* #队列附件提示不可用 */}

編輯後的佇列訊息若報 **Managed file or its Session is deleted.**，先檢查附件標籤與 Files 中的原檔案。保留請求文字，在新普通訊息裡重新附加當前檔案，再嘗試執行。不要反覆傳送同一個失效附件引用。新附件也失敗時，保留錯誤和檔案身份，用於診斷反饋。

## 閱讀活動和完成狀態 {/* #阅读活动和完成状态 */}

展開工具卡片檢視引數、程式碼和輸出。完成後開啟請求中指定的結果；如果某步失敗，根據首條錯誤到[故障排查](troubleshooting.md)選擇處理方法。

**Show more** 展開長請求，**Copy message** 和程式碼複製各自內容，**Scroll to end** 返回最新事件，桌面 run-marks 導航長對話中的請求。修改歷史使用者訊息會建立修訂，路徑關係見[會話](sessions.md)。

| 故障 | 檢查 |
| --- | --- |
| Send 禁用 | 文字為空、上傳未完成、會話狀態不可用 |
| 佇列無法編輯 | 先保留/清空現有草稿 |
| 舊分析仍繼續 | 核對已送達還是延後狀態 |
| 計劃批准後仍等待 | 可能另有工具權限 |
| 模型說完成但工具失敗 | 檢查首個故障和實際產物 |

## 複製、下載或放大回答表格 {/* #复制下载或放大回答表格 */}

懸停或聚焦回答表格，顯示 **Copy table**（Markdown、CSV、TSV）、**Download table**（CSV、Markdown）與 **View fullscreen**。選擇所需格式，確認儲存位置並重開檔案，檢查行與表頭。這些操作匯出現有回答，不會重新呼叫 Connector 或建立託管產物版本。

![回答後設資料表的全屏檢視](/img/open-science/guides-walkthrough/60-response-table.webp)

長時間執行的工作可透過[後臺任務](notebook.md)開啟或取消指定執行。佇列中的追問是待送達指令，後臺任務則是已接收執行的工作。收起任務列表不會停止執行。

原始碼：[佇列控制元件](https://github.com/aipoch/open-science/blob/v0.26.0/src/renderer/src/pages/workspace/ComposerMessageQueue.tsx)、[送達邏輯](https://github.com/aipoch/open-science/blob/v0.26.0/src/renderer/src/pages/workspace/workspace-message-queue-controller.ts)。

## 拖入會話附件 {/* #conversation-drop */}

將一般檔案拖入對話即可加入附件，訊息不會自動送出。要[匯入研究包](research-packages.md#import-and-inspect-a-package)，請單獨拖入或貼上一個 `.science` 檔案，請勿混入其他附件。

等上傳完成後，依序核對檔名。模型收到的是依加入順序排列的檔案引用，指向加入時的版本。修改原檔後，請重新附上新版並說明要用哪一份。支援的圖片會直接交給視覺模型。若提示某張圖片無法讀取，其他附件仍可用。分析該圖前請先換成可讀的檔案。

## 拖拽檔案建立引用 {/* #drag-file-mention */}

從 **Files** 拖動檔案卡片，或把已開啟產物的檔案標題拖入 Composer。確認草稿中出現了正確檔案的引用，補充問題後再傳送。拖入只會新增草稿上下文，不會直接發起請求；新會話也可從 Files 面板引用檔案。傳送前核對專案與檔案。

## 回答澄清問題 {/* #clarification-questions */}

先查看每個問題的標註：**Single select** 只能選一個選項，**Multi select** 可以選多個。根據該問題選擇答案；較長的選項列表可在卡片內滾動。提交後，可展開歷史答案查看完整問題、回答和選項。

需要其他回答時用 **Type your own answer**；希望 Agent 決定時選 **Let the agent decide**；不回答則選 **Skip**。自行輸入會替代選項選擇。多道問題用 **Next** 和 **Back** 前後檢查，最後點選 **Finish** 提交。僅選中選項會儲存草稿，不代表已經完成回答；等待卡片結束、任務繼續後再判斷是否需要補充。

問題卡片用於澄清研究需求，不等於授予工具權限，也不替代單獨的 Plan 批准。

## 處理阻塞時保留草稿 {/* #draft-recovery */}

排隊消息報錯時，先閱讀提示並使用提供的撤銷操作，再編輯或重發。退出／重新加載警告可能表示仍有未發送的草稿；返回處理，或明確選擇丟棄。拖入文件夾時會提示選擇其中的文件：打開文件夾，選擇需要的文件，等待附件標籤出現。

模型或 Connector 憑據過期時，按該服務顯示的恢復入口處理，再返回原會話檢查狀態。上一條回覆可能仍在運行時，不要重複發送相同請求。遠程網頁會話也支持用 `@` 引用產物；發送前核對文件和版本。

## 跳過澄清問題 {/* #skip-question */}

使用 **Skip** 跳過當前問題，或在其菜單中選擇 **Skip all** 跳過剩餘問題。**Let the agent decide** 表示讓代理代爲選擇，是不同的回答。遇到錯誤後，先檢查已保存的回答歷史和會話是否恢復，再次提交前確認狀態。

## 按錯誤提示恢復請求 {/* #request-recovery */}

閱讀 Composer 旁的錯誤提示，使用其中的恢復操作。提供商錯誤需要覈對所選賬號或模型，環境錯誤需要檢查提示指出的運行時，輸入錯誤需要檢查草稿或附件；會話和內部錯誤也有相應恢復入口。重新發送前，先保留草稿並檢查當前回合狀態。

後臺任務仍在收尾時，追問可能暫時排隊。查看其顯示狀態，不要反覆點擊 Send。恢復後，在原定會話中確認新請求和結果。
