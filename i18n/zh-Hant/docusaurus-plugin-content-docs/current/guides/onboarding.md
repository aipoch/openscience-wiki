---
title: "首次設定"
last_update:
  date: '2026-12-17'
---


# 首次設定 {/* #首次设置 */}

從 v1.4.0 開始，新安裝按 **歡迎 → 連接模型 → 確認進入工作區** 完成設置。只有需要提前選擇數據目錄、Agent 或 Notebook 環境時，纔打開 **Advanced options**；這些設置之後仍可修改。

## 歡迎並連接模型 {/* #welcome */}

1. 在 **Welcome to Open-Science.** 等待動畫結束，點擊 **Next**。
2. 在 **Bring the AI you already use.** 選擇提供方和可用的認證方式。使用 Codex 時，已有本機登錄可選 **Import existing Codex sign-in**；也可選 **Sign in with Open-Science** 重新認證。將滑鼠移到卡片上或用鍵盤聚焦以顯示操作；若出現運行時準備進度，等待其完成。
3. 使用 API 時，選擇 **Have an API key?**，在專用字段填寫密鑰後繼續。其他服務或自定義網關可從 **Advanced mode** 進入。不要把憑據放入截圖或會話。
4. 連接通過後，在 **You’re ready to explore.** 檢查顯示的提供方，點擊 **Start exploring**。打開[第一個項目](first-project.md)，發送請求前確認當前主模型。

使用區域訂閱時，選取 **CodeBuddy** 卡片，參閱[在首次設定時連接 CodeBuddy](providers.md#codebuddy-welcome)。

![首次設置中的模型連接選項](/img/open-science/v1.4.0/onboarding-connect.webp)

認證或連接失敗時，按頁面錯誤修正後重試。提供方已保存或 Agent 已激活，都不等於推理成功。具體認證方法見[提供商配置](providers.md)。


## 高級選項 {/* #1-environment */}

在連接頁選擇 **Advanced options**，依次進入 **Data location → Agent runtime → Model provider → Notebook runtime**。環境檢查仍是設置的一部分，但常規歡迎流程不再把它作爲獨立的第一頁。必需檢查失敗時，處理頁面指出的存儲權限、系統憑據庫或運行時要求，再重新檢查；這不能代替模型連接測試。

## Data location {/* #2-data-location */}

選擇空間充足、長期可用的磁盤。**Browse…** 選擇父文件夾，返回後覈對完整的應用管理路徑。產物、Notebook 和運行環境使用該數據位置；應用設置與會話歷史仍保存在配置位置。

保持當前位置並點擊 **Continue** 會進入 Agent runtime。修改位置後，需在 **Restart to set up your data?** 中確認：**Restart** 啓用新位置並續接設置；**Keep default** 放棄擬用位置。不要手動搬動應用管理的文件夾，遷移和修復見[存儲](storage.md)。

### 接管已有資料目錄 {/* #接管已有数据目录 */}

已識別的現有數據目錄可以原地接管，不會搬移文件。重啓前核對所示目標，隨後打開代表性文件檢查。接管不包含另一安裝的設置、會話數據庫或憑據。

### 資料位置無法儲存時如何恢復 {/* #数据位置无法保存时如何恢复 */}

遇到 **EACCES: permission denied** 時，先看錯誤指向的路徑：配置目錄同樣需要可寫。恢復訪問後重試，或選擇 **Use default location instead**。再次遷移前先覈對當前生效路徑。

## Agent runtime {/* #3-agent-runtime */}

內置 **Open-Science Agent** 隨應用提供，是新設置的默認運行時。在高級設置中，確認預期運行時爲 **Active** 且必需檢查通過，再點 **Continue**。處理頁面指出的問題後，用 **Re-detect** 重新檢查。

需要外部 **Codex**、**Claude Agent**、**OpenCode**、**CodeBuddy** 或 **Pi** 時再選擇它；須等待安裝或檢測完成。**Active** 表示選中了該 Agent，不表示模型連接已經成功。詳見[代理框架](frameworks.md)。

![高級設置中的內置 Agent](/img/open-science/v1.4.0/onboarding-agent.webp)

## Model provider {/* #4-model-provider */}

在高級 **Model provider** 頁面選擇提供方，完成必需的認證或 API 字段，點擊 **Test & continue** 或頁面所示登錄操作；已配置的連接可能顯示 **Continue**。出現錯誤時先修正該連接。內置 Agent 支持 **Codex subscription**，選擇這種提供方不代表必須切換到獨立的 Codex Agent。

## Notebook runtime {/* #5-notebook-runtime */}

**Notebook runtime (optional)** 提供運行環境設置。可留到首次使用 Notebook 時再準備應用管理的 Python，或現在配置已檢測到的 Python/R 環境。如果安裝已經開始，先等待完成或取消，再離開。**Finish** 進入就緒確認頁，點擊 **Start exploring** 才進入工作區。需要其他解釋器的任務，應先完成[運行環境](runtimes.md)配置。

## 設定後的驗收清單 {/* #设置后的验收清单 */}

確認預期的提供方和主模型、就緒的 Agent，以及正確的數據目錄。需要執行代碼時，再檢查相應 Notebook 環境。隨後發送一個小請求，查看實際輸出；完成首次設置本身不等於科研流程已經驗證。

## 重新配置 {/* #重新配置 */}

在 **Settings → Model**、**Agent**、**Runtimes** 和 **Storage** 修改對應選項，無需重新走首次設置。

## 原始碼依據 {/* #源码依据 */}

[v1.4.0 首次設置源碼](https://github.com/aipoch/open-science/blob/v1.4.0/src/renderer/src/pages/onboarding/OnboardingWizard.tsx)。

## 略過後檢查模型選擇 {/* #skip-provider */}

**Skip to access free Kilo models.** 會保存免費的 Kilo Gateway 連接並完成設置，不會驗證推理。保存失敗時，仍可在連接頁重試或使用 **Advanced options**。首次發送前檢查 **Settings → Model → Main model**，選擇預期連接，例如 Codex subscription。見 [Kilo Gateway](providers.md#kilo)。
