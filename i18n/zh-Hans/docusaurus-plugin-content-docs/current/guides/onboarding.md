---
title: "首次设置"
last_update:
  date: '2026-12-17'
---


# 首次设置

从 v1.4.0 开始，新安装按 **欢迎 → 连接模型 → 确认进入工作区** 完成设置。只有需要提前选择数据目录、Agent 或 Notebook 环境时，才打开 **Advanced options**；这些设置之后仍可修改。

## 欢迎并连接模型 {/* #welcome */}

1. 在 **Welcome to Open-Science.** 等待动画结束，点击 **Next**。
2. 在 **Bring the AI you already use.** 选择提供方和可用的认证方式。使用 Codex 时，已有本机登录可选 **Import existing Codex sign-in**；也可选 **Sign in with Open-Science** 重新认证。将鼠标移到卡片上或用键盘聚焦以显示操作；若出现运行时准备进度，等待其完成。
3. 使用 API 时，选择 **Have an API key?**，在专用字段填写密钥后继续。其他服务或自定义网关可从 **Advanced mode** 进入。不要把凭据放入截图或会话。
4. 连接通过后，在 **You’re ready to explore.** 检查显示的提供方，点击 **Start exploring**。打开[第一个项目](first-project.md)，发送请求前确认当前主模型。

使用地区订阅时，选择 **CodeBuddy** 卡片，参见[在首次设置时连接 CodeBuddy](providers.md#codebuddy-welcome)。

![首次设置中的模型连接选项](/img/open-science/v1.4.0/onboarding-connect.webp)

认证或连接失败时，按页面错误修正后重试。提供方已保存或 Agent 已激活，都不等于推理成功。具体认证方法见[提供商配置](providers.md)。


## 高级选项 {/* #1-environment */}

在连接页选择 **Advanced options**，依次进入 **Data location → Agent runtime → Model provider → Notebook runtime**。环境检查仍是设置的一部分，但常规欢迎流程不再把它作为独立的第一页。必需检查失败时，处理页面指出的存储权限、系统凭据库或运行时要求，再重新检查；这不能代替模型连接测试。

## Data location {/* #2-data-location */}

选择空间充足、长期可用的磁盘。**Browse…** 选择父文件夹，返回后核对完整的应用管理路径。产物、Notebook 和运行环境使用该数据位置；应用设置与会话历史仍保存在配置位置。

保持当前位置并点击 **Continue** 会进入 Agent runtime。修改位置后，需在 **Restart to set up your data?** 中确认：**Restart** 启用新位置并续接设置；**Keep default** 放弃拟用位置。不要手动搬动应用管理的文件夹，迁移和修复见[存储](storage.md)。

### 接管已有数据目录

已识别的现有数据目录可以原地接管，不会搬移文件。重启前核对所示目标，随后打开代表性文件检查。接管不包含另一安装的设置、会话数据库或凭据。

### 数据位置无法保存时如何恢复

遇到 **EACCES: permission denied** 时，先看错误指向的路径：配置目录同样需要可写。恢复访问后重试，或选择 **Use default location instead**。再次迁移前先核对当前生效路径。

## Agent runtime {/* #3-agent-runtime */}

内置 **Open-Science Agent** 随应用提供，是新设置的默认运行时。在高级设置中，确认预期运行时为 **Active** 且必需检查通过，再点 **Continue**。处理页面指出的问题后，用 **Re-detect** 重新检查。

需要外部 **Codex**、**Claude Agent**、**OpenCode**、**CodeBuddy** 或 **Pi** 时再选择它；须等待安装或检测完成。**Active** 表示选中了该 Agent，不表示模型连接已经成功。详见[代理框架](frameworks.md)。

![高级设置中的内置 Agent](/img/open-science/v1.4.0/onboarding-agent.webp)

## Model provider {/* #4-model-provider */}

在高级 **Model provider** 页面选择提供方，完成必需的认证或 API 字段，点击 **Test & continue** 或页面所示登录操作；已配置的连接可能显示 **Continue**。出现错误时先修正该连接。内置 Agent 支持 **Codex subscription**，选择这种提供方不代表必须切换到独立的 Codex Agent。

## Notebook runtime {/* #5-notebook-runtime */}

**Notebook runtime (optional)** 提供运行环境设置。可留到首次使用 Notebook 时再准备应用管理的 Python，或现在配置已检测到的 Python/R 环境。如果安装已经开始，先等待完成或取消，再离开。**Finish** 进入就绪确认页，点击 **Start exploring** 才进入工作区。需要其他解释器的任务，应先完成[运行环境](runtimes.md)配置。

## 设置后的验收清单

确认预期的提供方和主模型、就绪的 Agent，以及正确的数据目录。需要执行代码时，再检查相应 Notebook 环境。随后发送一个小请求，查看实际输出；完成首次设置本身不等于科研流程已经验证。

## 重新配置

在 **Settings → Model**、**Agent**、**Runtimes** 和 **Storage** 修改对应选项，无需重新走首次设置。

## 源码依据

[v1.4.0 首次设置源码](https://github.com/aipoch/open-science/blob/v1.4.0/src/renderer/src/pages/onboarding/OnboardingWizard.tsx)。

## 跳过后检查模型选择 {/* #skip-provider */}

**Skip to access free Kilo models.** 会保存免费的 Kilo Gateway 连接并完成设置，不会验证推理。保存失败时，仍可在连接页重试或使用 **Advanced options**。首次发送前检查 **Settings → Model → Main model**，选择预期连接，例如 Codex subscription。见 [Kilo Gateway](providers.md#kilo)。
