---
title: "Create and share a research film"
last_update:
  date: '2026-12-17'
---

import Screenshot from '@site/src/components/Screenshot';

# Create and share a research film

Open-Science turns a snapshot of a finished conversation into a narrated presentation. The model writes the script without rerunning the analysis or validating the findings. English speech runs locally by default. You can choose an external voice.

## Prepare the session and narration {/* #prepare-film */}

1. Use the desktop app or authenticated local web app and open the session and branch you want to present. Finish the current response first. A blank session or one still awaiting a reply cannot generate a film.
2. Check the recorded inputs, results and limitations. Remove sensitive material from the source you intend to share before starting; review the generated film separately before distributing it.
3. In **Settings → Model**, confirm a compatible Main model and working credentials. An existing Codex subscription can remain selected with the Codex runtime.
4. For **Local Kokoro · English**, choose **Local capabilities → Research narration → Install** and wait for **Installed**, or use **Install and generate** in the film dialog.

Each branch stores its own film. Select the right branch and keep the computer running during generation. Script writing uses model tokens.

## Choose a narration language and voice {/* #speech-services */}

1. Open **Settings → Model → Conversation models**. Under **Scenario models**, expand **Text to speech**. Keep the local voice or open **Speech services → Add speech service**.

   <Screenshot src="/img/open-science/v145/scenario.webp" alt="Text to speech under Scenario models" width={1440} height={1000} windowBounds={[437, 154, 762, 685]} href="/docs/img/open-science/v145/scenario.webp" linkLabel="Text to speech under Scenario models" />

2. Name the Audio Speech/WAV service. Enter its HTTPS base URL without `/audio/speech`, credentials or query parameters. Enter the API key separately. Only loopback services allow HTTP and an empty key. Redirects are blocked.

   <Screenshot src="/img/open-science/v145/config.webp" alt="Speech service, model, voice ID and language" width={1440} height={1000} windowBounds={[437, 154, 762, 690]} href="/docs/img/open-science/v145/config.webp" linkLabel="Speech service, model, voice ID and language" />

3. Enter **Model ID** and **Voice ID**. Set **Voice language**. **Test voice** sends a sample. After **Save**, select that voice under **Text to speech**. New films in all three modes send narration text to the service. Charges may apply. Existing films keep their audio.

## Generate and watch {/* #generate-film */}

1. Open **Session actions → Generate research film**. In replay, the same action is available under **More actions**.
2. Choose **Film mode → Research explanation** for the question, methods and findings, **Operation replay** for conversation actions, or **Scene video** for a prepared 3D scene. Read the model-usage explanation, resolve the listed prerequisites, then select **Start generation**. Prepare the scene first for [Scene video](#scene-video).
3. Follow the writing and media-generation stages. You can close the dialog while generation continues, then reopen **View generation progress**. **Cancel** stops the film job, not the source conversation.
4. When **Research film ready** appears, inspect the title and duration, then choose **Play research film**.
5. Watch the entire film. Check numbers, units, explanations, visuals, narration and the stated limits against the source session. Pay particular attention to whether hypothetical examples or preliminary results are still described as such.

Check chart columns, filters, row order and values. The conversation language appears above the narration language. Matching languages or incomplete translation leave only the narration subtitles.

<Screenshot src="/img/open-science/v141/film-mode.webp" alt="Research explanation, Operation replay and Scene video modes" width={1440} height={1000} windowBounds={[360, 140, 720, 411]} href="/docs/img/open-science/v141/film-mode.webp" linkLabel="Research explanation, Operation replay and Scene video modes" />

<p className="example-label"><strong>Worked example</strong> Explain a five-number teaching example</p>

Start a conversation with Codex and send:

```text
In English, explain a small hypothetical teaching example: observations
are 2, 4, 6, 8, 10. Compute their mean and median, then explain in no more
than 200 words why this five-number example does not support a claim
about a real population. Do not use tools or create files.
Keep the numerical result explicit.
```

The completed answer gives a mean and median of **6** and explains the absence of a defined population or sampling design. Check those points before selecting **Generate research film**. This is a teaching example, not an empirical study.

![Research-film generation from a completed teaching conversation](/img/open-science/v120/film-progress.webp)

![Ready research film with English narration and playback action](/img/open-science/v120/film-ready.webp)

In v1.2.1, switching to another session does not stop film generation. Keep the app running and return to the source session's **View generation progress** or **View research film** to inspect the result. Explicitly cancelling the film job still stops generation.

## Export a reviewed film {/* #export-film */}

Open the generated player in the preview. Select **More actions → Download** to save the portable HTML player. For a video file, select **Export MP4**; if prompted, choose **Install and export**. Save through the desktop dialog or browser download flow, then check the resulting file. Narration resources and the MP4 export component are separate downloads.

For the same research film, saving from the preview menu or tab menu preserves the same lossless narration.

Wait for export to finish, then reopen the saved file outside Open-Science. Check playback, sound, captions and the ending. Cancelling a save dialog does not produce an exported file. Keep the original session or [`.science` research package](research-packages.md) when recipients need to inspect the underlying evidence; an MP4 alone is a presentation.

![Research-film player and MP4 export control](/img/open-science/v120/film-player.webp)

## Prepare a 3D scene film {/* #scene-video */}

1. In the intended branch, ask the Agent to use **3D Assets** to prepare a film-ready scene from the existing research outputs and publish it as an artifact. State which figures, models and explanations it should use. Inspect the scene and source evidence before continuing.
2. Finish that response, then open **Generate research film → Film mode → Scene video**.
3. If **This branch needs a film-ready 3D scene.** appears, return to the same branch and prepare or correct the scene. Selecting this mode alone does not create the prerequisite scene.
4. Start generation when the requirements are met. Review the complete player, narration and scene navigation before exporting. A 3D presentation adds no new experimental evidence. Check the selected scene’s name, exhibits and controls in the player. If the scene lets you project a figure into the 3D view, try that control before sharing.

When the scene is missing, choose **Copy prompt → Go to conversation** in a writable branch. Paste the prompt and check for the **/3D Assets** Skill mention before sending. The film follows the visible conversation from the first message and picks up later scene edits automatically.

<Screenshot src="/img/open-science/v144/scene-original.webp" alt="Scene video offers Copy prompt and Go to conversation" width={1440} height={1000} windowBounds={[360, 140, 720, 551]} href="/docs/img/open-science/v144/scene-original.webp" linkLabel="Scene video offers Copy prompt and Go to conversation" />

## Generate and share from a browser {/* #web-film */}

The authenticated local web app supports film generation and export. On first use, rendering needs a browser component of roughly **100 MB**, downloaded and cached on the host computer. Keep the host online for that download and running during generation/export. Fetching this component does not upload the session; film authoring still uses the configured model provider.

A paired browser can generate and play a film without taking over the desktop's session view. Playback uses an isolated document without external network requests, forms, pop-ups or app control. Export the portable HTML player when recipients need a standalone copy, and reopen that copy before sharing. These film controls do not enable unrelated desktop-only functions in remote web access.

## Manage a research film from the terminal {/* #film-cli */}

[Prepare the session and narration](#prepare-film) first. Replace the three IDs with the actual project, session and branch IDs. Keep the same branch and mode for each command. Choose **research-explanation**, **operation-replay** or **scene-video**.

```bash
open-science session film generate SESSION_ID --project PROJECT_ID --branch BRANCH_ID --mode operation-replay --json
open-science session film status SESSION_ID --project PROJECT_ID --branch BRANCH_ID --mode operation-replay --json
```

Repeat **status** until the current job finishes. An earlier film can remain available while a replacement is being generated. To stop an active job, replace **status** with **cancel**. For export, use the chosen **result.filmId** as **FILM_ID**.

```bash
open-science session film export SESSION_ID --project PROJECT_ID --branch BRANCH_ID --mode operation-replay --film-id FILM_ID --output ./film.mp4 --resolution 1080p --json
```

For an HTML player, set **--output** to **./film.html** and omit **--resolution**. Check **bytes** and **sha256** in the receipt, then play the saved file. [SDK / MCP](../reference/api.md#film-api)

## Regenerate or recover {/* #film-recovery */}

While a research film is generating, its conversation stays in **Active** with the film status visible. If a film dialog is blocked by another conversation's generation, select **Go to conversation** to open that owner and inspect progress before starting another job.

When a film is interrupted and the dialog offers **Retry**, resume to reuse validated scenes, narration and timings. Checkpoints survive a process restart. **Generate again** starts a fresh attempt instead; use it when changing the intended content or deliberately discarding the previous attempt. Inspect the progress and completed film after either action.

- If generation asks you to select a model or check credentials, fix that requirement in **Settings → Model**, then return to the session.
- If the narration download fails, use **Retry** and wait for **Installed** before generating again.
- Use **View research film → Generate again** after changing the session or when the result needs another attempt. Confirm the new generation; it may take several minutes and use model capacity again.
- Use the film dialog's **More actions → Delete research film** only when you want to remove this branch's local film files. The confirmation explains that conversation content and separately saved copies are kept.

See [session replay](session-replay.md) for inspecting the retained steps and [reproducibility](reproducibility.md) for executing a separate verification.

## Remote narration for host integrations {/* #remote-narration */}

For integrations, the [research-film library](https://github.com/aipoch/open-science/blob/v1.3.5/packages/research-film/README.md#remote-speech-backends) accepts per-request audio-speech or chat-completions settings and requires WAV output. Without them, the library uses local speech.
