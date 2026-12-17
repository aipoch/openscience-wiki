---
title: "製作與分享研究影片"
last_update:
  date: '2026-12-17'
---

import Screenshot from '@site/src/components/Screenshot';

# 製作與分享研究影片

Open-Science 根據已完成對話的快照製作解說影片。模型撰寫腳本，不會重新執行分析或驗證結論。預設在本機產生英文旁白，也可選用外部語音。

## 準備會話與旁白 {/* #prepare-film */}

1. 使用桌面應用或已認證的本地網頁版，打開要展示的會話與分支。先等待當前回覆完成；空會話或仍在等待回覆的會話不能生成影片。
2. 覈對已記錄的輸入、結果和限制。開始前檢查準備分享的來源並處理敏感內容；生成後還要單獨檢查影片，再決定是否分發。
3. 在 **Settings → Model** 確認兼容的 Main 模型及有效憑據。現有 Codex 訂閱可以繼續搭配 Codex 運行時使用。
4. 使用 **Local Kokoro · English** 時，按 **Local capabilities → Research narration → Install**，等狀態變成 **Installed**。也可在影片視窗選 **Install and generate**。

每個分支分別儲存影片。確認分支並保持電腦運作。編寫腳本會消耗模型 Token。

## 選擇旁白語言和聲音 {/* #speech-services */}

1. 開啟 **Settings → Model → Conversation models**。在 **Scenario models** 展開 **Text to speech**。可保留本機語音，或按 **Speech services → Add speech service**。

   <Screenshot src="/img/open-science/v145/scenario.webp" alt="情境模型中的語音選擇和服務入口" width={1440} height={1000} windowBounds={[437, 154, 762, 685]} href="/docs/img/open-science/v145/scenario.webp" linkLabel="情境模型中的語音選擇和服務入口" />

2. 為相容 Audio Speech、回傳 WAV 的服務命名。填寫 HTTPS 基礎位址，移除 `/audio/speech`、憑據與查詢參數。API 金鑰分開填寫。僅本機回環位址允許 HTTP 和留空金鑰。不接受重新導向。

   <Screenshot src="/img/open-science/v145/config.webp" alt="語音服務位址、模型、聲音 ID 和語言" width={1440} height={1000} windowBounds={[437, 154, 762, 690]} href="/docs/img/open-science/v145/config.webp" linkLabel="語音服務位址、模型、聲音 ID 和語言" />

3. 填寫 **Model ID** 和 **Voice ID**，設定 **Voice language**。**Test voice** 會傳送試聽短句。按 **Save** 後回到 **Text to speech** 選取此聲音。三種模式的新影片都會將旁白文字傳給服務商，可能產生費用。已有影片保留原聲。

## 生成並播放 {/* #generate-film */}

1. 打開 **Session actions → Generate research film**。回放中也可以從 **More actions** 找到該操作。
2. 在 **Film mode** 中選擇 **Research explanation** 講解問題、方法和發現，選擇 **Operation replay** 展示對話操作，或選擇 **Scene video** 呈現準備好的 3D 場景。閱讀模型用量說明，補齊列出的條件，再點 **Start generation**。使用 [Scene video](#scene-video) 前先準備場景。
3. 查看編寫及媒體生成階段。可以關閉對話框讓任務繼續，再通過 **View generation progress** 返回。**Cancel** 停止影片任務，不會停止或刪除原會話。
4. 出現 **Research film ready** 後，檢查標題和時長，選擇 **Play research film**。
5. 完整播放一次，對照源會話檢查數值、單位、解釋、畫面、旁白與限制說明，尤其確認假設案例和初步結果仍被準確標明。

核對圖表的欄、篩選條件、列順序和數值。雙語字幕上方是對話主要語言，下方是旁白語言。兩者相同或翻譯修正後仍不完整時，只顯示旁白字幕。

<Screenshot src="/img/open-science/v141/film-mode.webp" alt="Research explanation、Operation replay 與 Scene video 三種模式" width={1440} height={1000} windowBounds={[360, 140, 720, 411]} href="/docs/img/open-science/v141/film-mode.webp" linkLabel="Research explanation、Operation replay 與 Scene video 三種模式" />

<p className="example-label"><strong>案例演示</strong> 解釋五個數的教學示例</p>

用 Codex 新建會話併發送：

```text
In English, explain a small hypothetical teaching example: observations
are 2, 4, 6, 8, 10. Compute their mean and median, then explain in no more
than 200 words why this five-number example does not support a claim
about a real population. Do not use tools or create files.
Keep the numerical result explicit.
```

已完成的回答給出均值和中位數均爲 **6**，並說明沒有定義真實總體，也沒有抽樣設計。先覈對這兩點，再選擇 **Generate research film**。這是教學示例，不是實證研究。

![根據已完成的教學會話生成研究影片](/img/open-science/v120/film-progress.webp)

![已生成的英文旁白影片與播放入口](/img/open-science/v120/film-ready.webp)

v1.2.1 中，切換到其他會話不會停止影片生成。保持應用運行，返回來源會話的 **View generation progress** 或 **View research film** 查看結果；主動取消影片任務仍會停止生成。

## 導出檢查後的影片 {/* #export-film */}

在預覽中打開生成的播放器，通過 **More actions → Download** 保存可獨立播放的 HTML 文件。需要視頻文件時選擇 **Export MP4**；如有提示，先點 **Install and export**。通過桌面保存對話框或瀏覽器下載流程保存，再檢查實際文件。旁白資源與 MP4 導出組件是兩項獨立下載。

從預覽選單或分頁選單儲存同一部研究影片，都會保留相同的無損旁白。

等待導出結束，然後在 Open-Science 之外重新打開保存的文件，檢查畫面、聲音、字幕和結尾。取消保存對話框不會產生導出文件。如果接收者需要檢查底層證據，保留原會話或 [`.science` 研究包](research-packages.md)；單獨的 MP4 用於演示。

![研究影片播放器與 MP4 導出控件](/img/open-science/v120/film-player.webp)

## 準備 3D 場景影片 {/* #scene-video */}

1. 在目標分支中，請 Agent 使用 **3D Assets**，根據已有研究產物製作可用於影片的場景併發布爲產物。說明需要使用的圖、模型和解釋，先檢查場景及其證據。
2. 等待該輪迴復完成，打開 **Generate research film → Film mode → Scene video**。
3. 如果出現 **This branch needs a film-ready 3D scene.**，返回同一分支準備或修正場景。只選擇影片模式不會自動補齊場景。
4. 條件滿足後開始生成，完整檢查播放器、旁白與場景導航，再導出。3D 展示不增加新的實驗證據。 在播放器中核對所選場景的名稱、展示項目和互動控制項。如果場景支援將平面圖投影到三維檢視，分享前試一下這個操作。

缺少場景時，在可編輯的分支依序按 **Copy prompt → Go to conversation**。貼上後確認 **/3D Assets** 顯示為 Skill 引用再送出。影片從目前可見對話的第一則訊息開始播放，產生時會自動採用後來修改過的場景。

<Screenshot src="/img/open-science/v144/scene-original.webp" alt="Scene video 提供 Copy prompt 和 Go to conversation" width={1440} height={1000} windowBounds={[360, 140, 720, 551]} href="/docs/img/open-science/v144/scene-original.webp" linkLabel="Scene video 提供 Copy prompt 和 Go to conversation" />

## 在瀏覽器中生成與分享 {/* #web-film */}

已認證的本地網頁版支持生成和導出研究影片。首次渲染需要下載約 **100 MB** 的瀏覽器組件，並緩存在宿主電腦。下載時保持聯網，生成與導出期間保持宿主電腦運行。組件下載不會上傳會話；影片內容編寫仍使用配置的模型提供方。

已配對瀏覽器也可生成和播放影片，不會接管桌面端當前會話視圖。播放器使用隔離文檔，不允許外部網絡請求、表單、彈窗或應用控制。需要獨立副本時導出 HTML 播放器，分享前重新打開檢查。這些影片功能不會同時開放遠程網頁中其他僅限桌面的操作。

## 在終端機管理研究影片 {/* #film-cli */}

先[準備工作階段與旁白](#prepare-film)，把指令裡的專案、工作階段和分支 ID 換成實際值。每次操作都使用相同分支和模式。可選模式有 **research-explanation**、**operation-replay** 和 **scene-video**。

```bash
open-science session film generate SESSION_ID --project PROJECT_ID --branch BRANCH_ID --mode operation-replay --json
open-science session film status SESSION_ID --project PROJECT_ID --branch BRANCH_ID --mode operation-replay --json
```

重複執行 **status** 查看本次任務是否完成。重新產生期間可能仍能看到舊影片。需要中止時，把 **status** 換成 **cancel**。匯出前確認要保留的版本，用其 **result.filmId** 取代 **FILM_ID**。

```bash
open-science session film export SESSION_ID --project PROJECT_ID --branch BRANCH_ID --mode operation-replay --film-id FILM_ID --output ./film.mp4 --resolution 1080p --json
```

需要 HTML 播放器時，將 **--output** 改為 **./film.html** 並移除 **--resolution** 及其值。核對回執中的 **bytes** 和 **sha256**，再開啟檔案檢查播放效果。 [SDK / MCP](../reference/api.md#film-api)

## 重新生成或恢復 {/* #film-recovery */}

研究影片生成期間，其所屬會話保留在 **Active** 中並顯示影片狀態。如果影片對話方塊被另一會話的生成任務阻塞，選擇 **Go to conversation** 開啟所屬會話，檢視進度後再決定是否開始其他任務。

影片中斷後，如果對話方塊提供 **Retry**，可繼續複用已驗證的場景、旁白和時間安排；檢查點可跨程序重啟保留。**Generate again** 則重新開始一次生成，適用於需要改變內容或明確放棄上次嘗試的情況。兩種操作都應繼續檢查進度與最終影片。

- 提示選擇模型或檢查憑據時，先在 **Settings → Model** 修復對應要求，再回到會話。
- 旁白下載失敗時，選擇 **Retry**，等待 **Installed** 後再生成。
- 會話改變或影片需要再嘗試時，使用 **View research film → Generate again** 並確認。重新生成可能需要數分鐘，也會再次使用模型額度。
- 只有準備刪除當前分支的本地影片檔案時，才選擇影片對話方塊裡的 **More actions → Delete research film**。確認框會說明原會話和另行儲存的副本將保留。

檢視已記錄的步驟見[會話回放](session-replay.md)，單獨執行驗證見[可復現性](reproducibility.md)。

## 供集成方使用的遠程旁白 {/* #remote-narration */}

開發整合時，[研究影片庫](https://github.com/aipoch/open-science/blob/v1.3.5/packages/research-film/README.md#remote-speech-backends) 支援依請求傳入 audio-speech 或 chat-completions 設定，須回傳 WAV。省略時使用本機語音。
