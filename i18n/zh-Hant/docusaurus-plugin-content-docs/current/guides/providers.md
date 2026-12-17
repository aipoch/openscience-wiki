---
title: "提供商與本地模型配置"
last_update:
  date: '2026-12-17'
---

import Screenshot from '@site/src/components/Screenshot';

import ToolOperationGroup from '@site/src/components/ToolOperationGroup';

# 提供商與本地模型配置 {/* #提供商与本地模型配置 */}

## 選擇訪問方式 {/* #选择访问方式 */}

![Open-Science v1.3.5 的雲端與本地模型服務選擇](/img/open-science/v1.3.5/provider-picker.webp)

在 **Settings → Model → Add provider** 中，可選擇訂閱、官方 API、雲端網關、本地預設或 **Custom Gateway**。可選項取決於當前 Agent；有對應預設時優先選擇它，並在保存前檢查協議兼容性。

| 選擇 | 需要準備 | 繼續前檢查 |
| --- | --- | --- |
| Codex subscription | 相容的 Codex 登入 | 檢查 `Codex authentication`；匯入現有登入會將認證複製到 Open-Science |
| 官方 API | 提供方及所選模型的使用權限 | 確認提供方、適用區域和所需 API key；Kilo 也支援匿名接入 |
| Custom Gateway | 相容端點、準確的模型標識，以及服務要求的 API key | 向閘道器維護者確認 API 格式及模型能力 |

選擇 **Import existing Codex sign-in**，將本機可用的登入複製到 Open-Science。匯入可包含相容的非秘密本地迴環路由，其他全域配置、Skills 和會話保持獨立。在 **Advanced settings → Transport** 保留 **Auto (recommended)**，除非連線需要其他傳輸方式。

## 選擇提供商區域或免費目錄模型 {/* #provider-regions */}

使用 **SenseNova** 時，先在提供商表單中選擇 **China** 或 **Global**，再選擇模型。填寫該區域對應的 API key，核對模型列表，點選 **Save**，等待連線驗證成功後提交修改。切換區域可能同時改變地址和可選模型，另一區域的金鑰或模型名未必可用。

使用 **OpenRouter**、**OpenCode Zen** 等閘道器時，只選擇當前框架目錄中實際提供的免費模型條目，並按服務要求配置賬號和憑據。免費條目仍可能有用量限制，也不代表支援全部工具或圖片輸入。不要給任意模型 ID 自行新增 `:free`。先傳送一個小請求，核對返回模型和結果，再用於研究任務。

## 接入已有 Codex 訂閱 {/* #接入已有-codex-订阅已实操路径 */}

1. 開啟 **Settings → Model → Add provider**。
2. 將 **Provider type** 設為 **Codex subscription**。
3. 在 **Codex authentication** 中選擇 **Import existing Codex sign-in**。電腦需要已有可用登入。該操作複製認證到應用配置，不匯入其他 Codex 會話和 Skills。
4. 點選 **Save**。提供方顯示 **Testing…** 時等待檢查結束；僅出現一行配置不代表已連通。
5. 確認提供方顯示 **Connection verified** 和認證已匯入的提示。已釋出版本的介面名稱可能尚未使用連字元。
6. 在 **Main model** 選擇訂閱可用模型。例如，賬號提供 **gpt-5.6-sol** 時可選擇該條目。有多個提供方時，同時核對模型名稱和提供方。
7. 開啟專案傳送範圍明確的請求。連線測試檢查認證，實際回覆檢查請求鏈路。確認該會話中出現回覆及適用的工具審批請求。

![訂閱連線已驗證，並選定主模型](/img/open-science/walkthrough-2026-09-08/70-codex-subscription-connected.webp)

| 提供方行操作 | 使用時機 | 檢查結果 |
| --- | --- | --- |
| **Check Codex login** | 懷疑已儲存登入過期 | 等待顯示已驗證或具體失敗狀態 |
| **Re-import Codex login** | 外部登入更新後，希望更新應用中的副本 | 重新匯入並檢查認證 |
| **Edit** | 檢查認證方式或傳輸設定 | 點選 Save，等待驗證成功後提交修改 |
| **Delete** | 移除不再使用的提供方 | 取決於是否仍被依賴；仍被使用的提供方可能無法刪除 |

**Testing…** 不表示失敗，**Connection verified** 也不表示所有模型與工具均已執行成功。匯入失敗時，先完成支援的 Codex 登入流程再重試；不要將認證 JSON 貼上到提示詞或文件中。


智慧體執行時負責執行任務，模型提供方負責提供模型。安裝 Codex 不會自動完成模型連線。首次設定中，本頁位於 Agent runtime 之後；完成設定後可透過 **Settings → Model** 管理模型訪問。

如果匯入提示缺少儲存在檔案中的 Codex 登入，應透過受支援的 Codex 登入流程完成登入，再重試 **Re-import Codex login**。僅儲存在外部憑據庫中的登入不一定能作為檔案匯入。

## 更新或移除 API 憑據 {/* #更新或移除-api-凭据 */}

服務端更換金鑰後，在 **Settings → Model** 找到對應提供方，點選 **Edit**，將新金鑰填入 **API key** 並點選 **Save**。編輯時留空會保留舊金鑰，不表示清除。先等待連線驗證成功，再提交修改；若顯示認證失敗，先核對服務地址、金鑰所屬賬號和有效期，再重試。

確認 **Connection verified** 後，用該提供方完成一個小請求。只移除不再被使用的提供方：點選 **Delete** 並核對確認框名稱。刪除應用中的配置不會替你撤銷服務端金鑰。

## Custom Gateway：逐項填寫 {/* #custom-gateway逐项填写 */}

![自定義閘道器的必填項錯誤](/img/open-science/walkthrough-2026-09-08/08-model-required-fields.webp)

先選擇 `Custom Gateway`。切換型別時，顯示名稱可能保留上一型別的值，因此需要手動檢查名稱。

| 欄位或控制元件 | 填寫方式與行為 |
| --- | --- |
| `Provider type` | 選擇提供方型別，並改變後續表單 |
| `Name`／`Provider name` | 可選顯示名，例如 `Research gateway`，不是模型標識 |
| `Base URL` | 必填網關根地址。優先使用 HTTPS；通過校驗的自定義提供方支持遠程 HTTP，但有明文傳輸提示，保存後會共享 Agent/Notebook 網絡許可。填寫運營方提供的真實地址 |
| `API format` | 選擇 Chat Completions、Messages 或 Responses，旁邊的路由幫助識別協議 |
| `API key` | 遠端閘道器需要填寫；無需認證的本地迴環閘道器可留空。如果本地服務啟用了認證，仍需填寫真實憑據 |
| 眼睛／`Show API key` | 切換當前輸入的可見性；截圖和分享前保持隱藏 |
| `Model` | 必填端點接受的準確模型標識；截圖中的 `demo-model` 僅為佔位示例 |
| `Context window` | 可選上下文上限；留空使用提供方預設值 |
| 上下文預設 | 32K、64K、128K、200K、256K、1M；選擇 128K 時填入 `128000` |
| `Advanced settings` | 展開或收起能力與詞元限制欄位 |
| `More information`（i） | 檢視相鄰欄位的幫助說明 |
| `Back` | 返回 Agent runtime；表單草稿由引導流程儲存，可在返回時保留 |
| `Test & continue` | 先檢查必填項，再在輸入有效時儲存並測試；有效且成功的驗證結果才允許進入下一步 |

API 格式選單包含：

- **Chat Completions**：`/v1/chat/completions`。
- **Messages**：`/v1/messages`。
- **Responses**：`/v1/responses`。

這些路由用於區分協議，不是要求把所有路由都拼進 Base URL。閘道器支援一種格式不等於支援另外兩種。

<ToolOperationGroup>
<summary>高階欄位與條件顯示</summary>

遠程 HTTP 自定義網關需要先閱讀提示、校驗連接並保存提供方。若提示允許列表中缺少目標地址，檢查並重新保存後再試。訪問範圍和撤銷方式見[共享模型地址](network.md#model-destinations)。

### 高階欄位與條件顯示 {/* #高级字段与条件显示 */}

| 欄位或控制元件 | 設定方法 |
| --- | --- |
| `Image input` | 只有閘道器和模型都接受圖片輸入時才啟用 |
| `Thinking mode` | 只有閘道器和模型接受思考或推理強度控制時才啟用 |
| `Supported effort levels` | 啟用思考後顯示；選擇實際支援的檔位，不要僅憑模型名稱判斷 |
| `Reasoning request format` | 使用 Chat Completions 且思考已啟用時出現；按閘道器要求選擇引數格式 |
| `Maximum input tokens` | 獨立的最大輸入詞元數；留空使用預設值。預設為 32K、64K、128K、200K、256K、1M |
| `Maximum output tokens` | 獨立的最大輸出詞元數。預設為 4K、8K、16K、32K、64K、128K |

啟用 **Thinking mode** 後可配置支援的推理強度。使用 **Chat Completions** 時，還應選擇端點支援的推理請求格式。這些宣告需要與提供方 API 能力一致。


</ToolOperationGroup>

### 測試閘道器配置 {/* #跟着操作 */}

1. 選擇 Custom Gateway，展開 Advanced settings。
2. 填入提供方給出的 Base URL 和準確模型 ID，並按要求填寫 API key。缺少必填項時會出現行內錯誤，並留在當前頁。
3. 填寫可識別的顯示名。準備真實連線時，使用提供方給出的真實端點和模型；演示佔位值不能透過連線測試。
4. 選擇一個上下文預設，檢查輸入框中的數值。
5. 僅在實際支援時啟用 Thinking mode，觀察新增欄位；切換 API format 可能改變欄位集合。
6. 需要金鑰時私下填寫並保持隱藏，準備向提供方發起請求時點選 `Test & continue`。
7. 等待結果。驗證期間顯示 `Testing connection…` 並阻止重複提交。適用的訂閱流程會顯示 `Sign in & continue`、`Waiting for sign-in…` 和 `Cancel sign-in`。

## 連線本地模型端點 {/* #连接本地模型端点 */}

<p className="example-label"><strong>示例</strong> 透過 Ollama 接入本地 Qwen 模型</p>

本地模型服務獨立於 Open-Science 運行。新建連接時可使用對應的[本地預設](#gateway-local-presets)；下面保留使用 Ollama 與 OpenCode 的 **Custom Gateway** 配置案例。安裝 Python Notebook 解釋器不會安裝模型服務。

### 啟動服務並下載模型 {/* #启动服务并下载模型 */}

安裝 [Ollama](https://ollama.com/download)，在終端啟動僅限本機訪問的測試服務：

```sh
OLLAMA_HOST=127.0.0.1:11435 OLLAMA_CONTEXT_LENGTH=32768 ollama serve
```

保持該終端執行，在另一個終端下載模型：

```sh
OLLAMA_HOST=127.0.0.1:11435 ollama pull qwen3:0.6b
```

等待下載完成。服務已啟動但模型尚不存在時，應用可能提示 **Test failed: the configured model was not found.** 完成下載、確認模型 ID 後，再點選 **Test connection**。

### 填寫提供方設定 {/* #填写提供方设置 */}

開啟 **Settings → Model → Add provider**，填寫：

| 欄位 | 本地連線示例 |
| --- | --- |
| Provider type | Custom Gateway |
| Name | Local Qwen demo |
| Base URL | `http://127.0.0.1:11435` |
| API format | Chat Completions（`/v1/chat/completions`） |
| API key | 本例無需認證的迴環端點可留空；有認證的閘道器必須填寫實際憑據 |
| Model | `qwen3:0.6b` |
| Context window | `32768`，與執行中的服務一致 |
| Advanced settings → Maximum output tokens | `4096` |
| Image input / Thinking mode | 此文字示例保持關閉；只有模型和閘道器支援時才啟用 |

![本地地址、介面格式與準確模型 ID](/img/open-science/non-workflow-completion/08-local-provider-form.webp)

表單會爲網關根地址補上 `/v1`。`localhost`、`127.0.0.1`、`[::1]` 等迴環服務若無需認證，可留空 API key；遠程網關仍需 API key。優先使用 HTTPS；保存通過校驗的遠程 HTTP 會[共享網絡許可](network.md#model-destinations)。選擇服務器實際支持的 API 格式。

輸出預算需要為輸入和會話歷史留下空間。Maximum output tokens 留空時，OpenCode 會自行預留輸出預算；對於較小的上下文視窗，過大的預留可能造成反覆壓縮。表單中的上下文大小也應與模型服務實際分配一致，僅修改表單不會改變 Ollama 的執行配置。

### 選擇相容 Agent 並檢查實際回覆 {/* #选择兼容-agent-并检查实际回复 */}

在 **Settings → Agent** 中，若未安裝 OpenCode，選擇 **OpenCode → App-managed download**。安裝後點選其卡片並確認 **Switch**，再回到 **Model** 選擇本地模型。先新建會話傳送簡短的連線檢查，再用於研究任務。確認請求實際結束；儲存配置或連線測試成功，不代表科學推理、工具呼叫或影象輸入已經可靠。

本例透過配置的本地端點和 OpenCode 正常完成請求，返回 **Local model connected.**，驗證的是文字連線，不是生物醫學分析。

![本地模型連線檢查正常完成](/img/open-science/non-workflow-completion/09-local-model-reply.webp)

使用期間保持模型服務執行。Agent 在另一臺主機執行時，`localhost` 指向那臺主機；瀏覽器可以訪問某個地址，不代表 Agent 同樣可以訪問。

### 核對真實工具呼叫 {/* #核对真实工具调用 */}

<p className="example-label"><strong>示例</strong> 檢查本地模型的 Notebook 工具呼叫</p>

連線成功後，用結果已知的小任務檢查工具路徑。可要求 Agent 透過 Python Notebook 實際執行以下程式碼，而不是直接給出算術答案：

```python
print(8664 + 18515)
print((8664 + 18515) == 27179)
```

這些數字對應 GSE60450 第一個樣本的零計數與檢出基因數。檢查權限面板中的程式碼，批准後開啟 **Notebook**，核對輸出 **27179 / True**。

![本地模型發起的 Notebook 程式碼與真實輸出](/img/open-science/priority-completion/21-local-model-python-result.webp)

如果本地模型提出不存在的輔助模組，先檢查程式碼，再明確提供上方無依賴程式碼。確認 Notebook 實際執行並返回預期結果後，才繼續較複雜任務；一次小計算不能保證完整分析可靠。

## 無法繼續時 {/* #无法继续时 */}

| 現象 | 檢查方向 |
| --- | --- |
| 必填提示 | 補齊提示指出的欄位，僅有顯示名不夠 |
| 安全儲存不可用 | 解鎖或授權系統憑據庫，恢復後才能儲存金鑰 |
| 連線或認證失敗 | 檢查憑據、端點、協議，以及當前賬號對該模型的權限 |
| 提供方在測試中改變 | 檢查當前選擇後重新測試；過時結果不能完成設定 |
| 登入被取消 | 準備好後重新開始，取消不等於連線成功 |
| 執行時已安裝但模型不可用 | 繼續完成模型連線；安裝執行時和授權模型是兩個步驟 |

### 查詢 HTTP 報錯 {/* #查询-http-报错 */}

遇到 400、401、403、404、429 或 5xx 響應時，檢視 [HTTP 故障排查表](troubleshooting.md#http-错误400403429-与-5xx)，同時記錄返回錯誤的服務與詳細訊息。

原始碼：[ProviderForm.tsx](https://github.com/aipoch/open-science/blob/v0.26.0/src/renderer/src/pages/settings/ProviderForm.tsx)、[ProviderStep.tsx](https://github.com/aipoch/open-science/blob/v0.26.0/src/renderer/src/pages/onboarding/ProviderStep.tsx)。

## v0.31.0 及後續版本如何儲存提供方修改 {/* #validated-provider-save */}

提供方修改先經過連線驗證，透過後才提交儲存。點選 **Save** 後等待結果，確認成功再關閉表單。驗證失敗不會替換原有可用配置。已儲存的連線在請求中被拒絕時，可用狀態會更新；檢查憑據和端點後重新測試。**Conversation models**、**Classification models** 和 **Local capabilities** 用途不同，詳見[模型設定](models.md#classification-models)。

## StepFun 與區域選擇 {/* #stepfun-regions */}

在提供方目錄選擇 **StepFun** 或 **Step Plan**，確認所需區域及憑據，再檢查模型目錄。v1.4.1 默認提供正式版 **Step 5**，包含 1M 上下文、64K 輸出上限、圖像輸入及五檔推理強度；**Step-5 Preview** 保留爲獨立選項。實際可用性取決於賬戶、端點和當前 Agent。

儲存並檢查連線後，才在需要使用它的會話中選擇該模型。已有提供方保留原先端點；應用升級不會替你切換區域或主模型。

## 更新後的服務商目錄 {/* #provider-catalog-updates */}

v0.33.0 目錄加入 **Xiaomi MiMo v2.6**、**xAI Grok 4.7**，並更新 **OpenCode Zen** 和 **Go**。新建 MiMo 配置預設使用 `mimo-v2.6-pro`，原有 v2.5 選項仍保留。Grok 4.7 成為 xAI 的新預設模型，舊模型 ID 仍在列表中。

選擇當前 Agent 實際提供的模型，檢查輸入和推理選項，再傳送一個小請求。目錄預設值不會更改所有已有會話的模型，也不保證賬號擁有使用權限。主會話可以保留 Codex，另行配置[分類服務](models.md#classification-models)。

## 新增模型目錄選項 {/* #catalog-models */}

使用 OpenAI API 金鑰或任一種 Codex 訂閱登入方式時，可選 **GPT-6.3 Astra**。上下文為 1,050,000 個 token，單次輸出上限為 128,000 個 token。推理強度可選 **low / medium / high / xhigh / max**。OpenAI 預設模型不變。

v0.33.1 的提供商目錄新增 **GPT-6** 和 **Claude Opus 5.5**。開啟對應提供商的模型列表，選擇當前框架與賬戶支援的條目。出現在目錄中不代表賬戶已獲得權限，也不會自動切換已儲存的 Main 模型。更換後先驗證連線併傳送一個小請求，再用於研究。

**MiniMax M3.1 Flash** 已爲正式多模態模型，支持 1M-token 上下文，並在兩個 MiniMax 區域提供。選擇簽發密鑰的區域、模型並測試保存的配置；v1.0.2 修復了它通過 Codex 使用內置連接時的問題。模型目錄中仍保留 **Claude Sonnet 5.5**。選擇目錄條目不會自動替換已保存的主模型。

v0.34.1 在 Codex 模型目錄中增加 **gpt-6.1-sol**。在模型選擇器中主動選擇後，先傳送一個小請求確認賬號可用；升級不會自動替換已儲存的主模型。

v0.35.0 擴充套件 **OpenCode Zen** 模型目錄，並補充 Jev 分類支援。按所需用途檢查對應選擇器：可用於分類的模型不會自動成為 Main model。除非主動修改，否則保留原主模型；分類設定見[模型配置](models.md#classification-models)。

### MiniMax M4 {/* #minimax-m4 */}

新建 MiniMax 連線預設選擇 **MiniMax M4**。使用前核對區域和已儲存的模型。M4 支援 100 萬 token 上下文、圖片輸入和五種推理強度。內建 Agent 使用 M4 時還可接收影片。

## 新增 Requesty {/* #requesty */}

1. 開啟 **Settings → Model → Add provider**。
2. 在 **Provider type → Official API** 下選擇 **Requesty**。內建條目已經提供服務地址，不需要另填 Custom Gateway URL。
3. 檢查 **Name**，在 **API key** 中填寫自己的 Requesty 金鑰。**Get an API key** 會開啟 Requesty 的金鑰管理頁，填寫後保持金鑰隱藏。
4. 檢視 **Supported models**，點選 **Test connection** 或 **Save** 並等待驗證。未填寫金鑰時，這些按鈕不可用。
5. 提供商成功儲存後，在目標模型選擇器中選擇可用模型，傳送一個小請求。確認實際收到回答，再開始研究。

![官方提供商表單中的 Requesty、必填金鑰及支援的模型](/img/open-science/v0351/requesty-form.webp)

Requesty 使用 `https://router.requesty.ai`；實際可用的協議和模型取決於當前 Agent。訪問權限和額度由 Requesty 賬號決定。新增提供商不會自動替換已儲存的 Main 模型。v0.35.1 同時更新了 OpenRouter 目錄，應以當前選擇器為準，不要照抄舊截圖中的模型 ID。

## 恢復模型連接 {/* #credential-recovery */}

憑據過期或無效時，使用提示中的恢復入口，更新對應提供商並測試，再返回同一會話。只有恢復確實需要你處理時，Composer 纔會被阻塞。保留草稿，重發前檢查上一輪是否仍在運行。Codex 訂閱模型的上下文用量按所選模型報告的容量顯示，可能與舊版估算不同。

## 選擇 Kimi K3.1 Pro {/* #kimi-k31 */}

v1.0.3 在提供方模型目錄中加入 Kimi K3.1 Pro。打開目標提供方的模型選擇器，選擇可用條目後測試連接。模型是否可用仍取決於當前 Agent 框架、端點和賬號；列入目錄不等於賬號已取得訪問權限。

## 在內置 Agent 中使用 Codex 訂閱 {/* #builtin-codex-subscription */}

v1.2.1 的 **Open-Science Agent** 支持 Main 和 Subagent 使用導入的 Codex 登錄狀態，或在 Open-Science 內完成登錄的賬戶。獨立的 **Codex** 運行時仍然可用，不必爲了升級而切換。

1. 在 **Settings → Model → Conversation models** 中添加或打開 **Codex subscription**，完成界面提供的登錄或現有登錄檢查。未找到登錄時，通過該提供方的恢復入口登錄。
2. 完成正在運行的任務後，在 **Settings → Agent** 選擇預期框架。此設置跨項目生效。
3. 爲 Main 選擇 Codex 提供方和模型。**Subagent** 可選擇 **Same as main model**，或按需選擇兼容的固定模型。
4. 先發送一個簡短請求並檢查真實回覆，再開始研究。檢測到登錄、保存配置和成功執行是不同狀態。

Anthropic 模型目錄還新增了支持 1M 上下文的 **Claude Fable 5.2**。目錄中存在模型不代表賬戶已有權限，也不會自動替換 Main。


## 連接對應區域的 CodeBuddy 訂閱 {/* #codebuddy-subscription */}

選擇 CodeBuddy 訂閱時使用 CodeBuddy 運行時。在 **Settings → Model** 中選擇對應的 **CodeBuddy (China)** 或 **CodeBuddy (International)** 賬戶，區域應與準備使用的訂閱一致。

按表單提供的入口連接已有登錄，或通過瀏覽器登錄。使用已有登錄時，先在 CodeBuddy CLI 登錄所選站點，再選擇 **Connect**；只有 WorkBuddy 配置不等於已經完成 CodeBuddy CLI 登錄。選擇瀏覽器登錄時，完成賬戶流程後返回 Open-Science。

等待連接驗證和賬戶可用模型列表，再選擇可用模型發送一個簡短請求。如果站點或登錄不匹配，修正該賬戶連接並刷新；提供商條目保存成功不代表模型一定可以調用。

### 在首次設定時連接 CodeBuddy {/* #codebuddy-welcome */}

在 **CodeBuddy** 卡片選取帳戶所屬站點（**CodeBuddy (China)** / **CodeBuddy (International)**）。Open-Science 會沿用已安裝的 CLI，若缺少則從設定的 npm 來源安裝受管執行環境。依 CodeBuddy CLI 提示登入，系統會一併設定 Agent、站點訂閱及預設模型。只有 CodeBuddy 能使用此訂閱。

## 連接 Team 帳戶 {/* #lab-account */}

Lab 已更名為 **Team**。升級後需要重新填寫伺服器位址並登入一次，原有案例和技能仍保留在原伺服器上。

在執行 Open-Science 的電腦上，開啟桌面應用程式或[本機網頁版](../reference/server.md#local-web-tools)。進入 **Settings → Team → Connection**，在 **Server address** 填入組織提供的位址，依序按 **Test connection** 和 **Save**。選取 **Sign in with browser**，保留發起登入的頁面，授權後回到該頁。遠端網頁工作階段無法發起此登入。

<Screenshot src="/img/open-science/v143/team.webp" alt="本機網頁版的 Team 伺服器位址與連線測試" width={1440} height={1000} windowBounds={[240, 156, 960, 323]} href="/docs/img/open-science/v143/team.webp" linkLabel="本機網頁版的 Team 伺服器位址與連線測試" />

確認登入帳戶，在 **Models** 查看獲分配的模型，在 **Usage** 查看用量。選取可用的 Team 模型並傳送一個簡短問題。按 **Refresh models** 可以重新整理清單。若清單為空，請確認團隊是否已為此帳戶分配模型。

使用 Team 模型的請求會經過設定的 Team 伺服器。請參閱[分享 Team 案例](research-packages.md#organization-cases)。

[與團隊分享文獻](library.md#team-literature) · [團隊期刊資料集與引文樣式](journal-datasets.md#team-styles)

## 重新整理提供商模型列表 {/* #refresh-models */}

在 **Settings → Model** 新增或編輯官方提供商。在 **Supported models** 下，使用可用的 **Refresh model list**。先填寫所需 API 金鑰、地區和模型目錄引數，檢查返回列表，儲存目標提供商配置，再選擇可用的 Main 模型併傳送一個小請求。

重新整理失敗會保留舊列表。根據具體錯誤處理：可能需要模型目錄讀取權限、正確地區的金鑰、完整的工作區引數，或在限流結束後再試。查到模型列表不代表每個模型都能成功響應。如果提供商不支援線上重新整理，使用隨應用提供的列表，或正確配置自定義端點。

![重新整理提供商模型列表](/img/open-science/v1.3.1/provider-model-refresh.webp)

## 連線 Kilo Gateway，金鑰可選 {/* #kilo */}

1. 開啟 **Settings → Model → Add provider**，選擇 **Kilo Gateway**。
2. 需要使用 Kilo 賬戶時填寫其 API key。使用匿名接入時留空，再點 **Refresh model list**。它會不帶賬戶憑據訪問 Kilo，列出該連線有資格使用的模型；可用模型和限制可能變化。
3. 檢查 **Supported models**，然後點 **Save**。檢查 **Main model**，選擇你打算使用的提供商與模型。
4. 先發一個小請求並確認完成，再開展研究。目錄重新整理不等於推理測試，也不保證工具、影象輸入或不限量免費使用。

在 **Model provider** 點 **Skip**，會新增不帶 API key 的 Kilo Gateway，並繼續到 Notebook runtime。完成後，**Main model** 可能顯示 `kilo-auto/free`。傳送第一則訊息前，開啟 **Settings → Model**，檢查實際選中的提供商與模型；如果打算使用 Codex 訂閱，就切換到對應連線。Skip 不會驗證模型能否完成請求。 升級會保留已有憑據和 Main 模型選擇。

傳送給 Kilo 模型的查詢和會話材料會交給 Kilo 服務。無金鑰的目錄查詢仍是聯網請求。重新整理失敗保留原列表；檢查錯誤後重試，不要自行猜造模型 ID。

![Kilo Gateway: API key optional and refreshed model catalog](/img/open-science/v1.3.3/kilo-catalog.webp)
## 重新整理 CodeBuddy 推理強度選項 {/* #codebuddy-reasoning */}

CodeBuddy 在登入和重新整理模型目錄時發現各模型支援的推理強度。在 **Settings → Model** 開啟已連線的提供方，選擇 **Refresh model list**，再選擇目標模型。強度選擇器僅提供該模型報告支援的級別，切換模型後可用選項可能變化。如果缺少預期選項，檢查連線並重新整理，不要假設所有模型都支援相同級別。

v1.3.4 的智譜官方目錄也加入 **GLM-5.4**。重新整理對應提供方目錄，檢查賬號實際可用的模型。目錄中出現模型仍不代表已經獲得相容的訪問權限或完成請求。

## 雲端網關與本地模型預設 {/* #gateway-local-presets */}

1. 打開 **Settings → Model → Add provider**，搜索服務名稱並選擇對應條目。訂閱選項會優先展示；條目是否可用仍取決於當前 Agent。
2. 連接雲端服務時，填寫下表中的專用字段。保持憑據隱藏，保存前確認請求將發送到哪裏。
3. 使用本地預設時，先獨立啓動模型服務，再選擇 **Ollama**、**LM Studio**、**llama.cpp**、**vLLM** 或 **Magpie**，並覈對 **Base URL**。選擇預設不會安裝服務軟件或下載模型。
4. 有 **Refresh model list** 時可刷新列表，檢查準確的模型 ID、顯示名稱、上下文長度和推理設置。發現結果是端點報告的模型，不代表每個模型都能通過當前 Agent 運行。
5. 點擊 **Save**，等待連接驗證，再爲所需角色選擇已保存的模型。正式研究前先發一個小請求；添加服務不要求替換已經可用的 Codex 主模型。

| 服務 | 需要覈對的字段 |
| --- | --- |
| Cloudflare AI Gateway | **Connection mode**、**Account ID**、**Gateway ID** 及對應令牌。REST 使用具有 Workers AI Read 權限的令牌；Anthropic Messages 使用 AI Gateway Run 令牌，並需在 Cloudflare 配置已保存憑據或 Unified Billing |
| AWS Bedrock | **Region**、**API format**、Bedrock API 憑據，以及該區域可用的模型或推理配置 ID；此表單不是 AWS access-key/secret-key 對 |
| Microsoft Foundry | **Azure resource name or endpoint**、匹配的 API 格式、資源憑據及已部署的模型 ID |
| Vectrust | **Endpoint**、**API format**、憑據及適合該路由的模型 |
| 本地預設 | 實際服務地址、可用模型 ID，以及服務要求的憑據；loopback 指向運行 Open-Science 後端的計算機 |

經雲端網關路由的模型請求會發送給該服務。本地預設也會向你配置的地址發請求；另一臺機器上的服務不屬於本機運行。模型不可用時先閱讀原因，處理對應條件後再試。

使用 **Magpie** 時，檢查模型目錄返回的上下文大小、輸出上限、推理強度及圖像輸入能力，不要只憑預設名稱推斷。保存並測試實際連接，發送工作前確認所選模型。
