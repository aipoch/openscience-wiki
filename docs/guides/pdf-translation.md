---
title: "Translate a full PDF"
last_update:
  date: '2026-12-03'
---

# Translate a full PDF

Read a paper in another language while retaining the original for comparison. **Full-text translation** prepares the document text, saves translated paragraphs as work progresses, and keeps saved translations with the managed PDF. It does not replace the original PDF or verify the paper's findings.

## Translate only the selected passage {/* #translate-selection */}

1. Open the PDF, select a short passage and choose **Translate selection** in the selection toolbar. Opening this control starts a translation request with the current model and target language.
2. Read the result in the popover without leaving the page. Use **Target language** or **Model** to change the choice; either change sends a new request. Available Agent and API models are listed separately.
3. Compare terminology, negation, numbers and units with the selected source. If **Translation failed** appears, check the model connection and use **Retry**. Close the popover when finished.

The selected text is sent to the chosen model. This translates a passage; it does not create a saved full-document edition or an exported translated PDF. For those, follow the full-text workflow below. A single-page image-only literature PDF can provide an OCR text layer in v1.3.5; check recognized text against the image before translating it.

## Prepare the paper and model {/* #prepare-translation */}

1. Obtain the full PDF and open it from [Library](library.md), Reading, Inbox, an uploaded attachment or a saved file. A reference with only metadata or an abstract is not a full-text PDF.
2. Enlarge the preview if needed, then choose **Full-text translation** in the PDF toolbar.
3. Choose **Prepare full text**. Wait for **Full text prepared** before starting a translation. Inspect the original pages if text is missing or the PDF is scanned; preparation does not guarantee that every figure label or table was extracted.
4. Choose **Target language**, then **Translation method** and **Model**. Use a model offered as available by the picker.

| Method | What to configure |
| --- | --- |
| **Agent** | An available Agent model, or **Main model** when supported. In v0.37.1, Codex subscription models cannot run this PDF translation operation. Select a compatible translation model without replacing the conversation's Main model. |
| **Direct API** | A configured, available API model. Subscription sign-in cannot be used as a Direct API credential. See [provider setup](providers.md). |
| **Local model**, when offered | Install the model through the displayed controls and wait until it is ready. Local translation runs one paragraph at a time. |

For Agent and Direct API, document text and the glossary are sent to the selected model. Check the chosen service before translating restricted material. The screenshot shows the preparation and model controls; the selected Codex subscription makes **Translate document** unavailable.

![Full text prepared, with translation language, method and model controls](/img/open-science/v0360/translation-settings.webp)

The pictured paper is Lang et al., [Non defect-stabilized thermally stable single-atom catalyst](https://doi.org/10.1038/s41467-018-08136-3), licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

## Translate and resume {/* #translate-resume */}

1. Open **Translation glossary** when a technical term needs consistent wording. Add a **Source term** and its **Preferred translation** with **Add term**. Review these terms before starting.
2. Leave **Advanced → Concurrent translations** at the default for a first run. More concurrent requests can encounter provider limits.
3. Choose **Translate document**. Watch the translated-paragraph count; a partial count is not a completed document.
4. To interrupt, choose **Cancel**. Completed paragraphs are kept. Use **Continue translation** to resume the saved work, or **Retry** when an error offers that action. Read a paragraph's error before using **Skip and continue**, which leaves a gap to review.
5. Reopen the same managed PDF and choose its edition in **Saved translations**. Check **Saved translation parameters** to confirm the language and model. To change them, choose **New translation**, rather than mixing different settings into a retry.

Verified copies of the same PDF share saved editions across Literature, Reading, Inbox and Workspace. Matching a filename or DOI alone does not establish identical content. This local sharing does not synchronize translations to another computer.

## Compare and export {/* #compare-export */}

Use **Original**, **Translation** and **Compare** to inspect the source and translated pages when available. Check technical terms, negations, quantities, units and figure references against the original. Review **Translation issues** and any passages that retain original text; a translated paragraph count does not guarantee that every passage fits the rendered page.

Choose **Export translated PDF**, save a separate copy, then reopen it in a PDF reader. Check the page count and several text-heavy and figure-heavy pages. Untranslated content remains in its original language; some passages retain original text in the PDF while their translations remain readable in the sidebar. Keep the original available for citations and scientific interpretation.

| If you see | Next step |
| --- | --- |
| **Prepare full text before translating.** | Complete preparation and inspect whether eligible paragraphs were found. |
| **This subscription model cannot run PDF translation. Select another model.** | Choose a supported translation model; changing the target language will not fix model compatibility. |
| Provider rate limit or temporary unavailability | Wait, then retry with the same saved settings. Avoid starting duplicate editions for the same interruption. |
| Progress could not be saved | Reopen the PDF to load the latest saved result before continuing. |

Use [PDF annotations and document notes](pdf-notes.md) to record reading questions. Translation and annotation are separate tools.

## Retry layout without translating again {/* #layout-recovery */}

If translated text is saved but the PDF layout fails, use **Retry PDF layout** when offered and export again before starting **New translation**. Layout recovery can reuse saved translations without another model request; creating a new edition or translating missing text can still make requests.

Compare reading order, tables, figure captions and code with the original. In v1.4.1, an unplaceable link, bookmark or destination is omitted as a click target instead of replacing an entire translated page with the original prose. Verify both the translated text and surviving navigation in the exported file; a missing link does not imply that its surrounding translation is missing.

## Check scientific layout {/* #scientific-layout */}

Before using an exported translation, compare a multi-panel figure and a table with the original. Keep legends with their panels, verify grouped headers and row labels, and check formulas, superscripts, symbols and units. v0.37.1 improves these source relationships and accepts valid embedded-font glyph-name differences during regeneration, but the original remains the evidence for a quotation or scientific claim. If an older export lost content, update the app and export again from the saved translation; retain the original and compare the new file.

In v1.0.0, **New translation** prepares fresh source text before starting the new edition. Use it when you intentionally need new extraction or different translation settings; an ordinary retry keeps the existing edition's settings. Wait for source preparation and review reading order, formulas and grouped content before exporting. Starting a new edition can make new model requests.

## Choose a content-first layout {/* #content-first */}

Before starting **New translation**, expand **Advanced** and enable **Content first** if you prefer a single-column reading layout. It is off by default and saved with that translation edition; its settings are locked while translating. To change the layout, create a new edition rather than treating Retry as a settings change.

This layout reflows translated body text and captions while preserving original images, tables, formulas and bibliography. Compare the source-to-output page mapping, then reopen the exported PDF and inspect figures and captions. Output page numbers can differ from the original: cite and verify claims against the source PDF.

### When one page cannot be rendered {/* #partial-page-recovery */}

Fixed-layout translation in v1.2.0 keeps successfully rendered pages when another page fails. Review **Translation issues**, identify the affected page and compare it with the original. Keep any untranslated text visible as such; do not describe a partially rendered PDF as a complete translation. Retry the affected work when the reader offers it, then reopen the exported file and check that page again. A healthy page being retained does not verify its terminology or scientific interpretation.

## Recheck older fixed-layout exports {/* #native-boundaries */}

v1.3.2 and v1.3.3 improve native text reconstruction around line breaks, column boundaries, captions and inline formulas. They also keep translated text from displacing native notation, form labels and adjacent graphics. For an older problematic export, keep the original PDF and saved translation, update the app, then export and compare the affected pages again. If the extracted source itself is incomplete, use **New translation** for fresh preparation; this can make new model requests.

Check reading order across columns, figure/caption pairs, mathematical symbols and clickable references. A repaired layout does not validate the translation or the underlying scientific claim.

v1.3.5 further improves scientific-text segmentation and native-layout writeback, and separates preview verification from generation. Recheck any previously affected columns, captions and formulas in the exported PDF; a completed translation still needs comparison with the original.
