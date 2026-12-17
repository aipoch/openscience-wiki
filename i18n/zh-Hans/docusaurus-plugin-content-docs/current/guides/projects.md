---
title: "项目与源文件夹"
last_update:
  date: '2026-12-17'
---

# 项目与源文件夹

项目用于保存同一个研究问题下的会话、来源文件和生成结果。**Agent Context** 为该项目的各个会话提供长期指令。研究问题或允许使用的材料发生明显变化时，可以建立新项目。

<span id="案例准备系统综述阅读资料包" />

需要把已有研究记录带入项目时，使用[导入研究包](research-packages.md)。导入会话为只读记录，新的研究工作应建立普通会话。

## 创建项目

<p className="example-label"><strong>案例演示</strong> 准备系统综述阅读资料包</p>

本例建立 **PRISMA - Systematic review reading pack**，使用真实发表的报告规范论文，目标是整理可核验的文献记录与阅读顺序。建立资料包本身不等于完成系统综述。

1. 在首页点击 **New project**；已有工作区左上角的项目菜单也提供这个入口。
2. 填写下面的字段。需要约束代理的证据规则应写在 **Agent Context**，不要只写在 Description。
3. 点击 **Create project**。确认左侧显示项目名称，主区域打开 **New conversation**。
4. 打开项目名称菜单 → **Project settings**，检查字段是否保存。项目保存成功与模型连接成功是两件事。

![英文界面中的 PRISMA 项目目标与 Agent Context](/img/open-science/local-acceptance/prisma-project-form.webp)

| 字段或按钮 | 示例或操作 | 行为 |
| --- | --- | --- |
| **Name** | `PRISMA - Systematic review reading pack` | 必填，最多 200 个字符；空白名称不可提交 |
| **Description** | 描述该项目要为系统综述研究者整理来源可核验的阅读资料 | 可选，最多 1,000 个字符；显示在项目列表中，不作为代理指令发送 |
| **Agent Context** | 使用下方证据规则 | 可选，最多 16,000 个字符；包含在新建和恢复的代理会话中，并发送给所选模型提供方 |
| **Create project** | 保存有效表单 | 创建项目并打开工作区；保存失败时错误保留在表单中 |
| **Cancel**、**Close** | 放弃草稿 | 不创建项目；提交过程中不可重复关闭 |
| 项目设置中的 **Save** | 保存修改 | 修改原项目，不复制会话 |

```text
Use public primary sources. Preserve DOI, title, authors and publication year.
Distinguish bibliographic metadata from claims verified in full text.
Never invent references. Report inaccessible sources explicitly.
Write outputs in English.
```

这些指令要求保留 DOI、标题、作者和年份，区分元数据核验与全文核验，不编造文献，并明确报告无法访问的来源。

## 授予来源文件访问权限

创建项目不会自动开放电脑上的文件夹。需要使用已有目录时，打开 **Files** 并选择本地文件夹入口。文件选择器负责选择位置，后续权限提示负责确定访问范围；确认前检查实际路径和访问模式。

仅检查来源材料时可使用只读权限。需要将来源保存在项目内时，保存一份托管副本。本地预览与托管上传的生命周期不同：外部文件移动后原路径可能失效，托管副本则保留在应用存储中。

### 模型会收到哪些路径 {/* #folder-context */}

已授权的文件夹在其他项目中也可见。每个会话会把已授权路径和工作目录发给所选模型提供方，路径变化时再发送。授权前请检查目录名是否含敏感信息。

权限变化可能触发 Notebook 确认，因为运行中的内核可能保留先前的访问状态。接受内核重启前先完成或停止相关工作。选择一个目录也不表示模型已经读取其中所有文件。

## 修改或继续研究

从项目名称菜单切换项目。同一项目中的新研究分支可以用 **New** 创建独立会话，保留项目级上下文。修改 **Agent Context** 后，在后续请求中检查新规则是否生效；已有结果不会自动重新生成。

**Download artifacts…** 用于下载输出。项目还没有生成结果时，它可能不可用；上传来源文件并不等于生成成果。已结束的工作可归档，并从 **Settings → Archived** 恢复。

## 验收与排错

| 现象 | 含义与处理 |
| --- | --- |
| 项目名称已出现，但不能发送请求 | 项目创建成功；分别检查 **Settings → Agent** 和 **Settings → Model** |
| 代理没有遵守 Description 中的要求 | 将要求写入 **Agent Context**，再发送明确的新请求。Description 只是组织信息 |
| 文件夹可打开但不能写入 | 只读权限允许检查，不允许修改；保存派生结果或检查写入请求的范围 |
| 保存按钮不可用 | 检查名称是否只有空白、字段是否超长，以及是否仍有提交在进行 |
| 当前项目与预期不符 | 附加材料或发送消息前先核对左上角项目名称 |

## 设置问题优化模板 {/* #optimization-template */}

打开项目名称菜单 → **Project settings → Advanced agent options → Optimization prompt**，填写这个项目改写问题时应遵循的要求，然后保存。留空则使用内置默认模板。**New project → Advanced agent options** 中也有同一个字段。

此字段只在点击 **Optimize question** 时使用，与提供给项目 Agent 会话的 **Agent Context** 不同，也不同于仅供自己查看的 **Description**。

<p className="example-label"><strong>示例</strong> 保留教学问题的适用范围</p>

```text
Rewrite the question in clear English. Preserve the supplied numbers
and the hypothetical scope. Ask for a concise answer with limitations;
do not invent participants, measurements or citations.
```

![项目高级选项中的自定义 Optimization prompt](/img/open-science/v121/optimization-template.webp)

返回输入框，[优化一段草稿](composer.md#optimize-question)，检查改写结果后再发送。模板提供的是写作要求，不是科学验证规则。

## 为项目启用 Agent tracing {/* #agent-tracing */}

Agent tracing 将内置 Agent 的轮次、模型请求和 MCP 工具调用记录发送到由 Open-Science 运行者配置的接收端。项目默认关闭此功能；独立 Codex 等外部框架不在其范围内。

1. 先配置接收端，检查[采集设置](../reference/diagnostics.md#agent-tracing)。仅打开项目开关不会自动建立接收服务。
2. 打开项目名称菜单 → **Project settings → Advanced agent options**。
3. 开启 **Agent tracing**，选择 **Save**。设置对该项目内置 Agent 会话后续发送的请求生效。
4. 发送一条不含敏感内容的小请求，在接收端查找服务 `open-science-agent`。Agent 成功回复与追踪数据送达需要分别检查。

关闭开关并保存后，后续项目请求停止追踪。已经送达的数据按接收端的保留规则处理。[CLI 或 SDK 的单次运行开关](../reference/cli.md#otel-traces)与项目设置相互独立。

![项目高级选项中的 Agent tracing 开关](/img/open-science/v1.3.4/agent-tracing.webp)
