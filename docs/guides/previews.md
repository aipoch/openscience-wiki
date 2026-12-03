---
title: "Opening and previewing files"
last_update:
  date: '2026-12-03'
---

import ExampleDownload from '@site/src/components/ExampleDownload';

# Opening and previewing files

Open a saved result to inspect its selected version. This page covers shared viewing controls and ordinary document formats. Use [Tables](../tools/tables.md) for data interpretation and [Scientific viewers](../tools/viewers.md) for sequence and structure controls.


## Search the selected passage {/* #search-selection */}

Select a word or single-line phrase in **Original PDF**, the translated PDF, or the translation sidebar, then press **⌘F** on macOS or **Ctrl+F** on Windows/Linux. Find starts with that selection; press **Enter** to advance through highlighted matches. You can edit the search field to look for another phrase.

Search also matches phrases that wrap across lines in the source. If no match appears, check the selected reading surface and whether the page has searchable text. A result locates wording; it does not validate the paper’s claim.

![Find using selected PDF text](/img/open-science/v1.4.0/pdf-selection-search.webp)

[Lang et al., 2019](https://doi.org/10.1038/s41467-018-08136-3) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

## Open, enlarge and return

A generated-file card opens its preview. **Open … in split view beside the session** keeps the conversation visible. Select another tab to switch files, **Open full screen preview of …** to enlarge one, and **Close preview of …** to close that surface. **Collapse preview panel** hides the panel without deleting its open files. A full-screen preview and a full-screen Files library are different views.

| Header control | Meaning |
| --- | --- |
| Filename and version | Confirm the selected result before downloading or citing it |
| Download | Save a copy of that result |
| File actions → Provenance | Inspect evidence attached to a managed artifact version |
| View in context | Return to the session that produced the artifact |
| Previous / Next file version | Navigate immutable saved revisions when available |
| Edit / Compare | Available only for supported managed content; see [Files](files.md) |
| Close | Dismiss the view; this is not Delete |

The closing behavior above applies to file previews. A [Side Chat tab](delegation.md) has a separate confirmation: closing stops that side discussion and removes its conversation. A full application restart also clears remaining Side Chats. Messages already delivered to Main remain saved.

To save a reading location for yourself, select text or a PDF region and choose **For me**; see [Reading bookmarks](bookmarks.md).

## Read files by format

### Read a result table

<p className="example-label"><strong>Worked example</strong> Read the RNA-seq QC table, figure and report</p>

Open `rnaseq-sample-qc.csv`. In this example, it shows **12 rows · 6 columns** and uses the first row as headers. Horizontal scrolling exposes long source-column names and the metrics to their right. The table's row numbers are display positions, not gene or sample IDs.

![The twelve-sample QC table](/img/open-science/guides-walkthrough/42-rnaseq-table.webp)

Check that column labels and full identifiers are readable. Field definitions and checks against the shared baseline are in [Tables and datasets](../tools/tables.md).

The source `.txt` is a tab-separated matrix; a text viewer may display it as text rather than the CSV grid. Do not rename a file's extension and assume its delimiter or scientific meaning changed. Very large previews can be bounded; read any displayed row/column limit before treating the visible subset as the full dataset. Format limits are in [Reference](../reference/formats.md).

### Inspect the figure

Open `rnaseq-library-sizes.png`. Use **Zoom in**, **Zoom out** and **Reset zoom**; open full screen when axis labels are too small. Zoom changes only the view. It does not resample the source matrix or update a statistical result.

![The actual raw-count totals figure in full-screen preview](/img/open-science/guides-walkthrough/54-rnaseq-figure.webp)

Read the raw-count axis, all twelve sample labels and their mapping in the CSV/report. Different bar heights alone do not establish differential expression. The example is a descriptive pre-analysis check, with no normalization or hypothesis testing.

### Read methods and provenance together

Markdown renders headings, lists, code and links. Read the report's checksum and method before accepting the plotted result. An authored link opens its destination through the applicable source-preview or external-browser action; inspect the full hostname before treating it as evidence. A failed or blocked source preview is not confirmation that its contents were read.

Use **Provenance** to inspect the selected artifact's code, execution log, messages, environment and review. Read any **partial**, **bounded** or **No review for this version** label using [Notebook and execution evidence](notebook.md).

### Read Office files and multi-page figures

<p className="example-label"><strong>Worked example</strong> Inspect Office and TIFF reading copies of the QC results</p>

The <ExampleDownload path="/examples/gse60450/office/GSE60450-qc-reading.docx">Word report</ExampleDownload>, <ExampleDownload path="/examples/gse60450/office/GSE60450-sample-qc.xlsx">Excel workbook</ExampleDownload>, <ExampleDownload path="/examples/gse60450/office/GSE60450-qc-overview.pptx">PowerPoint slides</ExampleDownload> and <ExampleDownload path="/examples/gse60450/office/GSE60450-qc-figures.tiff">two-page TIFF</ExampleDownload> present the same saved GSE60450 QC results. These are reading copies, not new analyses.

| Format | Steps and what to check |
| --- | --- |
| DOCX | Open the report. Use **Previous / Next** to visit both pages or **Outline** to jump to a heading. Press ⌘F (macOS) or Ctrl+F (Windows/Linux), search for `raw-count` and check its matches and the methods. Full-screen preview gives more room; there is no Word editing ribbon. |
| XLSX | Open the workbook, then choose **Summary** or **Samples** at the bottom. Scroll horizontally for the last column. Samples contains 12 data rows plus its header, spacing and source notes; the viewer reports 17 used rows, not 17 biological samples. Values are a preview of the saved workbook, not evidence of a fresh calculation. |
| PPTX | Open the slides, choose the **Page 2** thumbnail or **Next**, and check **2 / 2**. Use **Find** to search for `normalization` on the methods slide. **Notes** displays embedded speaker notes; use the [presentation editor](presentation-editing.md) to change slide text and formatting. |
| TIFF | Open the figure and use **Next page / Previous page**. The two pages show raw library sizes and detected-gene medians. **Zoom in / Zoom out / Reset zoom** changes the view; check **Page 1 of 2** or **Page 2 of 2** before interpreting the figure. |
| JSON | Open <ExampleDownload path="/examples/gse60450/office/GSE60450-qc-summary.json">the summary</ExampleDownload> to inspect source text, identifiers and values. It displays as code rather than an expandable object tree. |
| HTML | Open <ExampleDownload path="/examples/gse60450/office/GSE60450-qc-summary.html">the reading table</ExampleDownload>. **Source** shows the HTML; **Render** restores the formatted document. Neither mode reruns the QC. |

![Page controls and actual text matches in the Word reading copy](/img/open-science/v0333/word-search.webp)

![The second PowerPoint page, navigation thumbnails and search match](/img/open-science/v0333/powerpoint-pages.webp)

![Selecting Samples in the actual workbook preview](/img/open-science/local-todo-batch/47-workbook-samples.webp)

![The second page of the actual TIFF](/img/open-science/local-todo-batch/50-tiff-second-page.webp)

If **Preview unavailable → Open this Office file in your default app to view it.** appears, use **Open** for a local file, or **Download** for a managed upload, then open it in a compatible application. This fallback keeps the original file available when the built-in preview cannot display it.

### Other supported viewers

The following table lists preview modes and controls for supported file types.

| Family | What to inspect | Controls and boundaries |
| --- | --- | --- |
| PDF | Page number, readable text, source PDF | Thumbnails, outline, document search, page navigation, zoom and selectable regions; scanned pages may lack searchable text |
| Code / plain text | Complete relevant block and language | Line numbers, syntax display, copy/download; oversized content can be limited |
| JSON / HTML | Structure or rendered document | Rendering is not permission to execute code with application privileges |
| Images / TIFF | Resolution and selected image | Image zoom/pan; TIFF has a dedicated rendering path |
| Office files | Whether the managed renderer succeeds | Download/open externally if DOCX/XLSX/PPTX preview is unavailable; PPTX supports [slide editing](presentation-editing.md); DOCX/XLSX preview is not a full Office editor |
| Biological sequences | Sequence identity and extent | Sequence-oriented view for supported FASTA inputs |
| Molecular structures | Parsed model and chosen representation | Rotate, zoom, pan and supported Cartoon/Stick/Sphere/Surface/Line representations; missing structural data can disable a representation |
| Unknown or unsupported file | Name, size and fallback message | Download for a suitable external viewer; do not infer valid content from the extension |

For PDF context, link only the papers relevant to the current task and unlink them when the next task should not use them. The app supports up to three linked PDFs per session. A literature record without an attached PDF provides metadata, not proof that full text was read; see [Library](library.md).

### Diagram source and format-specific controls

For a rendered Mermaid diagram in a conversation, select **View source** in its action bar to read the underlying diagram text; **View diagram** returns to the rendering. The toggle becomes available after rendering and is disabled while an error replaces the diagram. It changes the view, not the analysis or source file.

<p className="example-label"><strong>Example</strong> Switch between a Mermaid diagram and its source</p>

In a new conversation, ask: **Show a Mermaid flowchart with three steps: Attach a file → Inspect the preview → Save a report. Do not include file links.** Once rendered, hover over the diagram, select **View source**, and confirm the three nodes. Select **View diagram** to return; use **View fullscreen** if labels are too small.

The diagram displays the requested steps. To inspect a saved file, open its actual file card; a diagram node alone is not an artifact reference.

| Format | What to check |
| --- | --- |
| Single-page PDF | No multi-page Reading entry; use the PDF's ordinary preview controls |
| CSV | Inspect the displayed range; a bounded preview must not be treated as the complete input/export |
| Office workbook | Check the selected visible worksheet and renderer error; use the original file for unsupported editing |
| TIFF | Check the selected page and rendering result before interpreting pixel/sample values |
| JSON | Consult the preserved source text when formatting matters |
| Markdown tables | Focus the table actions to use copy/download/full-screen controls with the keyboard |

Implementation references: [Mermaid controls](https://github.com/aipoch/open-science/commit/5f6e7995), [PDF condition](https://github.com/aipoch/open-science/commit/2722da2a), [CSV](https://github.com/aipoch/open-science/commit/9275c2c0), [Office](https://github.com/aipoch/open-science/commit/0291871f), [TIFF](https://github.com/aipoch/open-science/commit/52152ed4).

## Extract PDF figures and tables {/* #pdf-extraction */}

Use this when you need a figure or a reusable table from a PDF. Open a PDF attached to a conversation, a generated PDF, or a readable PDF in [Library](library.md). Bibliographic metadata alone is not an extraction input. Uploaded PDFs support the same **Figures & Tables** analysis; you do not have to add a Library record first.

1. Open the PDF preview and select **Figures & Tables** beside **Original PDF**.
2. On first use, choose **Download and continue**. Wait for the model download and integrity checks; analysis then starts automatically. If the resources are already installed and the page offers **Analyze PDF**, select it.
3. Follow the page progress. After completion, select a candidate and use **Show in PDF** to compare it with the source page, caption and surrounding text.
4. For a figure, open its image preview and use **Copy image** or **Download image**. For a table, select **Table**, choose **TSV**, **HTML** or **Markdown**, then use the copy/download action. Choose **Image** when you need to inspect the source crop.
5. Reopen the exported file. Check row/column alignment, merged headers, units, footnotes and cross-page content before using it in an analysis or report.

Extraction runs locally after the model resources are downloaded. Reopening the same PDF can reuse cached results; **Analyze again** reruns extraction when needed. Cancel through the progress control if you need to stop. If analysis is incomplete, inspect the failed-page notice rather than treating the visible candidates as the complete document.

**Unplaced table text** and **Table notes** preserve content that needs review. If structured cells are unavailable, use the source crop and original PDF; do not infer missing cells. Scanned and rotated pages are not supported by this extraction workflow. A PDF can remain readable even when extraction is unavailable.

### Extract a figure from an uploaded paper {/* #uploaded-pdf-extraction */}

<p className="example-label"><strong>Worked example</strong> Inspect Figure 1 from Lang et al., 2019</p>

Use the publisher PDF for [Non defect-stabilized thermally stable single-atom catalyst](https://doi.org/10.1038/s41467-018-08136-3), by Lang et al., under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The screenshots show the paper figure as displayed by Open-Science.

1. Add the PDF through **+ → Attach files** in a conversation. After sending the message, open the uploaded attachment card.
2. Select **Figures & Tables**. On first use, complete **Download and continue**; wait until the page reports **Analysis complete**.
3. Select **Fig. 1** in the index. This uploaded copy places the figure on **PDF page 3**. Compare its image panels and caption; the extracted image is evidence to inspect, not a new finding.

![Completed local figure extraction from the uploaded Lang paper](/img/open-science/v0371/pdf-extraction.webp)

4. Choose **Show in PDF**. Confirm **3 / 10** in the original preview and compare panel labels, scale bars and curves. Use the original page to resolve a page-number or caption mismatch before citing the figure.

![Show in PDF returns to the original figure on page 3 of 10](/img/open-science/v0350/uploaded-pdf-source.webp)

### Ask the agent about an extracted figure or table {/* #pdf-agent-evidence */}

1. Open the intended PDF, use **Read with agent** to link it to the current session, and complete **Figures & Tables** analysis for the relevant pages. Before sending your question, confirm that the PDF remains in the Composer’s reading context. A Library record by itself is not a linked PDF, and linking alone does not run this analysis.
2. Ask about a specific figure, table or algorithm. Include its label or page and the question you need answered.
3. Inspect the tool activity: **list_pdf_elements** finds the available extracted elements; **read_pdf_element** reads the selected evidence. Ask for the source page and any missing or uncertain content in the answer.
4. Compare the answer with the original figure or table, including headers, units and notes. If extraction is absent or incomplete, analyze the missing pages and retry; a caption alone cannot establish a trend or an exact table value.

<p className="example-label"><strong>Example</strong> Request table evidence from a linked paper</p>

> Read Table 1 from the linked PDF's extracted elements. Report the physical PDF page, column headings and values relevant to my question. Preserve units and footnotes, and identify any missing cells or incomplete extraction.

These tools read existing extraction results; they do not start PDF analysis. Table output may arrive in several batches, and figure/algorithm evidence can be delivered as an image. Check that the selected model supports the required image input; a delivered image alone does not prove it was interpreted correctly.

## Load remote media deliberately {/* #remote-media */}

Images, audio and video linked from a model response wait for you to activate loading. Read the destination hostnames shown by the control before proceeding. Approval applies to that displayed element and its URLs, not every future response or the whole domain. Closing the preview does not undo a request already sent.

Mermaid diagrams containing remote images can be blocked before loading; request an ordinary diagram without embedded images when needed. For images sent to a model, Open-Science removes ancillary metadata from the model-input copy while preserving the original file. This does not remove sensitive content visibly present in the image.

Large static images are resized in the copy sent to the model to stay within model limits. Keep and inspect the original file when resolution matters for a scientific measurement.

## Verify the downloaded file

Open the intended preview, choose **Download**, confirm the filename and location in the system save dialog, then save. Open the downloaded copy and check its content. Download saves the original file; switching TIFF page or Excel sheet does not restrict the download to that page or sheet.

## When a preview fails

Confirm the file saved successfully, then check the exact version and format. Try Download to distinguish a viewer limitation from an unavailable file. For a local file changed outside the app, use Reload where offered. Do not overwrite the input to repair a rendering issue. Report the filename, type, size, app version and displayed error; exclude private file contents unless they are needed for diagnosis.

## Annotate a PDF

Open **Notes & Annotations** to manage highlights, area marks, page notes and document notes. **Show notes sidebar** keeps notes beside the original page. The download menu separates **Download original PDF** from **Download PDF with annotations**. Follow [PDF annotations and document notes](pdf-notes.md) for a complete reading, search and export walkthrough.

For **Figures & Tables**, first-time local model installation can try approved download mirrors when the primary source is unreachable. Wait for download and integrity checks before choosing **Analyze PDF**. Mirrors do not remove the need to install these resources; a cached result can reopen without a fresh analysis.

## Read a PDF in the first message {/* #first-message-pdf */}

1. Open a paper with a readable PDF in **Library** and choose **Read with agent**.
2. Select the target project and **New conversation**. Check that the composer shows the PDF under **Reading** and the preview shows **In session context**.
3. Ask a question immediately. You do not need to send a separate introductory message before linking the paper.

<p className="example-label"><strong>Worked example</strong> Ask about the mechanism in Lang et al., 2019</p>

The example uses [Non defect-stabilized thermally stable single-atom catalyst](https://doi.org/10.1038/s41467-018-08136-3), an open-access paper under CC BY 4.0, with **Codex subscription**.

![A new conversation with the PDF linked under Reading before its first message](/img/open-science/v0331/pdf-first-message.webp)

```text
Using the linked PDF, explain how Lang et al. distinguish non-defect
stabilization from defect trapping. Give the paper title and DOI,
two specific findings with PDF page or figure locations, and one
limitation. Keep the answer in English and cite only evidence you
can actually read.
```

The response retrieves passages from the linked PDF and identifies the paper, mechanism and locations to check. Open the cited pages alongside the response and verify each claim against the original. A reference to a figure in the text does not mean the figure image has been extracted or visually interpreted; use [Figures & Tables](#pdf-extraction) when image evidence is needed.

![An English response beside the original PDF, with Reading context retained](/img/open-science/v0331/pdf-first-response.webp)

For highlights and document-level notes, continue with [PDF annotations](pdf-notes.md).

## Keep a source website signed in {/* #persistent-source-preview */}

The built-in browser preview for live source websites retains its site session across visits and app restarts. If a source requires an existing account, sign in on that source's page and continue reading. Closing the preview does not sign out of the website; use the website's own sign-out action when needed. Retaining a login does not automatically give the agent full-text access or change network access rules.

## Ask about a newly uploaded PDF {/* #uploaded-first-message */}

<p className="example-label"><strong>Worked example</strong> Locate thermal-stability evidence in an uploaded paper</p>

This example uses the same open-access Lang et al. paper above, uploaded as a local PDF into a new conversation with **Codex subscription**.

1. Select **New**, then **+ → Attach files** and choose the PDF. Wait for the upload to finish.
2. Open the attached PDF and check the **Reading** context before sending the first request.
3. Ask the following question, then expand the reading-tool results and inspect the answer's page references.

```text
Read the attached paper. Identify its title and DOI, and tell me which
figure shows the experimental evidence for thermal stability. Give the
PDF page and distinguish the paper text from any figure image you can
inspect. Keep the response in English.
```

![The uploaded PDF and Reading context before the first request](/img/open-science/v0351/first-pdf-draft.webp)

The response identified **Figure 1 on PDF page 3** from the paper text and caption, alongside DOI `10.1038/s41467-018-08136-3`. Open page 3 and compare the cited panels with the source. Text search alone did not provide extracted figure images: the answer explicitly distinguished readable text from images it could not inspect. For visual interpretation, first use [Figures & Tables](#pdf-extraction) and inspect the extracted region.

![The completed first-message response with the original PDF and the limits of image access stated](/img/open-science/v0351/first-pdf-answer.webp)

## Translate the document {/* #full-text-translation */}

Open **Full-text translation** in the PDF toolbar to prepare text, choose a supported model and save a resumable translation. Follow [Translate a full PDF](pdf-translation.md) for model requirements, original/translated comparison and PDF export. Keep the original for checking figures, tables and quotations.

## Check extracted scientific structure {/* #scientific-structure-check */}

After **Analyze PDF**, open a figure and table alongside the original page. Confirm that figure crops include every panel and their captions/legends, and that tables retain grouped headers, row groups, units and footnotes. A nearby formula or paragraph must not become a table cell or figure caption. v0.37.1 improves these boundaries and source-cell references; extraction remains something to check before reusing values. If an older saved extraction is incomplete, use reanalysis when the reader offers it, then compare the resulting elements before replacing a downstream table.

In v0.37.2, extraction further corrects figure/table ownership and legacy PDF math symbols. Compare minus signs, Greek letters, superscripts, subscripts and operators with the rendered source before copying a formula or table value. A cleaner extraction is not a substitute for checking the scientific expression.

v1.0.0 further improves native table and figure ownership, including repeated records, sparse columns and scientific fractions. When checking a table, keep repeated rows as separate records unless the source identifies them as duplicates. Compare fraction numerators/denominators, grouped labels and empty cells with the original page; do not fill an empty cell from neighboring prose.

## Check PDF search coverage {/* #pdf-search-coverage */}

When PDF search reports incomplete coverage, treat its matches as results from the text it could search. No match does not prove the phrase is absent from the whole paper. Inspect relevant pages in the original PDF, especially scanned pages, figures, equations and tables. Reader-mode extraction and translation can preserve more structure, but the source PDF remains the reference for checking content.

For DOCX previews, check continuous list numbering and table borders against the downloaded document before quoting or sharing the result.

## Preserve a Word template when generating DOCX {/* #docx-templates */}

Attach the `.docx` template to the session and ask the Agent to create a separate report while preserving its layout, table formatting, borders and page structure. State which content to replace and which template elements to retain. v1.0.5 improves this preservation; it does not make every template identical across Word-compatible viewers.

Open the generated file in its preview, then download it and inspect it in the Word application you will use for delivery. Check table widths, page breaks, headers, footers and long text before sharing. Keep the original template so the output can be compared and revised.

## Automatic PDF reading order {/* #automatic-pdf-reading-order */}

From v1.0.6, linked PDFs use automatic text ordering. Open the attachment and use **Read with agent** when you want to ask about it; you no longer need to configure persistent reading-order regions above the PDF. Older messages with manual regions also use the automatic order.

Complete, valid logical tags take priority. Untagged, unrotated left-to-right text can use layout-based ordering; incomplete tags or unsupported layouts fall back to the PDF's native text order. These fallbacks do not guarantee that every multi-column page, table or formula will read correctly.

Keep the source open when reviewing an answer. Check the cited page, column and figure or table against the PDF, especially if sentences seem interleaved. Use the [figure and table extraction tools](#pdf-extraction) when the visual material is the subject of the question.

In v1.0.8, automatic ordering also uses positioned text to distinguish prose columns from table rows. PDF extraction checks crop boundaries against the native source. When a table cell is ambiguous, keep its original text and reliability warning with the extracted result; compare it with the page image before using the value in an analysis.

## Read a scanned PDF with OCR {/* #scanned-pdf-ocr */}

OCR is an optional local component for pages without usable text. It recognizes text from page images; it does not translate the paper, validate a table or prove that every page was read.

1. Open **Settings → Model → Local capabilities** and find **Text recognition (OCR)**.
2. Keep **English**, which is always selected, and choose the languages actually used in the document. Additional choices are Simplified Chinese, Traditional Chinese, German, Spanish, French, Japanese, Korean and Russian.
3. Select **Install** and wait for **Installed**. After adding a language, use the offered **Install** or **Update** action to download its recognition data. Choosing a language alone does not download it.
4. Open the PDF and choose **Read with agent**. Ask about a small, specified page range first. If a reading tool offers OCR installation because text is missing, complete it and ask the Agent to read those pages again.
5. Expand the reading result and inspect **Pages with text** and any missing-page warning. **OCR was used. Verify recognized text against the PDF.** identifies recognized content. Compare names, numbers, units and quotations with the original image before using them.

![OCR language choices and installed local recognition component](/img/open-science/v107/ocr-settings.webp)

OCR has page and time limits. A page with recognized text can still contain unread figures, equations or table structure, so a successful read is not evidence of complete extraction. If a download fails, resolve the displayed download/storage problem and use **Retry**; ordinary text PDFs can still be read without waiting indefinitely for OCR. See [PDF annotations](pdf-notes.md) for keeping reading notes beside the source.

## Preview a figure from its reference {/* #inline-figure-preview */}

1. Open the original PDF and find an in-text reference such as **Fig. 1** or **Table 1**. Activate the recognized reference to open its preview beside the passage. Recognition also handles references with only the number linked, and supported references without a PDF link.
2. Check the figure/table number and caption. The preview can show the matched crop or the destination page when an exact crop is unavailable. Zoom or pan when needed.
3. Choose **Show in PDF** to inspect the source page and surrounding text. Close the preview or press **Escape** to return to reading.

If no preview is available, navigate to the original page or use [Figures & Tables](#pdf-extraction). A reference preview is a reading aid; verify panel labels, units and the caption before citing it.

![The Fig. 2 reference opens a preview of page 4 beside the original text](/img/open-science/v1.3.5/inline-figure-preview.webp)

## Extract figures through remote web access {/* #remote-pdf-extraction */}

In a paired [remote browser](remote-access.md), open the PDF and use **Figures & Tables**. The reader now exposes extraction, cancellation, OCR language, model-resource management and cache clearing as on desktop. Downloads and extraction run on the computer hosting Open-Science; keep it running and connected. Cancel stops the requesting session’s operation. Inspect the source page and exported table or image before using a result.
