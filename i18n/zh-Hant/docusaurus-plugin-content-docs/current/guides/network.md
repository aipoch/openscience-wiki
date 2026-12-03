---
title: "網路、代理與包映象"
last_update:
  date: '2026-12-03'
---

# 網路、代理與包映象 {/* #网络代理与包镜像 */}

模型、Notebook 或依賴下載無法連線時，開啟 **Settings → Network**。頁面分別管理連線狀態、Notebook 域名白名單、程序代理和軟體包映象。連線檢查為綠色，不代表所有受保護的 Notebook 請求都能成功。

先確認失敗的是提供方請求、Notebook 網路訪問還是包安裝，它們可能使用不同連線路徑。修改設定時保留失敗主機名和完整錯誤。

## 先讀 Network status {/* #先读-network-status */}

該狀態結合本地網路連線與軟體源探測。**READY · Package registries are reachable** 表示該次探測成功；Checking、不可達或離線狀態則需要等待檢查或修復連線。網路變化後，可在入口可用時選擇 **Check again**。

Network 顯示 **Ready** 但工具失敗時，展開該工具的錯誤。狀態探測檢查自己的目標地址，請根據失敗請求的主機名和提示排查對應路徑。

| 現象 | 下一項檢查 | 不應據此得出的結論 |
| --- | --- | --- |
| 模型登錄失敗 | 提供方認證和模型連接檢查 | Notebook 域名設置會提供模型憑據 |
| 單個研究域名被拒絕 | **Manage access** 中的![Strict 規則的協議、主機和端口填寫示例](/img/open-science/v130/network-rule.webp)

精確域名 &#124; 添加無關的大範圍域名就能修復 &#124;
&#124; 軟件源已允許但 CONNECT 失敗 &#124; 安裝日誌、代理和 DNS 解析 &#124; 再點一次相同授權就能解決所有連接問題 &#124;
&#124; 證書校驗失敗 &#124; CA bundle 和組織信任要求 &#124; 必須關閉證書校驗 &#124;
&#124; 連接報錯後顯示找不到包版本 &#124; 更早的網絡錯誤、Python 與平臺 &#124; 該軟件包一定不存在 &#124;

<span id="配置-notebook-域名" />

## 選擇 Relaxed 或 Strict 網絡模式 {/* #public-network-rules */}

打開 **Settings → Network → Manage access**。模式適用於各項目中受保護的 Notebook 連接。編輯前先看 **Current: Relaxed** 或 **Current: Strict**，確認當前模式。

| 模式 | 允許的連接 | 目標未獲允許時 |
| --- | --- | --- |
| **Relaxed**（默認） | HTTPS 域名，包括指向私有或迴環服務的域名；已保存例外按協議、域名/IP 和端口匹配 | HTTP 與直接 IP 連接需要授權 |
| **Strict** | 僅允許手動白名單中匹配協議、域名或 IP、端口的目標 | 直接阻止，不彈出授權請求；需要的規則必須手動添加 |

切換時選擇 **Strict** 或 **Relaxed**，閱讀說明，再使用 **Switch to Strict mode** 或 **Switch to Relaxed mode**。只選擇標爲 **Not yet applied** 的選項，並不會改變當前生效模式。

![Strict 模式說明與白名單分組](/img/open-science/v130/network-strict.webp)

### 添加 Strict 白名單規則 {/* #strict-whitelist */}

1. 在 **Strict whitelist** 中選擇 **Add rule**。
2. 按實際服務填寫 **Network protocol**、**Hostname, IP or pattern** 和 **Port**。填寫主機名或 IP，不填寫 URL 路徑。
3. 選擇 **Group**；需要新分組時選擇 **New group…** 並填寫 **Group name**，然後選擇 **Confirm**。
4. 檢查保存的規則及當前模式，再發起目標服務的小請求，檢查實際響應。

精確域名不包含子域名。`*.example.org` 匹配子域名，但不匹配 `example.org`。協議和端口都是規則的一部分：443 端口的 HTTPS 規則不會授予 HTTP 或其他端口訪問。Strict 匹配請求中的主機名，不檢查其 DNS 結果屬於公網、私有還是迴環地址；只添加確實希望代碼訪問的目標。

**Built-in** 和 **Manual** 表示規則來源。內置分組只在初次準備時加入，後續編輯會保留。已記住的授權與 Full access 都不會繞過 Strict。保存網絡規則會重置受保護連接，可能中斷傳輸，請在正在進行的傳輸結束後修改。

## 保存 Relaxed 模式的訪問例外 {/* #trusted-private-services */}

在 **Trusted unsafe networks** 下選擇 **Add address**，填寫 **Network protocol**、**Hostname** 或 IP、**Port** 及對應分組。確認後檢查保存範圍，再重試請求。例外可以避免 Relaxed 模式下重複授權匹配的目標，但不會在 Strict 模式下授予訪問。選擇 Relaxed 時，Strict 白名單不生效。

規則允許建立連接，不等於登錄成功或響應有效，還應檢查服務憑據和實際結果。這些設置替代了舊的公網域名與私有服務表單；參考舊截圖時，請以當前模式和規則字段爲準。

## 選擇代理模式 {/* #选择代理模式 */}

選擇 **Configure proxy**。代理地址應來自自己的網路配置，截圖中的埠僅適用於演示電腦。

| 模式 | 行為 | 必填內容 |
| --- | --- | --- |
| **System** | 應用請求遵循系統代理；代理程序繼承應用啟動時的代理環境 | 不填伺服器 |
| **Manual** | 為之後的應用請求和程序提供固定代理 | **Proxy server** URL |
| **Direct** | 新程序直接連線，不使用配置或繼承的代理 | 不填伺服器 |

Manual 支援 HTTP、HTTPS、SOCKS、SOCKS4、SOCKS5 URL，不支援 URL 內嵌憑據。**Bypass rules** 可填寫逗號分隔的直連主機列表，localhost 始終繞過代理。

1. 選擇 **Manual**。
2. 在 **Proxy server** 輸入當前網路實際使用的代理地址。
3. 僅在目的地需要直連時新增 Bypass rules。
4. 選擇 **Save**，等待 **Proxy settings saved.**。
5. 啟動新請求或程序，重試原來的失敗操作。已有代理會話、核心、安裝程序可能保留舊連線。

Manual 模式提示 **Enter a proxy server URL** 時，填寫可用代理地址，或透過 **Done** 放棄草稿。儲存有效地址本身不能證明該代理能完成原來失敗的請求。

### 檢查 DNS 或代理故障 {/* #本次遇到的-fake-ip-问题 */}

保留失敗請求的完整錯誤。即使規則允許目標，仍可能出現超時、證書錯誤或代理拒絕。覈對實際服務的域名、協議、端口和代理路徑。不要把舊版本的非公網地址錯誤當成當前 Strict 的匹配規則：Strict 檢查請求中的名稱/IP 與端口，不檢查 DNS 地址類別。

修正原因後重試小請求。安裝軟件包時應分別確認安裝與導入；設置保存成功或解釋器 Ready 都不能證明下載已完成。共享日誌前去掉憑據，持續失敗時參見[故障排查](troubleshooting.md)。


## 軟體包映象與證書 {/* #软件包镜像与证书 */}

在 Package mirror 下選擇 **Configure** 或 **Edit**。

| 欄位 | 輸入與作用 |
| --- | --- |
| **Conda channel mirror** | Conda channel 下載所用映象根地址 |
| **Python package index (pip)** | Python 包索引 URL，通常以 `/simple` 結尾 |
| **CA bundle path** | 完整 PEM 信任包路徑，應包含需要的公共與組織根證書；留空使用公共證書機構 |
| **View available mirrors** | 開啟外部映象幫助 |
| **Save** | 儲存，供後續軟體包操作使用 |
| **Cancel** | 放棄草稿 |

![映象與 CA bundle 欄位](/img/open-science/walkthrough-2026-09-08/56-package-mirror.webp)

包映象改變軟體包來源。核對映象所需的根地址或索引格式，儲存後在所選環境中重試小規模安裝。模型提供方代理需單獨配置。

已配置的 Conda、PyPI 和 CRAN 鏡像主機會在本次包管理操作中獲得臨時訪問權限。這不會將其加入永久 Notebook 域名列表，也不會授予普通 Notebook 代碼相同權限。跳轉到其他主機時，Strict 模式要求實際協議、主機和端口仍符合白名單；臨時包安裝授權不會繞過 Strict 規則。

填寫受支援的 HTTP(S) 映象地址，不包含內嵌憑據、空白字元、localhost 或純 IP 地址。映象設定被接受，不代表伺服器可用，也不會修復域名解析到保留地址的問題。安裝失敗時先檢視該操作真正訪問的目標和錯誤，再重試。 自定義模型提供方使用獨立的[目標地址規則](#model-destinations)。

## 保留哪些排查資訊 {/* #保留哪些排查信息 */}

記錄應用版本、操作、執行時/環境、包名或域名、代理模式和最早的有效錯誤。保留完整安裝輸出：末尾“找不到版本”可能掩蓋更早的連線失敗。分享診斷資料時移除 token 和代理憑據。

網路已連通但 Python 仍缺模組時，繼續檢視[執行時與軟體包](./runtimes.md)。遠端主機配置單獨見 [Compute](remote-compute.md)。

[網絡設置源碼](https://github.com/aipoch/open-science/blob/v1.3.0/src/renderer/src/pages/settings/NetworkPanel.tsx)、[Notebook 網絡邊界](https://github.com/aipoch/open-science/blob/v1.3.0/src/main/notebook/network-sandbox-owner.ts)。

## 查詢 HTTP 報錯 {/* #查询-http-报错 */}

遇到 400、401、403、404、429 或 5xx 響應時，檢視 [HTTP 故障排查表](troubleshooting.md#http-错误400403429-与-5xx)，同時記錄返回錯誤的服務與詳細訊息。

## R 單元格在執行前被阻止 {/* #r-network-warning */}

v0.31.1 中，網路保護阻止 R 執行時，Notebook 會顯示行內提示。透過其中的設定連結檢查所需訪問。提示表示單元格沒有執行，不能作為科研結果或已完成的執行。處理具體要求後重新執行並檢視輸出。Windows 支援標準模式 R，並不意味著網路保護已經啟用。

## 切換授權模式後的網絡訪問 {/* #network-mode-changes */}

**Full access** 可以省去適用的 Agent 手動權限卡，但不會繞過 Strict Notebook 白名單。請求被拒絕時，檢查 **Settings → Network → Manage access**。Relaxed 模式下，協議與目標決定是否需要授權或已保存的例外。提供商憑據和服務限制仍然適用。

修改網絡規則可能關閉已有受保護連接。按最終生效模式重試，並檢查實際響應。會話權限見[審批模式](approval-modes.md)。

## 檢查或撤銷模型地址的訪問權限 {/* #model-destinations */}

從 v1.4.0 開始，保存通過校驗的遠程 HTTP **Custom Gateway**，會在 **Strict** 和 **Relaxed** 兩種模式下，按 **協議、主機和端口** 同時授權 Agent 模型通信與 Notebook 訪問。表單會提示 API key 和模型流量未經傳輸加密，優先使用 HTTPS。

**Test connection** 只爲本次探測授權；保存通過校驗的提供方纔會保留目標地址。已有 HTTP 提供方若提示允許列表中缺少地址，在 **Settings → Model** 檢查並重新保存後再試。

刪除提供方或更改 URL **不會** 撤銷舊地址。打開 **Settings → Network → Manage access → Agent & Notebook network**，覈對已保存地址，不再需要時手動移除。一個地址的授權不包含其他端口、協議或重定向目標。此變化針對自定義模型提供方，不會放寬 MCP 或分類服務各自的 URL 要求。
