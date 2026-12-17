---
title: "制作与分享研究影片"
last_update:
  date: '2026-12-17'
---

import Screenshot from '@site/src/components/Screenshot';

# 制作与分享研究影片

Open-Science 根据已完成会话的快照制作讲解影片。模型撰写脚本，不会重新执行分析或验证结论。默认在本地生成英文旁白，也可选择外部语音。

## 准备会话与旁白 {/* #prepare-film */}

1. 使用桌面应用或已认证的本地网页版，打开要展示的会话与分支。先等待当前回复完成；空会话或仍在等待回复的会话不能生成影片。
2. 核对已记录的输入、结果和限制。开始前检查准备分享的来源并处理敏感内容；生成后还要单独检查影片，再决定是否分发。
3. 在 **Settings → Model** 确认兼容的 Main 模型及有效凭据。现有 Codex 订阅可以继续搭配 Codex 运行时使用。
4. 使用 **Local Kokoro · English** 时，点 **Local capabilities → Research narration → Install**，等状态变为 **Installed**。也可在影片窗口选 **Install and generate**。

每个分支单独保存影片。生成前确认分支，生成期间保持电脑运行。编写脚本会消耗模型 Token。

## 选择旁白语言和声音 {/* #speech-services */}

1. 打开 **Settings → Model → Conversation models**。在 **Scenario models** 中展开 **Text to speech**。可保留本地声音，也可点 **Speech services → Add speech service**。

   <Screenshot src="/img/open-science/v145/scenario.webp" alt="场景模型下的语音选择与服务入口" width={1440} height={1000} windowBounds={[437, 154, 762, 685]} href="/docs/img/open-science/v145/scenario.webp" linkLabel="场景模型下的语音选择与服务入口" />

2. 为兼容 Audio Speech、返回 WAV 的服务命名。填写 HTTPS 基础地址，去掉 `/audio/speech`、凭据和查询参数。API 密钥单独填写。仅本机回环地址允许 HTTP 和留空密钥。服务不能依赖重定向。

   <Screenshot src="/img/open-science/v145/config.webp" alt="语音服务地址、模型、声音 ID 和语言" width={1440} height={1000} windowBounds={[437, 154, 762, 690]} href="/docs/img/open-science/v145/config.webp" linkLabel="语音服务地址、模型、声音 ID 和语言" />

3. 填写 **Model ID** 和 **Voice ID**，设置 **Voice language**。**Test voice** 会发送试听短句。点 **Save** 后回到 **Text to speech** 选中该声音。三种模式的新影片都会将旁白文本发送给服务商，可能产生费用。已有影片保留原声。

## 生成并播放 {/* #generate-film */}

1. 打开 **Session actions → Generate research film**。回放中也可以从 **More actions** 找到该操作。
2. 在 **Film mode** 中选择 **Research explanation** 讲解问题、方法和发现，选择 **Operation replay** 展示对话操作，或选择 **Scene video** 呈现准备好的 3D 场景。阅读模型用量说明，补齐列出的条件，再点 **Start generation**。使用 [Scene video](#scene-video) 前先准备场景。
3. 查看编写及媒体生成阶段。可以关闭对话框让任务继续，再通过 **View generation progress** 返回。**Cancel** 停止影片任务，不会停止或删除原会话。
4. 出现 **Research film ready** 后，检查标题和时长，选择 **Play research film**。
5. 完整播放一次，对照源会话检查数值、单位、解释、画面、旁白与限制说明，尤其确认假设案例和初步结果仍被准确标明。

核对图表的列、筛选条件、行序和数值。双语字幕上方是会话主语言，下方是旁白语言。两者相同或翻译修正后仍不完整时，只显示与旁白对应的字幕。

<Screenshot src="/img/open-science/v141/film-mode.webp" alt="Research explanation、Operation replay 与 Scene video 三种模式" width={1440} height={1000} windowBounds={[360, 140, 720, 411]} href="/docs/img/open-science/v141/film-mode.webp" linkLabel="Research explanation、Operation replay 与 Scene video 三种模式" />

<p className="example-label"><strong>案例演示</strong> 解释五个数的教学示例</p>

用 Codex 新建会话并发送：

```text
In English, explain a small hypothetical teaching example: observations
are 2, 4, 6, 8, 10. Compute their mean and median, then explain in no more
than 200 words why this five-number example does not support a claim
about a real population. Do not use tools or create files.
Keep the numerical result explicit.
```

已完成的回答给出均值和中位数均为 **6**，并说明没有定义真实总体，也没有抽样设计。先核对这两点，再选择 **Generate research film**。这是教学示例，不是实证研究。

![根据已完成的教学会话生成研究影片](/img/open-science/v120/film-progress.webp)

![已生成的英文旁白影片与播放入口](/img/open-science/v120/film-ready.webp)

v1.2.1 中，切换到其他会话不会停止影片生成。保持应用运行，返回来源会话的 **View generation progress** 或 **View research film** 查看结果；主动取消影片任务仍会停止生成。

## 导出检查后的影片 {/* #export-film */}

在预览中打开生成的播放器，通过 **More actions → Download** 保存可独立播放的 HTML 文件。需要视频文件时选择 **Export MP4**；如有提示，先点 **Install and export**。通过桌面保存对话框或浏览器下载流程保存，再检查实际文件。旁白资源与 MP4 导出组件是两项独立下载。

从预览菜单或标签页菜单保存同一部研究影片，都会保留相同的无损旁白。

等待导出结束，然后在 Open-Science 之外重新打开保存的文件，检查画面、声音、字幕和结尾。取消保存对话框不会产生导出文件。如果接收者需要检查底层证据，保留原会话或 [`.science` 研究包](research-packages.md)；单独的 MP4 用于演示。

![研究影片播放器与 MP4 导出控件](/img/open-science/v120/film-player.webp)

## 准备 3D 场景影片 {/* #scene-video */}

1. 在目标分支中，请 Agent 使用 **3D Assets**，根据已有研究产物制作可用于影片的场景并发布为产物。说明需要使用的图、模型和解释，先检查场景及其证据。
2. 等待该轮回复完成，打开 **Generate research film → Film mode → Scene video**。
3. 如果出现 **This branch needs a film-ready 3D scene.**，返回同一分支准备或修正场景。只选择影片模式不会自动补齐场景。
4. 条件满足后开始生成，完整检查播放器、旁白与场景导航，再导出。3D 展示不增加新的实验证据。 在播放器中核对所选场景的名称、展项和交互控件。如果场景支持将平面图投影到三维视图，分享前试一下这个操作。

缺少场景时，在可编辑的分支里依次点 **Copy prompt → Go to conversation**。粘贴后确认 **/3D Assets** 显示为 Skill 引用，再发送。影片从当前可见会话的第一条消息开始播放，生成时会自动采用后来修改过的场景。

<Screenshot src="/img/open-science/v144/scene-original.webp" alt="Scene video 提供 Copy prompt 和 Go to conversation" width={1440} height={1000} windowBounds={[360, 140, 720, 551]} href="/docs/img/open-science/v144/scene-original.webp" linkLabel="Scene video 提供 Copy prompt 和 Go to conversation" />

## 在浏览器中生成与分享 {/* #web-film */}

已认证的本地网页版支持生成和导出研究影片。首次渲染需要下载约 **100 MB** 的浏览器组件，并缓存在宿主电脑。下载时保持联网，生成与导出期间保持宿主电脑运行。组件下载不会上传会话；影片内容编写仍使用配置的模型提供方。

已配对浏览器也可生成和播放影片，不会接管桌面端当前会话视图。播放器使用隔离文档，不允许外部网络请求、表单、弹窗或应用控制。需要独立副本时导出 HTML 播放器，分享前重新打开检查。这些影片功能不会同时开放远程网页中其他仅限桌面的操作。

## 在终端管理研究影片 {/* #film-cli */}

先[准备会话与旁白](#prepare-film)，把命令里的项目、会话和分支 ID 换成实际值。每次操作都使用同一分支和模式。可选模式有 **research-explanation**、**operation-replay** 和 **scene-video**。

```bash
open-science session film generate SESSION_ID --project PROJECT_ID --branch BRANCH_ID --mode operation-replay --json
open-science session film status SESSION_ID --project PROJECT_ID --branch BRANCH_ID --mode operation-replay --json
```

重复执行 **status** 查看本次任务是否完成。重新生成期间可能仍能看到旧影片。需要中止时，把 **status** 换成 **cancel**。导出前确认要保留的版本，用其 **result.filmId** 替换 **FILM_ID**。

```bash
open-science session film export SESSION_ID --project PROJECT_ID --branch BRANCH_ID --mode operation-replay --film-id FILM_ID --output ./film.mp4 --resolution 1080p --json
```

需要 HTML 播放器时，将 **--output** 改为 **./film.html** 并去掉 **--resolution** 及其值。核对回执中的 **bytes** 和 **sha256**，再打开文件检查播放效果。 [SDK / MCP](../reference/api.md#film-api)

## 重新生成或恢复 {/* #film-recovery */}

研究影片生成期间，其所属会话保留在 **Active** 中并显示影片状态。如果影片对话框被另一会话的生成任务阻塞，选择 **Go to conversation** 打开所属会话，查看进度后再决定是否开始其他任务。

影片中断后，如果对话框提供 **Retry**，可继续复用已验证的场景、旁白和时间安排；检查点可跨进程重启保留。**Generate again** 则重新开始一次生成，适用于需要改变内容或明确放弃上次尝试的情况。两种操作都应继续检查进度与最终影片。

- 提示选择模型或检查凭据时，先在 **Settings → Model** 修复对应要求，再回到会话。
- 旁白下载失败时，选择 **Retry**，等待 **Installed** 后再生成。
- 会话改变或影片需要再尝试时，使用 **View research film → Generate again** 并确认。重新生成可能需要数分钟，也会再次使用模型额度。
- 只有准备删除当前分支的本地影片文件时，才选择影片对话框里的 **More actions → Delete research film**。确认框会说明原会话和另行保存的副本将保留。

查看已记录的步骤见[会话回放](session-replay.md)，单独执行验证见[可复现性](reproducibility.md)。

## 供集成方使用的远程旁白 {/* #remote-narration */}

开发集成时，[研究影片库](https://github.com/aipoch/open-science/blob/v1.3.5/packages/research-film/README.md#remote-speech-backends) 支持按请求传入 audio-speech 或 chat-completions 设置，要求返回 WAV。不传时使用本地语音。
