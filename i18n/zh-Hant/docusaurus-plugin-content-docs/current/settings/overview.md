---
sidebar_position: 1
title: "設定中心總覽"
last_update:
  date: '2026-12-17'
---

# 設定中心總覽 {/* #设置中心总览 */}

從工作區左下開啟 **Settings**。**17 個面板**按用途分為 **System**、**Intelligence**、**Connections** 和 **Workspace** 四組。Skills、Connectors 和 Specialists 已移到獨立的[資源中心](../guides/navigation.md#resource-center)管理。可按用途選擇設定面板，或使用頂部搜尋。

| 全域控制元件 | 行為 |
| --- | --- |
| `Back` / `Forward` | 在設定主面板與 Detail/Add/Import 等子檢視間導航 |
| 麵包屑返回 | 從子檢視返回所在主面板 |
| `Maximize` / `Restore` | 在大對話方塊和全屏設定間切換 |
| `Close settings` | 返回原專案/session，不丟失已成功儲存的設定 |
| `Dismiss settings error` | 關閉頂部錯誤提示；不會自動重試失敗操作 |
| 移動端導航按鈕 | 開啟/關閉 Settings 導航抽屜 |

## 查詢設定 {/* #查找设置 */}

1. 開啟 Settings，點選頂部 **Search settings**。設定視窗處於活動狀態時，macOS 的 **⌘K** 或 Windows/Linux 的 **Ctrl+K** 會聚焦此搜尋框。
2. 輸入面板名稱或任務，例如 `Package mirror`、`Main model`、`Diagnostics`。
3. 用 **上/下方向鍵** 選擇結果，按 **Enter** 或點選結果開啟所屬面板。面板會短暫高亮，再在其中找到對應設定。
4. 使用 **Back** 返回；清空查詢後可以繼續查詢。面板自身的搜尋用於篩選當前列表，不搜尋全部設定。

搜尋覆蓋各面板中的代表性設定，不包含每個欄位或研究文件。找不到某個詞時，改用面板名稱或下方導航分組。查詢對話或檔案，應關閉設定後使用[全域搜尋](../guides/navigation.md)。

## 17 個主面板 {/* #17-个主面板 */}

| 分組 | 面板 | 管理內容 |
| --- | --- | --- |
| System | [General](../guides/appearance.md#help-center) | 版本、更新、診斷、CLI 安裝、視窗行為和幫助 |
|  | [Appearance](../guides/appearance.md) | 主題、語言、桌面介面縮放和支援的應用圖示選項 |
|  | [Notifications](../guides/appearance.md) | 任務提醒、通知內容、系統狀態和測試通知 |
| Intelligence | [Model](../guides/models.md) | 提供商、各任務場景模型與[影象服務](../guides/image-generation.md) |
|  | [Agent](../guides/frameworks.md) | 代理框架的安裝、切換與修復 |
|  | [Memory](../guides/memory.md) | 按需啟用的全域與專案記憶 |
| Connections | [Network](../guides/network.md) | 代理、軟體包映象與 Notebook Relaxed/Strict 訪問規則 |
|  | [Remote](../guides/remote-access.md) | 瀏覽器訪問、配對與可信裝置 |
|  | [Team](../guides/providers.md#lab-account) | 桌面版或本機網頁登入、指派的模型與用量 |
|  | [Credentials](../tools/credentials.md) | 金鑰、令牌、OAuth 與憑據恢復 |
|  | [Compute](../guides/remote-compute.md) | SSH · Slurm · Kubernetes · Hugging Face Jobs · Modal · Ray |
| Workspace | [Tags](../guides/tags.md) | 標籤與收藏排序 |
|  | [Permissions](../guides/approval-modes.md) | 預設模式與已儲存授權 |
|  | [Runtimes](../guides/runtimes.md) | Python/R 環境與軟體包 |
|  | [Storage](../guides/storage.md) | 資料位置、寫入權限與磁碟用量 |
|  | [Usage](../guides/usage.md) | Token、呼叫與研究活動統計 |
|  | [Archived](../guides/storage.md) | 恢復或永久刪除歸檔內容 |

**Feedback** 保留在設定底部，作為獨立反饋入口。

:::info&#91;儲存方式&#93;
部分開關即時儲存；複雜表單使用 `Save/Add/Import`。操作中出現 `Saving…`、`Testing…`、`Installing…` 時不要關閉應用。涉及遷移、解除安裝、刪除或寬權限會有二次確認。
:::

## 模型設定中的標籤頁 {/* #model-tabs */}

在 **Model** 中，**Conversation models** 管理提供方和任務模型，**Classification models** 管理可選的能力選擇與智能集合，**Local capabilities** 管理 PDF 提取、OCR 和研究旁白。它們都是 Model 內部的標籤頁，不是額外的設置面板。參閱[本地資源](../guides/models.md#local-capabilities)。

**Conversation models → Scenario models → Text to speech** · [選擇旁白語言和聲音](../guides/research-films.md#speech-services)

頁頭搜尋使用 **⌘K / Ctrl+K**。當前面板或對話方塊內有區域性搜尋框時，使用 **⌘⌥K / Ctrl+Alt+K** 聚焦該框，見[搜尋快捷鍵](../guides/shortcuts.md#local-settings-search)。

## 從 Settings 開啟已安裝資源 {/* #resource-shortcuts */}

使用 Settings 中的 **Skills**、**Specialists** 或 **Connectors** 快捷入口，開啟資源中心對應的已安裝分類。返回時繼續原來的 Settings 位置。這些是資源管理快捷入口，不是新增的三個設定面板；市場發現與已安裝資源配置仍是不同檢視。
