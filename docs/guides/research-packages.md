---
title: .science research packages
description: Export a session with its files and evidence, then import and inspect the research record in another project.
last_update:
  date: '2026-12-17'
---

import Screenshot from '@site/src/components/Screenshot';

import ExampleDownload from '@site/src/components/ExampleDownload';

# .science research packages

A **.science** package carries conversation branches, files and evidence. Import it as read-only history. Create a writable copy with **Fork** on desktop, in the local web app or via [CLI/MCP](#cli-package-transfer).

## Choose what to share

| What the recipient needs | Export to use |
| --- | --- |
| Read or edit the conversation text | [Conversation PDF or Markdown](sessions.md). |
| Use selected original files | [File downloads or an artifact ZIP](files.md). |
| Inspect the conversation branches, files and evidence together | A `.science` research package. |

A package can contain uploaded research materials, conversation text and generated results. Review its contents before sharing. It is an independent copy: deleting local work does not remove packages already sent to others.

Side Chat conversations, private [reading bookmarks](bookmarks.md) and their notes are excluded from the package. Put information the recipient needs into a saved report or the conversation before exporting.

## Check the recipient’s version {/* #package-compatibility */}

Packages exported by **v0.33.0** include **RO-Crate 1.1** metadata in `ro-crate-metadata.json`. It describes the final exported snapshot and selected immutable files, including filenames, media types and their relationships. Re-export rebuilds those references for the new snapshot.

Use **v0.33.0 or a later compatible reader** to open these new exports: they declare the required `ro-crate` capability. Update an older receiving app before importing; renaming or removing the metadata is not a compatibility fix. Existing older packages remain readable without migration.

If you include supplementary files, ask the recipient to use v1.4.4 or a compatible reader. The package in the [reading-list example](#package-files) requires both `attachment` and `ro-crate`.

Use v1.4.4 on both ends to share resource folders. A reader must support `attachment-resources-v1`. **Files** accepts up to 1,000 ordinary files. Resource and size limits still apply.

This metadata travels inside the `.science` package. It does not rerun calculations, grant credentials or replace the [reproducibility checks on an artifact version](reproducibility.md).

## Export a research package {/* #export-the-session */}

Before exporting a session or uploading a Team case, review its files and web research. Search terms, source links, provider excerpts and fetched page text can all travel with it. If any of that material must stay private, pause sharing.

1. Finish or stop work in the session. Open its menu and choose **Export → Export Session package**.
2. Review the export scope and any omitted contents or size limits.
3. Confirm the export and save the `.science` file to the intended folder.
4. Follow progress until it completes, then use **Show in folder** to locate the file.

| Export option | How to choose |
| --- | --- |
| Essential export | Keep the essential record and literature metadata; omit optional literature PDFs. |
| Full export | Include available literature PDFs and the additional contents shown in the preview. |
| Customize contents | Select individual literature PDFs, optional files and versions; required evidence remains included. |

Literature metadata is always included. If a literature PDF is required evidence, **Essential export** is unavailable; use **Full export** or **Customize contents** and retain the required file. The exporter does not retrieve missing full texts. Check the listed PDFs and size before confirming; **Full export** does not remove every size or content limit.

<p className="example-label"><strong>Worked example</strong> Hand over a sample QC session</p>

This example in Open-Science v0.31.1 exports a session that summarizes the [GSE60450 sample QC table](../reference/example-data.md), imports it into another project on the same Mac, and continues from a Fork using **Codex subscription**. Start with the completed session containing `gse60450-qc-summary.csv`; the input table alone is not the research package.

Choose **Essential export**, check the contents and estimated size, then **Export**. This session's preview estimated **805.6 KiB**. Wait for **Package operation completed** before importing the saved file; your session's size will differ.

![Actual QC session export options and estimated size](/img/open-science/v0311/package-export.webp)

### Include supplementary files {/* #package-files */}

1. In the export dialog, open **Attachments → Files**. Choose **Upload files** or **Upload folder** from the upload menu. Use **New category** and **Move to category** to separate inputs from results. Check for skipped files.
2. Describe the reading order in **introduction.md** using Markdown. Type **@** to link a file, then check **Preview**. Wait for the attachments to save before choosing the export location.
3. After import, filter by **Science package attachments** in the project. Preview a file read-only or copy it into a chat. A fork or re-export carries these files along.

<p className="example-label"><strong>Worked example</strong> Pass on the PRISMA reading order</p>

This handoff uses the [two PubMed records](library.md#pubmed-search). Add **reading-order.md** under **Reading notes**. With **introduction.md**, the package shows two files.

<Screenshot src="/img/open-science/v143/package.webp" alt="Export with an introduction and a file in Reading notes" width={1440} height={1000} windowBounds={[220, 100, 1000, 295]} href="/docs/img/open-science/v143/package.webp" linkLabel="Export with an introduction and a file in Reading notes" />

<Screenshot src="/img/open-science/v143/readonly.webp" alt="Imported attachments and preview of introduction.md" width={1440} height={1000} windowBounds={[267, 49, 1168, 295]} href="/docs/img/open-science/v143/readonly.webp" linkLabel="Imported attachments and preview of introduction.md" />

### Add an HTML introduction {/* #html-introduction */}

For HTML use v1.4.5 or a compatible reader. You can also load a local HTML file. Use **@** to insert links or images from the attachments.

<p className="example-label"><strong>Worked example</strong> Guide readers through a PRISMA reading list</p>

1. Download <ExampleDownload path="/examples/prisma/core-reading-list.md">core-reading-list.md</ExampleDownload>. In a completed session, start a package export. Use **Attachments → Files → Upload files** to add the file.
2. Choose **html** beside the introduction name. Paste this snippet, then type **@** on a new line and select **core-reading-list.md**.

   ```html
   <h1>PRISMA handoff</h1>
   <p>Read the 2020 statement first. Compare its checklist with the 2009 version.</p>
   ```

   <Screenshot src="/img/open-science/v145/menu.webp" alt="Insert an attachment link in HTML with @" width={1440} height={1000} windowBounds={[221, 100, 998, 338]} href="/docs/img/open-science/v145/menu.webp" linkLabel="Insert an attachment link in HTML with @" />

3. Check the link in **Preview**. Wait for the files to save, then select **Choose save location…**. Only the selected format is exported. HTML uses UTF-8, has an 8 MiB limit and opens in a sandbox. Older readers may need an update.
4. After import, open the session. Follow the introduction link. The reading list opens in the center and **Session package guide** highlights it on the right. An open file is activated in place. Check resource status before installing anything.

   <Screenshot src="/img/open-science/v145/guide.webp" alt="Imported introduction beside the package guide" width={1440} height={1000} windowBounds={[245, 8, 1189, 309]} href="/docs/img/open-science/v145/guide.webp" linkLabel="Imported introduction beside the package guide" />

   <Screenshot src="/img/open-science/v145/reading.webp" alt="The PRISMA list opens in the center pane" width={1440} height={1000} windowBounds={[245, 8, 1189, 458]} href="/docs/img/open-science/v145/reading.webp" linkLabel="The PRISMA list opens in the center pane" />

Drag categories to reorder or nest them up to four levels. **Flatten all files** removes the hierarchy. Check links after moving files. The **?** prompt includes attachment paths. Inspect it before sending.

**Fork** retains inherited web searches, sources, excerpts and fetched text. The agent receives attachment names on each turn.

### Share a Skill, Connector or Specialist folder {/* #resource-folders */}

<p className="example-label"><strong>Worked example</strong> Share a reading checklist with its Skill</p>

Extract <ExampleDownload path="/examples/research-workflows/reading-check.zip">reading-check.zip</ExampleDownload> into a folder named **reading-check**. Keep the **templates** subfolder intact.

1. In the export dialog, open **Attachments → Skills**. Use the arrow beside **Upload local file** and choose **Upload folder**. Use **Specialists** for a Specialist.

   <Screenshot src="/img/open-science/v144/folder.webp" alt="Upload folder under Skills" width={1440} height={1000} windowBounds={[795, 210, 380, 155]} href="/docs/img/open-science/v144/folder.webp" linkLabel="Upload folder under Skills" />

2. Choose the whole **reading-check** folder containing **SKILL.md** and **templates/checklist.md**. Wait for **Folder packaged as reading-check.zip.** Keep the item checked and finish the export.

   <Screenshot src="/img/open-science/v144/attached.webp" alt="The selected Skill folder is now reading-check.zip" width={1440} height={1000} windowBounds={[795, 210, 380, 211]} href="/docs/img/open-science/v144/attached.webp" linkLabel="The selected Skill folder is now reading-check.zip" />

3. After [importing the session](#import-and-inspect-a-package), open **Session package guide → Skills → reading-check**. Expand **templates** and check the list against **SKILL.md**. Opening the ZIP only previews it.

   <Screenshot src="/img/open-science/v144/archive.webp" alt="The imported archive contains SKILL.md and the checklist under templates" width={1440} height={1000} windowBounds={[258, 44, 1177, 252]} href="/docs/img/open-science/v144/archive.webp" linkLabel="The imported archive contains SKILL.md and the checklist under templates" />

In the desktop preview, open **Import details** to compare content. For **Not imported**, check the source before choosing **Import**. For **Different version installed**, review local edits first. Skip installation if you see **This Skill has been imported**.

For **Connectors**, select a folder with exactly one JSON template at its root. Inspect the server definition before **Trust and import** installs it. Export replaces credential values with placeholders. Re-enter them locally after import.

## Import into a project {/* #import-and-inspect-a-package */}

On **New conversation**, choose **Import previous research** or drop or paste one `.science` file. If no project is preset, select an existing **Destination project** or **New project**. Review the summary and confirm **Import**. Closing the progress panel leaves the import running. Reopen it to check the result.

![Import previous research on the empty conversation page](/img/open-science/v0341/package-entry.webp)

1. Open the destination Project menu and choose **Import Session package…**, or drop one `.science` file into that project. Opening an associated file directly asks you to choose the destination project.
2. Review the package preview, destination and included or omitted contents, then confirm import.
3. Wait for completion and choose **Open imported Session**.
4. Inspect the conversation branches and open the files needed for the handover. Check that you can find the inputs and results relevant to your next task.

For this example, select the destination project **Public Genomics Examples**. The import preview lists **1 branch, 3 messages and 13 files**. It also says account credentials, permission grants and provider continuation identities are excluded. Check those details before selecting **Import**.

![QC package preview before import into the destination project](/img/open-science/v0311/package-import-preview.webp)

Open the imported session and its summary CSV. The **Imported research history** notice confirms that this copy is read-only and cannot execute code or continue a conversation directly.

![Imported QC record with its inherited summary and Fork to continue button](/img/open-science/v0311/package-import-readonly.webp)

## Discuss an imported step without changing the record {/* #linked-discussions */}

Use **Ask about this research** or a replay's **Ask about this step** to start a discussion linked to the imported parent. Inspect the attached evidence and send your question with an available model. The child discussion retains the parent's identity while the imported record stays read-only.

The sidebar places imported sessions under **Imported research** and shows their related discussions. Archiving the parent retains the relationship. Deleting the parent leaves its child discussions as ordinary conversations; do not rely on them as a replacement for a complete retained source package.

For new analysis, choose the prominent **Fork to continue** action. **View replay**, **Ask about this research** and **View files** remain available for inspecting the received record. A linked discussion is not a Fork and does not rerun its Notebook.

## Use the received research record

1. Select **Fork to continue** in the imported session, or **Fork** from its session menu. Wait for **Fork completed** and open the new session. Code does not run automatically.
2. Inspect the inherited summary, choose an available model and confirm a Python runtime is ready. This example used **Codex subscription / gpt-5.6-sol**. Imported credentials and permissions do not provide authorization on the receiving installation.
3. Send the following prompt. If a Python approval appears, inspect the requested calculation and approve it to continue.

```text
Use Python in Session Notebook with the standard library only.
Read the inherited gse60450-qc-summary.csv. Do not modify inherited files.
Compute total_raw_counts_sum divided by sample_count using decimal.Decimal
with precision 28. Save research-package-continuation.csv with metric,value
rows in this order: sample_count, total_raw_counts_sum,
mean_raw_counts_per_sample. Save research-package-continuation.md with the
input filename, calculation and result. Do not use the network or delegate.
Keep everything in English and return links to both new files.
```

4. Open both new files. This run returned **12** samples, a total raw count of **269027617**, and a mean of **22418968.08333333333333333333**. The mean summarizes the supplied QC table; it is not normalized expression or a differential-expression result.

![Fork completed and the new calculation files created using Codex](/img/open-science/v0311/package-continued.webp)

<ExampleDownload path="/examples/v0311/gse60450-qc-summary.csv">Inherited summary</ExampleDownload> · <ExampleDownload path="/examples/v0311/research-package-continuation.csv">New calculation</ExampleDownload> · <ExampleDownload path="/examples/v0311/research-package-continuation.md">Calculation notes</ExampleDownload>

The two new files are saved in the Fork; the source and imported summary remain unchanged. See [Fork an existing session](sessions.md#fork-session) for general usage. Imported usage is excluded from local activity totals.

A received verification record describes checks supplied by the sender. It does not mean this computer has rerun them. Read the file version, comparison criteria and outcome; see [Reproducibility](reproducibility.md) for how those checks work.

## Adjust transfer speed and follow background progress {/* #transfer-settings */}

Before exporting, choose **Customize contents → Transfer settings**. During an export or import, expand **Transfer details**. Set **Disk activity limit** to **Auto** for automatic adjustment or choose a fixed limit. Lower limits reduce disk activity and take longer. Reads and writes share this limit; it is not an Internet upload speed.

Choose **Run in background** to continue the operation with the dialog hidden. Reopen details from the background progress entry in the window to inspect the current file, progress and disk activity. Wait for completion before checking the exported file or opening the imported session.

![Disk activity limit in the research-package transfer settings](/img/open-science/v0333/package-transfer.webp)

## When the export flags sensitive content {/* #sensitive-export */}

If export stops at the sensitive-content check, expand **Sensitive-content evidence** and inspect the flagged files. Remove credentials or private material from the source, then start a new export when they should not be shared.

If the flagged material is intentionally part of an authorized handover, the failed export offers **I understand the risk and want to export anyway**, followed by **Export anyway**. This includes flagged content **without redaction**; it is not a privacy filter. The acknowledgment belongs to that export attempt and must be selected again after a failure. Review the resulting package before sharing it. For troubleshooting evidence instead, use [Export diagnostics](troubleshooting.md#session-diagnostics).

## Cancel or retry a transfer

**Run in background** hides the progress window while the transfer continues. Use **Cancel** to stop; hiding the window does not cancel the operation.

If cleanup is incomplete, use **Retry cleanup** before trying again. After a failure, **Try again** retries the same file and destination. Choose another package separately if that is your intent. Check the existing operation before starting a second import, then inspect the imported session and files when it completes.

## Replay a received research record {/* #replay-import */}

After import completes, choose **View replay** to inspect the recorded steps or **Discuss** to ask about them in a writable conversation. The imported source remains read-only. A discussion reference does not recreate its original runtime; use **Fork to continue** for a working copy. See [Session replay](session-replay.md).

## Import into a new project {/* #new-project-import-recovery */}

If an older version fails while adopting a package into a new project's catalog, update to v0.37.0 or later, inspect whether the destination already exists, and use the import dialog's recovery action before starting another import. Check the resulting session and files. The fix does not make imported sessions writable: use **Fork** to continue analysis.

## Import a package from a website {/* #browser-import */}

Use an installed desktop app on the **same computer** as the browser. The website must offer Open-Science package transfer; an ordinary download link alone does not provide it.

1. On a trusted package page, select its Open-Science import/open action. Allow the browser to open the desktop app. If asked for local-network access, grant it only to the site you intend to use.
2. Keep the page open while the app shows **Receiving package…** and **Validating package…**. A website receipt message only confirms delivery to the app.
3. In the app, review the package, select the destination project and confirm the import. Wait for completion, then open the imported session.
4. Inspect its files and evidence. The research record remains read-only; use **Fork to continue** for new research. Editing its title does not make the imported research writable.

If handoff is unavailable or blocked, download the `.science` file and use the existing import control. You can also drop it onto the project home. A normal folder drop into the Composer does not import a package. If an import reports a partial failure, check the destination for an existing session before retrying; do not create another project just to repeat the same transfer.

For website authors, the [browser-import SDK guide](https://github.com/aipoch/open-science/blob/v1.0.2/packages/open-science/BROWSER_IMPORT.md) requires HTTPS (or a loopback development origin), a same-computer desktop handoff and a nonempty package no larger than 2 GiB. Local receipt never replaces the user's final import confirmation.

## Use packages from the CLI or local web app {/* #local-package-transfer */}

From v1.0.5, the authenticated **local Web** workspace uses browser upload and download controls for `.science` packages. Remote web sessions do not gain this capability. The [website-to-desktop handoff](#browser-import) remains a separate flow.

### Import, download and Fork in the local web app {/* #web-package-transfer */}

1. Open the intended local workspace. Wait until the source session is idle, then choose **Export → Export Session package** from its menu. Select the package contents and choose **Choose save location…** to prepare the package.
2. Wait for the package to finish preparing. Select **Download** beside the completed package filename, then save it through the browser. A prepared backend package is not yet a saved browser download; check the downloaded `.science` file before sharing it.
3. On a new conversation page, select **Import previous research** and choose your `.science` file. Review the destination and any prompts. Wait for **Session imported**, check the project name, then choose **Open imported Session**.
4. In the local web app, inspect the imported record and select **Fork to continue**. After **Fork completed**, check the new session number and model before sending your next request. The copy has the same owner. The source stays read-only. You can also use the local [CLI](#cli-package-transfer).

![A prepared research package with its browser Download button](/img/open-science/v105/package-download.webp)

If upload, download or import fails, inspect the displayed result and destination before retrying. Do not treat a received file or successful upload as a completed import.

<p className="example-label"><strong>Worked example</strong> Check the imported values in a working copy</p>

In the [correction example](composer.md#send-now), the last number in the original request is 12 but the answer uses 30. In the copy, ask for a table comparing 2, 4, 6, 8, 12 with 2, 4, 6, 8, 30. Check which row explains the imported mean of 10.

<Screenshot src="/img/open-science/v142/imported.webp" alt="Fork to continue below imported research" width={1440} height={1000} windowBounds={[270, 876, 579, 114]} href="/docs/img/open-science/v142/imported.webp" linkLabel="Fork to continue below imported research" />

<Screenshot src="/img/open-science/v142/fork-checked.webp" alt="New comparison in the writable copy, with means 6.4 and 10" width={1440} height={1000} windowBounds={[406, 131, 862, 291]} href="/docs/img/open-science/v142/fork-checked.webp" linkLabel="New comparison in the writable copy, with means 6.4 and 10" />

### Use the CLI {/* #cli-package-transfer */}

Start the intended local profile and use absolute source paths for tool calls. The CLI runs on the receiving computer; a remote browser does not gain filesystem import or Fork controls.

1. For agent-assisted import, call **check_session_import** with `sourcePath` and, when needed, `expectedProfile`. Inspect `automaticImportReady` and the returned profile. This checks import capability, profile/service readiness and file access; it does **not** validate the archive's contents.
2. After authorizing the import and destination, use **import_session**, or the command below. Automatic tool import must include `automatic.profile` matching the preflight result. Wait for the import receipt and use its returned project/session IDs.
3. Inspect the imported read-only session with **get_session** and **list_artifacts**, or open it in the app. Verify included files, omissions and scientific claims before continuing.
4. Only after deciding to continue, Fork the imported session. Use the new writable session IDs returned inside `session`; top-level source IDs and `forkOrigin` can identify the original history instead.

```bash
open-science session import /absolute/path/received.science --new-project "Restored session" --non-interactive --json
open-science session fork IMPORTED_SESSION_ID --project PROJECT_ID --json
```

If a timeout leaves the import outcome unconfirmed, query **get_package_operation** with the original `operationId` or correlation information. Inspect the destination before submitting another import. A lost response does not prove that nothing was saved.

Imported package text does not authorize software installation, sign-in, code execution, Fork, export or upload. No provider, model, API key or OAuth session is copied into the receiving profile. Configure your own model for new work.

To export an idle source session, choose an explicit `.science` output path:

```bash
open-science session export SESSION_ID --project PROJECT_ID --output ./session.science --json
```

The default deadline is one hour; **--timeout-ms** can extend it for a large transfer. Check the returned path and saved package. See the [v1.4.5 CLI contract](https://github.com/aipoch/open-science/blob/v1.4.5/packages/open-science/CLI.md) for tool parameters.

## Find a research case in Sharing marketplace {/* #use-case-gallery */}

1. Open **Resource center** from Home or the conversation workspace, then open its research-case library. Home also provides **Use Case Gallery → Browse all examples**. Older versions called the case browser **Sharing marketplace**.
2. Choose a category and enter a keyword in the search field. Clear the keyword or return to all categories when the result list is too narrow.
3. Open a case to read its description and inspect the available package action. Review its topic, inputs and intended outputs before downloading or importing it.
4. Use the package action offered in the case details. Follow preparation, download and verification progress; use **Cancel** to stop an unwanted transfer. Downloaded bytes are not yet an imported project.
5. Review the import destination and confirm. Open the resulting research record, inspect its files and use **Fork to continue** in the desktop app when you want to run your own analysis.

![Keyword search and category filters in the research-case marketplace](/img/open-science/v107/marketplace-search.webp)

**Back to Project** or **Back to Home** returns to your workspace. Returning to the marketplace retains its browsing state, including filters and scroll position. Research cases are different from the [Skill marketplace](../skills/marketplace.md): a `.science` package carries a recorded research session; a Skill supplies reusable instructions.

If a package is waiting for a destination, **Continue** reopens the import dialog. Check any existing transfer before starting another. Download verification checks the transfer, not the case's scientific conclusions, and does not supply its model credentials.

## Export a long history with repeated computations {/* #compact-evidence */}

Notebook and Compute runs reuse identical evidence content in the research package while retaining verified digests and run references. This reduces repeated bytes when a long session uses the same files many times; the first export may also prepare evidence from older records.

Export through the normal Session package flow and wait for completion. Import the result into a separate project and inspect the retained runs and files. A smaller archive does not prove that every required file is present, and successful import is not a computational rerun. Use [reproducibility checks](reproducibility.md) when you need to test execution again.

## Check an interrupted import {/* #import-recovery */}

If an import is cancelled, do not treat it as completed. If a timeout leaves the outcome unconfirmed, look for the destination project and imported session before starting another import. Open any resulting session and inspect its files. For a missing or invalid package, select the intact `.science` file and keep the displayed error or correlation identifier when requesting help. Do not repeatedly import the same package without checking whether a previous attempt already created the session.

## Share and import Team cases {/* #organization-cases */}

[Sign in to Team](providers.md#lab-account). Confirm your organization. In the home page's **Use Cases**, choose **Team**. Search by case name or its eight-character share code. Open the case, inspect its author, package summary, included files and omissions, then choose **Import** and review the destination project. Wait for import to finish before opening the received record; use **Fork to continue** for new analysis.

To share your own session, open its research-package export dialog and review the selected contents. Choose **Export and upload**, enter **Case name** and **Description**, then **Confirm and upload**. This sends the selected package directly to the configured Team server for your organization. Wait for **Session package uploaded** before copying its **Share code**. Check the package for material you should not share before confirming; signing in alone does not upload a session.

## Recover a home-page case download {/* #case-download-recovery */}

Read the specific failure before retrying **Use Cases → Import**. A missing manifest or unavailable package needs a valid source package; repeated downloads do not create one. For a timeout, network or server error, check the connection and retry later. A verification failure requires a fresh official package. For disk-full or storage errors, check free space and access to the displayed destination.

After an interrupted import, inspect the project list before importing again. Open the received session and its files after completion. For an export failure, wait for Notebook reads or other named work to settle, then retry the export; a partial file is not a completed research package.

From v1.3.5, package operations place temporary working files under the configured data root. Check free space on that volume as well as the export destination before transferring a large package; free space on the system drive alone may not be sufficient.

While another case is being imported, the button reads **Importing another case** and the original import keeps its progress indicator. Return to that import and inspect its result before starting another.
