---
title: "Conversations and queued requests"
last_update:
  date: '2026-12-17'
---

import Screenshot from '@site/src/components/Screenshot';

# Conversations and queued requests

The Composer sends instructions and input references to the current session and lets you prepare follow-ups during execution. **Queue · Not saved** means a queued request has not yet become a saved transcript instruction.

## Start from a research idea {/* #research-starters */}

The empty conversation offers **Find literature**, **Deep paper reading**, **Statistical analysis**, **Scientific plotting** and other quick tasks. Use the arrows or scroll the row to find more.

1. Open **New** in the intended project. Preserve any draft you want to keep: clicking a quick task replaces the current draft, including an earlier template.
2. Hover over a task to preview its full prompt. Moving away restores the draft; hovering does not submit a request.
3. Click the task to place its template in the Composer. Fill the highlighted slots, such as the time range and research topic. **Tab / Shift+Tab** moves between slots; you can edit the surrounding wording too.
4. Attach the actual paper or data and wait for upload. Replace generic method, subject and output choices with your own requirements. A template does not supply evidence or example files.
5. Check the complete request, attachments and selected model, then send. Open the returned sources and files before accepting the result.

**Import previous research** remains a separate entry for a `.science` package.

<Screenshot src="/img/open-science/v141/quick-task.webp" alt="Find literature prompt with editable topic and time-range placeholders" width={1440} height={1000} windowBounds={[460, 360, 770, 365]} href="/docs/img/open-science/v141/quick-task.webp" linkLabel="Find literature prompt with editable topic and time-range placeholders" />

## Prepare a request with a checkable outcome

Select **New** in the intended project and enter a request in **Ask anything**. Name the input, desired output and any method constraints. For a complete starting example, follow [Your first project](first-project.md).

| Entry | Action | Check before sending |
| --- | --- | --- |
| + → Attach files | Choose a local file and wait for upload | Intended chip present; no transfer remains active |
| Attachment chip | Preview the staged input | Name and contents match the intended data |
| Remove attachment | Remove its draft reference | Does not delete the original local file |
| + → Your files | Select an existing project file | Correct artifact/version, not just a similar name |
| `@` | Select a file/artifact or available literature reference | Choose an actual suggestion to bind the reference |
| `/` | Select an available Skill | Method is relevant and prerequisites are available |
| `#` | Reference a session transcript for this turn | Does not promise to include all that session's files/kernels |
| + → Save as skill | [Turn a completed branch into a reusable Skill](../skills/create.md) | Finish current activity; inspect the tooltip if unavailable and verify the saved package |
| + → Context | Inspect current context usage | New unsent sessions can have a disabled entry |
| + → Review | Request review when eligible work exists | A result and compatible review path are required |

Long plain-text pastes above 10,000 characters or 300 lines become managed attachments. **Show in text field** restores that text to the editor when offered. At the start of an empty Composer, Up/Down browses prompt history; inspect restored attachments before resending.

## Select how work begins

The model selector chooses among configured models. Its reasoning options depend on the model/framework. Changes apply to subsequent requests, not an already running turn. **Agent controls** exposes permission mode, Auto-review, Specialist choice and Delegation; each has a separate effect.

| Send control | Use | Result/boundary |
| --- | --- | --- |
| Send message | Idle session, ready request | Saves a user message and starts execution |
| More send options → Plan first | Review steps before execution | Respond to the plan before approved work proceeds |
| Side chat | Discuss in an independent tab with restricted tools | New drafts inherit the conversation model and reasoning effort; check the Side Chat selection before sending. See [Side Chat](delegation.md) |
| Branch | Independent continuation where available | Check inherited history/files; see [Sessions](sessions.md) |
| Add message to queue | Prepare a follow-up while running | Pending request remains Not saved until delivered |
| Cancel run | Stop current execution | Wait for cancellation; already saved results are not automatically undone |

## Dictate a draft offline {/* #dictation */}

1. On macOS or Windows x64, place the cursor in the draft or template field. Select **Voice input** beside **Send**. Download the speech engine and base model once for Mandarin, English, Cantonese, Japanese and Korean. For French and Spanish, install the shared model under **Settings → Model → Local capabilities**.
2. Allow microphone access. Check for **Recording…** and choose **Start dictation** if prompted. Speech is transcribed on this computer. Watch the preview, then choose **Stop dictation** to keep the text or press **Esc** to discard it. Neither action sends a message.
3. If you switch conversations, return to the original draft or field. The text goes back to the original cursor position. If the draft has changed, use **Insert dictation** after checking the new text. Review names and numbers before **Send**.

### Dictate in the local web app {/* #web-dictation */}

1. Sign in to the local web app on the computer running Open-Science. Choose **Voice input** beside **Send**. If you see **Enable offline dictation** or **Update available**, choose **Open Settings** to check **Model → Local capabilities**. The web microphone cannot start the model download.

   <Screenshot src="/img/open-science/v144/voice.webp" alt="Voice input offers Open Settings before the speech model is installed" width={1440} height={1000} windowBounds={[452, 500, 782, 304]} href="/docs/img/open-science/v144/voice.webp" linkLabel="Voice input offers Open Settings before the speech model is installed" />

2. On a supported Mac or Windows PC, choose **Offline voice input → Install**. A remote browser cannot use the host’s speech engine. The Linux desktop has no microphone control.

   <Screenshot src="/img/open-science/v144/speech.webp" alt="Offline voice input in Local capabilities" width={1440} height={1000} windowBounds={[445, 602, 744, 231]} href="/docs/img/open-science/v144/speech.webp" linkLabel="Offline voice input in Local capabilities" />

3. Once the model is ready, choose **Voice input** again and allow microphone access in the browser’s site settings. Audio stays on this computer. **Stop dictation** or switching conversations ends recording and inserts the text in the original draft. **Cancel** or **Esc** discards the recording. Review the text before pressing **Send**.

## Refine a draft question {/* #optimize-question */}

In a project, write a draft in **Ask anything**, then select **Optimize question** beside the Agent controls. A configured, available model is required. The action uses the task model under **Settings → Model → Conversation models → Prompt optimization**; **Same as main model** follows Main.

1. Keep the research question, actual inputs and important constraints in the draft. Click **Optimize question** to start; typing alone does not invoke optimization.
2. Wait for the rewritten draft. Use **Cancel optimization** to stop. If you change the draft while the request is running, its late result is not applied over your edits.
3. Read the result before sending. Check numbers, identifiers, scope and any newly suggested requirements. The rewritten text replaces the draft; it has not been sent as a conversation message.
4. Select **Undo optimization** to restore the original draft, or edit the result yourself. Manual editing ends the one-step Undo opportunity. Removed pasted-text attachments can be restored as inline text rather than as missing attachment links.
5. Select **Send message** only when the question is ready. If optimization fails, retain the original draft, check the selected model and retry when appropriate.

<p className="example-label"><strong>Worked example</strong> Keep a teaching question within its evidence</p>

With Codex selected, this draft was refined while retaining all five values and the hypothetical scope:

```text
Explain the mean and median of 2, 4, 6, 8, 10 for a hypothetical
teaching example. Why can we not generalize to a population?
Keep it concise.
```

The revised draft explicitly requests limitations without invented participants, measurements or citations. **Undo optimization** restores the original question. The example's [project template](projects.md#optimization-template) supplies those constraints; optimization does not verify the eventual answer.

![A refined English question in the Composer with Undo optimization available](/img/open-science/v121/optimized-question.webp)

## Send precise feedback

<p className="example-label"><strong>Example</strong> Request input and output checks in a plan</p>

If the plan omits a source-integrity or output check, request it before approving. Adapt the output requirements below to your task:

```text
Add an explicit before/after SHA-256 check and reopen all three saved
outputs. Use compact sample labels in the plot, and include their exact
original column-name mapping in the CSV/report.
```

This was submitted through **Respond to Plan → Send Plan feedback**, followed by approval of the revised plan. It was not a demonstration of queue delivery. See [Planning](planning.md) for the actual controls and screenshots.

For a running task, use the queue when you need to change the next instruction. State what changes and what remains required. A message update does not itself authorize a newly requested package install or broader file access.

## Manage a running task's queue

1. Enter the follow-up in Ask anything while the run is active.
2. Select **Add message to queue**, then expand its count to read the pending text.
3. Use **Edit queued message** to bring it back into the Composer. Preserve/clear an existing draft first if the app asks.
4. **Remove queued message** removes the pending item, not an already delivered instruction.
5. Drag the reorder handle. For keyboard reordering, focus it, press **Space** to pick up the item, **Up/Down** to move it, then **Space** to drop it.
6. **Send now** requests delivery through the framework's supported follow-up path.
7. Check the reply against your correction.

Read **Sending…**, **Stopping…** or **Queued message will send after the current run finishes**. Some framework states defer delivery. **Not saved** means the text is not yet a durable transcript message; preserve important pending text before closing/reloading. A branch warning means the queue belongs to another message path. Resolve a send error on the existing item before adding duplicates.

### Send a correction before the next tool call {/* #send-now */}

With the built-in Agent running, open the queue and choose **Send now** on the correction. It takes priority over tool calls that have yet to start. It cannot undo an action already taken. After the model acknowledges it, look for a separate user message during the run. If the app confirms the correction did not reach the running turn, it queues it for the next one. If delivery is unclear, copy the queued text and check the conversation before removing or resending it.

<p className="example-label"><strong>Worked example</strong> Change the last observation</p>

Ask for the mean and median of 2, 4, 6, 8, 12. While the Agent works, queue a correction replacing 12 with 30 and choose **Send now**. Check the final numbers. The mean changes from 6.4 to 10 and the median stays 6. Include the corrected inputs when handing off the result.

<Screenshot src="/img/open-science/v142/queued.webp" alt="Queued correction and Send now" width={1440} height={1000} windowBounds={[389, 793, 891, 195]} href="/docs/img/open-science/v142/queued.webp" linkLabel="Queued correction and Send now" />

<Screenshot src="/img/open-science/v142/ack.webp" alt="Correction shown during the run" width={1440} height={1000} windowBounds={[400, 84, 862, 228]} href="/docs/img/open-science/v142/ack.webp" linkLabel="Correction shown during the run" />

### Recover a draft or retry a turn {/* #retry-turn */}

If saving takes longer, the message stays pending. Wait for confirmation before sending another copy. **Stop** can withdraw a follow-up still being prepared. After **Message not sent**, check the restored text and attachments before sending again. With **Message delivery unconfirmed**, check the conversation first to avoid sending twice.

If the latest turn failed after submission, fix the cause and check any files or actions already completed. Choose **Retry** on that turn. It reuses the same message and turn, keeping previous output, error details and any unsent draft with attachments. To change the original request, [edit it as a revision](sessions.md).

Previews, **Retry** and edited resends keep the version attached to the original request. To use a newer upload, attach it explicitly to a new message.

### Edit and reorder follow-ups while a report is being written

To revise several queued messages, edit the intended request, adjust its order, then remove any request you no longer need:

1. Select **Edit queued message** beside the intended item. It moves into the Composer and temporarily leaves the queue.
2. Revise the text and select **Add message to queue**. Check its position again; an edited request can return at the end.
3. To move the request earlier, focus its **Reorder queued message** handle, press **Space**, use the arrow keys, then press **Space** again.
4. Use **Remove queued message** beside a reminder or instruction you no longer need.
5. After delivery, check the saved transcript for the final text and order. Removed requests should not appear as delivered instructions.

![The two remaining requests after editing and reordering](/img/open-science/local-todo-batch/14-queue-reordered.webp)

Check that delivered replies follow the edited content and order. Items labeled **Not saved** have not entered the saved transcript; copy important unsent text before closing or restarting.

**Exit queued editing** ends queue-editing mode and leaves the text in the Composer. Editing removes the original item from the queue, so exiting does not put it back. To retain it, check the draft and add it to the queue again; to discard it, clear the draft.

### Preserve attachments when editing

When a queued request includes a file, confirm its attachment chip is still present each time you reopen the editor. Change the instructions, then select **Add message to queue**. After delivery, compare the file shown in the saved user message with the intended input. Ask for a file checksum when the exact file identity matters.

![The edited attachment request delivered with its file and checksum](/img/open-science/sept11-completion/queue-result.webp)

### A queued attachment becomes unavailable

If an edited queued message stops with **Managed file or its Session is deleted.**, inspect its attachment chips and the original file in Files. Preserve the request text, reattach the current file in a new ordinary message, and retry. Avoid repeatedly sending the same stale attachment reference. Keep the error and file identity for a diagnostic report if the new attachment also fails.

## Read activity and completion

Expand a tool card to inspect its arguments, code and output. After completion, open each requested result. If a step failed, use its first error to choose the recovery action in [Troubleshooting](troubleshooting.md).

**Show more** expands a long user request. **Copy message** and code Copy controls copy their respective content. **Scroll to end** returns to the latest event; the desktop run-marks rail jumps among prompts in a long conversation. Editing an earlier user message creates a revision; use [Sessions](sessions.md) to understand the selected path.

| Issue | Next check |
| --- | --- |
| Send disabled | Empty text, incomplete upload or unavailable session state |
| Queue edit refused | Existing Composer draft must be preserved/cleared |
| Original analysis continues | Confirm update delivery versus deferred state |
| Task waits after plan approval | A separate tool permission may still be pending |
| Model says Done but a tool failed | Inspect the first failure and actual saved artifacts before acceptance |

## Copy, download or enlarge an answer table

Hover or focus the response table to reveal **Copy table** (Markdown, CSV or TSV), **Download table** (CSV or Markdown), and **View fullscreen**. Choose the needed format, confirm the destination and reopen the file to check rows and headers. These actions export an existing answer; they do not rerun a Connector or create a managed artifact version.

![The returned metadata table in its full-screen view](/img/open-science/guides-walkthrough/60-response-table.webp)

For long-running work, use [Background tasks](notebook.md#background-tasks-and-result-delivery) to open or cancel the specific run. A queued follow-up is a pending instruction; a background task is already admitted work. Closing the task list does not stop execution.

Sources: [queue controls](https://github.com/aipoch/open-science/blob/v0.26.0/src/renderer/src/pages/workspace/ComposerMessageQueue.tsx), [delivery controller](https://github.com/aipoch/open-science/blob/v0.26.0/src/renderer/src/pages/workspace/workspace-message-queue-controller.ts).

## Drop files into a conversation {/* #conversation-drop */}

Drag ordinary files onto the conversation to attach them without sending. Drop or paste a single `.science` file to [import a package](research-packages.md#import-and-inspect-a-package). Keep it separate from other files.

Wait for uploads to finish and check the filenames in order. The model gets ordered file references tied to the attached versions. If you edit a source later, attach the new version and say which one to use. Supported images go directly to the vision model. If a notice names an unreadable image, the other files can still be used. Replace the image before asking about it.

## Mention a file by dragging it {/* #drag-file-mention */}

Drag a file card from **Files**, or the open artifact's file header, into the Composer. Confirm that the draft contains a mention for the intended file, add your question, then send. Dropping inserts context into the draft; it does not start a request. In a new conversation, the Files panel can also supply a mention. Check the selected project and file before sending.

## Answer a clarification question {/* #clarification-questions */}

Read the label on each question: **Single select** permits one option; **Multi select** permits several. Select the choices that answer that question. Longer option lists scroll inside the card. After submission, expand a past answer to inspect its full question, answer and option list.

Use **Type your own answer** for a different response, **Let the agent decide** to delegate that choice, or **Skip** to leave it unanswered. A typed response replaces the option selection. Use **Next** and **Back** to review a set of questions, then **Finish** to submit it. Merely selecting an option saves a draft; it does not finish the response. Wait for the card to resolve and the task to continue before sending the same answer again.

These cards clarify the research request. They do not grant tool permissions or approve a separate Plan.

## Preserve a draft while resolving a block {/* #draft-recovery */}

If a queued message reports an error, read it and use the offered undo action before editing or resending. A quit/reload warning can mean an unsent draft remains; return to the draft or deliberately discard it. Dropping a folder now asks you to select files inside it: open the folder, select the intended files and wait for their attachment chips.

For an expired model or Connector credential, follow the recovery action shown for that service, then return to the original conversation and check its state. Do not send the same request again while its earlier reply may still be in progress. Artifact `@` mentions are also available in remote web conversations; select the intended file/version before sending.

## Skip a clarification question {/* #skip-question */}

Use **Skip** to leave the current question unanswered, or its menu's **Skip all** for the remaining questions. **Let the agent decide** delegates the choice instead; it is a different response. Check the saved answer history and whether the conversation resumes before submitting another answer after an error.

## Recover a request from its error notice {/* #request-recovery */}

Read the notice beside the Composer and use its recovery action. Provider failures call for checking the selected account or model; environment failures call for checking the named runtime; input failures call for reviewing the draft or attachment. Session and internal failures have their own recovery actions. Preserve the draft and inspect the current turn before sending it again.

If a background task is still finishing, a follow-up can remain queued. Check its visible state rather than repeatedly pressing Send. After recovery, confirm the new request and its result in the intended session.
