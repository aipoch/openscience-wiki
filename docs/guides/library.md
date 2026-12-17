---
title: "Literature library and citations"
last_update:
  date: '2026-12-17'
---

import Screenshot from '@site/src/components/Screenshot';
import ExampleDownload from '@site/src/components/ExampleDownload';

import ToolOperationGroup from '@site/src/components/ToolOperationGroup';

# Literature library and citations

For a direct search, open the full Library and choose **Add → Search databases and import**. Follow the [PubMed example](#pubmed-search) to save selected records. To have the Agent suggest candidates, describe your topic and criteria in a conversation and review **Library → Inbox**, as in the [journal-club workflow](../workflows/journal-club.md). **Search references** filters existing records.

The Library is a shared local bibliography. Projects and collections link to its records; adding the same paper to another collection does not require another copy. This guide uses the three real PRISMA papers from the [core-reading workflow](../workflows/core-reading-list.md). That workflow owns the research goal and acceptance checklist; this page explains the Library's controls and record lifecycle.

To reuse a figure or table from an attached PDF, follow [PDF extraction](previews.md#pdf-extraction). Metadata import and automatic full-text retrieval do not themselves extract figures or tables.

## Choose the correct view

Opening **Library** from Home enters the full bibliography. In a project workspace, the sidebar's **Library** opens a compact preview on the right.

1. Choose **Inbox**, **Current project**, **All references**, or an opened **Collection**, then use **Search references** to find existing records.
2. Select **Abstract** to read a summary and **Show more** to expand it. **No PDF attached** means that record has no PDF; an abstract is not full text.
3. For smart collections, imports and record management, choose **Open in Literature**, or **View in Literature** on a record.

![Reading a current-project abstract beside the literature-search conversation](/img/open-science/v0333/library-preview.webp)

In the full Library, **Back to Project / Back to Home** returns to the previous context. Its **Settings** opens citation styles.

| View | Contains | Use it for |
| --- | --- | --- |
| Inbox | Agent-discovered candidates awaiting your review | Check identities and sources before acceptance |
| All references | Accepted active records | Search, edit and organize your bibliography |
| Duplicates | Suspected identifier/metadata match groups | Compare before merging |
| Trash | Removed reference records | Restore or deliberately delete permanently |
| Project | References linked to that project | Keep the bibliography relevant to a research question |
| Collection | A thematic group, including nested collections | Reuse a reading set across projects |

![Three accepted papers in the real PRISMA collection](/img/open-science/guides-walkthrough/51-library-collection.webp)

### Add a reference to a conversation draft {/* #add-reference-to-chat */}

In the workspace **Library** preview, select a record's **Add to chat** to put its reference in the current Composer. Use **Choose another conversation** beside it to search other conversations by title or number, or start a new conversation. Check the destination project and conversation, add your question, then send it yourself. **Add to chat does not send a message automatically.**

For several papers, first enable **Batch actions**, select the records, check the Selected count and use the batch **Add to chat** action. **Clear selection** clears that selection; **Done** exits batch mode. This opt-in mode belongs to the compact workspace preview; the full Library retains its own table-selection controls.

![An existing paper reference added to the conversation draft, ready for a question and manual sending](/img/open-science/v0340/library-add-to-draft.webp)

**Reference details** opens metadata and attachments; **View in Literature** opens the full Library record. Adding a reference does not download its full text. A record marked **No PDF attached** still has only its available metadata, abstract and other existing content.

### Review candidates beside the conversation {/* #workspace-inbox */}

1. Open the workspace **Library → Inbox**, or choose **Open Inbox** on the agent's saved-reference card. The conversation remains open beside the review queue.
2. Check **All projects** and **Pending review**: this queue contains pending candidates across projects. Use **Search references** to narrow existing candidates, and inspect each title, DOI, source and proposed destination before accepting it.
3. Choose **Accept** for a checked candidate, or **Dismiss** to remove it from the queue. **Undo** restores a dismissed candidate to pending review; it does not undo an acceptance.
4. For several candidates, turn on **Batch actions**, explicitly select rows on the current page, verify **Selected**, then choose **Accept**. Selection is limited to the current page; changing the query or page clears it. Use **Clear selection** or **Done** before choosing a different set.
5. Confirm accepted records in **Current project** or **All references**. Acceptance saves bibliographic records; it does not retrieve missing PDFs. If you need the full management view or previously dismissed records, choose **Open in Literature**.

<p className="example-label"><strong>Worked example</strong> Review two PRISMA candidates</p>

The conversation below uses Codex to look up the PRISMA 2020 and 2009 statements and save their metadata to Inbox. After checking their DOIs, dismiss one candidate, then use **Undo** to restore it; the queue goes from two candidates to one and back to two.

![Two pending candidates beside the conversation with Accept and Dismiss actions](/img/open-science/v0341/inbox-review.webp)

Enable **Batch actions**, select both records, check **Selected: 2**, then choose **Accept**.

![Two explicitly selected candidates with Selected: 2](/img/open-science/v0341/inbox-batch.webp)

Inbox then shows **Inbox is clear**. Switch to **Current project** to see **2 references**, both still marked **No PDF attached**. The PRISMA 2020 statement's actual publication year is **2021**.

![Both accepted records in the project, with no PDFs attached](/img/open-science/v0341/inbox-accepted.webp)

### Display journal data {/* #journal-attributes */}

**Library → Journals** imports journal datasets with a source and year and displays matching attributes in reference details and tables. Follow [Journal datasets and reference attributes](journal-datasets.md) for the complete steps, sample CSV and screenshots.

## Share references with your team {/* #team-literature */}

1. On desktop, [sign in to Team](providers.md#lab-account). In Library, open **Team → All team literature** to create or edit references and organize them in nested collections.
2. Select personal records and choose **Share to team library**. If identifiers match, use **Fill missing fields** for gaps or **Keep separate** for distinct papers. Review conflicts before **Overwrite with my changes**.

Everyone on the team can download shared material. The team server receives metadata, sanitized source links and any selected PDFs, supplements and AI overview. Inspect originals for embedded notes. Reading status, ratings, private notes and Open-Science annotations stay local.

Use **Save to personal library** or **Link to project**. To send completed fields back to a matching record, choose **Sync local bibliographic details**. Restore mistakes from **Team trash**. Permanent deletion affects everyone.

[Team journal datasets and citation styles](journal-datasets.md#team-styles)

## Add or import a record

Select **Add** and choose the source. Selecting one PDF opens its metadata editor; selecting several opens **Import PDFs**.

| Entry | Input | Check before saving |
| --- | --- | --- |
| Add reference | Bibliographic fields or an identifier such as DOI or PMID | In v1.2.0 a title may be omitted when an identifier is supplied; review the generated title and complete the metadata before citing |
| Import PDFs | One or several local PDFs | Extracted metadata against each paper; multi-file selection uses the batch flow below |
| Import references | BibTeX, RIS or NBIB | Valid/invalid entries, destination and identifier matches |
| Import from Zotero | Local Zotero 10+ library or collection | Preview matches, collection scope and local PDFs; see [Zotero import](#zotero-import) |
| Search databases and import | Keywords or a PubMed query | [PubMed search](#pubmed-search) |

### Search PubMed and import references {/* #pubmed-search */}

<p className="example-label"><strong>Worked example</strong> Build a PRISMA reading list</p>

1. In **Library**, use **New collection** beside **Collections** to create **PRISMA reading list**. Open **All references → Add → Search databases and import**. You can start with keywords, without downloading papers.

   <Screenshot src="/img/open-science/v143/menu.webp" alt="Database search in the Add menu" width={1440} height={1000} windowBounds={[787, 46, 312, 360]} href="/docs/img/open-science/v143/menu.webp" linkLabel="Database search in the Add menu" />

2. Choose **PubMed**, enter the query below and select **Search**. Expand **Abstract** to compare [Page et al. (2021)](https://pubmed.ncbi.nlm.nih.gov/33782057/) with the extension for living reviews by [Akl et al. (2024)](https://pubmed.ncbi.nlm.nih.gov/39562017/). Check the journal and year as results change over time.

   `PRISMA 2020 statement[Title] AND BMJ[Journal]`

3. Select both records. Selections persist across pages. Under **Import to**, choose **PRISMA reading list** and click **Import 2 references**. When the records show **Already in this collection**, close the dialog and open the collection.

<Screenshot src="/img/open-science/v143/abstract.webp" alt="Two BMJ records selected for the PRISMA collection" width={1440} height={1000} windowBounds={[350, 50, 740, 900]} href="/docs/img/open-science/v143/abstract.webp" linkLabel="Two BMJ records selected for the PRISMA collection" />

Here **Attachment** is empty for both records. Use **Find full-text PDF** separately. For a paper already in Library, use **Add to this collection** if offered. Restore a paper marked **In Trash** first. Check conflicting identifiers before importing.

<Screenshot src="/img/open-science/v143/collection.webp" alt="Two saved references with an empty Attachment column" width={1440} height={1000} windowBounds={[248, 18, 1183, 342]} href="/docs/img/open-science/v143/collection.webp" linkLabel="Two saved references with an empty Attachment column" />

<ToolOperationGroup>
<summary>Import a folder's selected PDFs</summary>

### Import a folder's selected PDFs

1. Select the PDFs for the reading set. Wait for metadata extraction; a detected DOI can be used to complete bibliographic fields. Check the result against the paper.
2. Check the destination displayed beside **Import to**; it comes from the Library view where you started the import. Under **When identifiers match**, choose a policy from the table below.
3. Use each checkbox or **Select all** to choose this batch. **Show more** reveals additional listed files.
4. Select **Import selected**. Read the overall progress and each file's status; a failed file is not a completed import.
5. To stop, select **Stop** and wait for **Stopping…** to settle. Already committed references remain; an in-flight operation may finish.
6. After stopping, select the remaining Ready files and use **Import selected**. If the dialog offers **Retry unfinished** after a failure, use it for the unfinished selection. Inspect any retained reference before starting a fresh import, particularly if its PDF upload was interrupted.
7. Use **Done** or **Close** when the dialog offers it, then open the destination and verify its records and PDFs. **Cancel** abandons preparation before import.

| Identifier-match policy | Result |
| --- | --- |
| Reuse existing reference | Reuse the matching record instead of creating another bibliography entry |
| Keep as separate reference | Keep a distinct record for later comparison and duplicate review |
| Fill empty fields | Fill missing fields while retaining existing/conflicting values |

The batch can show **Pending**, **Reading…**, **Ready**, **Importing…**, **Completed**, **Failed** or **Skipped**. Selection, metadata readiness and import completion are separate states. If the app reports **PDF upload cancelled. The reference was kept.**, check that retained record's attachments; cancelling the upload did not remove the bibliography entry.

![Two real PRISMA PDFs ready for import](/img/open-science/v0.27.0/02-pdf-batch-ready.webp)

With **Reuse existing reference**, a PDF whose extracted title or DOI does not match can still create a separate record. After import, open each paper and confirm its title and DOI. Correct mismatches before [merging duplicates](#resolve-duplicates-and-recover-references). **Completed** confirms import, not accurate identification.

![Completed batch and per-file results](/img/open-science/v0.27.0/03-pdf-batch-completed.webp)


</ToolOperationGroup>

<ToolOperationGroup>
<summary>Stop a batch without losing completed work</summary>

### Stop a batch without losing completed work

A **Stop** request allows the current item to finish. Inspect every row: **Completed** items are retained and cannot be selected again; select remaining **Ready** rows and use **Import selected** to continue. If failures expose **Retry unfinished**, correct the reported cause before retrying and check that completed records were not duplicated.

![Stopped PDF import retains its completed row](/img/open-science/local-todo-batch/09-pdf-import-stopped.webp)

**The reference was kept. Retry to finish adding its PDF.** means the bibliography entry was saved but its attachment is unfinished. Check that the original PDF is still available at the selected location and opens normally, then select **Retry unfinished**. After retrying, return to the destination collection and open the PDF to check its content. If the result could not be confirmed, inspect your library before starting another import.


</ToolOperationGroup>

<ToolOperationGroup>
<summary>Bring a bibliography from another reference manager</summary>

### Bring a bibliography from another reference manager

<p className="example-label"><strong>Worked example</strong> Import PRISMA records with three matching policies</p>

Open the destination collection first, then choose **Import references** and a `.bib`, `.ris` or `.nbib` file. The preview reports the detected format, destination, new/existing/skipped counts and matching records. Expand **View details** to inspect titles and authors before importing. Bibliographic imports do not download PDFs.

| Choice | Checked result with the PRISMA statement |
| --- | --- |
| Keep as separate reference | BibTeX created one record; Duplicates then contained one matching-DOI group |
| Reuse existing reference | RIS reused one record, with zero created, skipped or failed |
| Fill empty fields | The [PubMed NBIB record](https://pubmed.ncbi.nlm.nih.gov/19621072/) added PMID `19621072` and PMCID `PMC2707599`; existing title and five creators remained |

Click **Import selected**, wait for **Import complete**, inspect Created/Reused/Skipped/Failed, then select **Done**. Reopen the record: an import count alone does not establish correct metadata. Filling empty fields can add identifiers and an abbreviated journal name without replacing the full journal title.

![BibTeX import with an explicit duplicate policy](/img/open-science/local-todo-batch/02-bibtex-import.webp)

![NBIB import fills missing bibliographic fields](/img/open-science/local-todo-batch/05-nbib-fill-fields.webp)


</ToolOperationGroup>

## Add references from identifiers or links {/* #doi-link-import */}

Use **View examples** to check the format of a DOI link, DOI, arXiv ID, PMID or PMCID. Watch the status of each row. **Retry** repeats just that lookup. In the review, filter for conflicts and invalid entries before importing. Check which source failed. If Crossref finds no match, verify the DOI. For a timeout or rate limit, wait and retry only that row.


1. **Library → All references → Add → Add from identifiers or links**
2. Enter one identifier or link per line. Supported inputs include DOI, doi.org links, arXiv IDs or abstract/PDF links, PMID, PMCID and official PubMed/PMC article links. Use explicit prefixes such as `PMID: 19621072` for a PubMed ID. Ordinary publisher URLs are not accepted by this entry.
3. Select **Find references**. Each batch allows up to **100 non-empty lines**, counted before deduplication. Split a longer list into smaller batches. The lookup normalizes identifiers and combines equivalent entries.
4. With several inputs, inspect the results and select **Review references**. Resolve failed lookups or leave them out; they have not been saved. In **Import references**, inspect selected records and **When identifiers match**, then select **Import selected**.
5. For a single input, use **Review reference details**, check or edit the metadata, choose the duplicate policy and select **Save** instead.
6. Read **Import complete** and its Created/Reused/Skipped/Failed counts, then reopen the saved references. **Reuse existing reference** keeps existing metadata; use another offered policy only after comparing records. Retrieve PDFs separately with **Find full-text PDF** or **Add files**.

<p className="example-label"><strong>Worked example</strong> Import two PRISMA statements without duplicate records</p>

Paste these three lines:

```text
10.1136/bmj.n71
https://doi.org/10.1136/bmj.n71
PMID: 19621072
```

<Screenshot src="/img/open-science/v108/batch-input.webp" alt="Mixed DOI and PubMed inputs in the batch import dialog" width={1280} height={720} windowBounds={[320, 206, 640, 310]} href="/docs/img/open-science/v108/batch-input.webp" linkLabel="Mixed DOI and PubMed inputs in the batch import dialog" />

The DOI and DOI link identify the same paper, so the lookup returns two references: the PRISMA 2020 statement in BMJ and the PRISMA 2009 statement in PLoS Medicine. Check their titles and identifiers in the review.

<Screenshot src="/img/open-science/v108/batch-review.webp" alt="Review two resolved PRISMA references and choose how to handle existing records" width={1280} height={720} windowBounds={[270, 16, 740, 688]} href="/docs/img/open-science/v108/batch-review.webp" linkLabel="Review two resolved PRISMA references and choose how to handle existing records" />

In this example both records already existed. Choosing **Reuse existing reference** finished with **0 Created, 2 Reused, 0 Skipped, 0 Failed**, leaving the library without extra copies. A new library will instead create the selected records.

<Screenshot src="/img/open-science/v108/batch-complete.webp" alt="Completed import reuses two existing references" width={1280} height={720} windowBounds={[270, 124, 740, 474]} href="/docs/img/open-science/v108/batch-complete.webp" linkLabel="Completed import reuses two existing references" />

A versioned arXiv link resolves current metadata, which may differ from an older PDF revision. Compare the PDF you attach. For an unresolved identifier, correct the input and retry, or use a bibliography-file import. Metadata lookup alone does not obtain the full text.

## Generate a study overview {/* #study-overview */}

1. Configure an available **Main model** in **Settings → Model** and check the provider connection. Open a reference with an abstract or a readable attached PDF.
2. In its details, find **Paper overview** and select **Generate overview**. Keep the reference open while generation runs.
3. Read the source label before using the result: **Based on abstract**, **Based on full text** or **Based on selected passages**. The five sections cover **Research question**, **Study population**, **Research methods**, **Main findings** and **Study limitations**. Information absent from the source is marked **Not reported in the available source**.
4. Check important claims, numerical results and limitations against the original paper. An abstract-based overview does not establish that the full paper was read.
5. Reopen the reference to return to its saved overview. Use **Regenerate** after changing the source or when a new overview is needed. Results use the current interface language; changing that language or the underlying source can require another generation.

If generation asks for a source, add an abstract or readable PDF. In the browser, a long request can report a failure before the overview is saved. Wait briefly, then close and reopen the reference to check for a result before retrying. If none appears, check the main model and provider login, then generate again. A stored PDF that cannot be read is not usable full-text evidence.

<p className="example-label"><strong>Worked example</strong> Read a single-atom catalyst paper’s abstract</p>

Add DOI `10.1038/s41467-018-08136-3` with **Add from identifiers or links**. Open **Non defect-stabilized thermally stable single-atom catalyst**, check its **Abstract**, then select **Generate overview**. This example uses Codex with `gpt-6-astra` and has no PDF attachment.

<Screenshot src="/img/open-science/v108/study-overview.webp" alt="Saved English study overview with five fields, an abstract source label and Codex model" width={2082} height={1239} windowBounds={[661, 200, 760, 664]} href="/docs/img/open-science/v108/study-overview.webp" linkLabel="Saved English study overview with five fields, an abstract source label and Codex model" />

The saved result is labeled **Based on abstract**. **Study limitations** reads **Not reported in the available source** because the supplied abstract does not state limitations; this does not mean the study has none. Close and reopen the reference to read the saved overview without generating it again.


## Explore an overview as a mind map {/* #overview-mind-map */}

1. Open a saved **Paper overview**, or generate one from the reference's abstract or readable full text. Check **Based on abstract**, **Based on full text** or **Based on selected passages** before using it.
2. Switch from **Text** to **Mind map**. The same overview is reused without another model request. Its five categories are **Research question**, **Study population**, **Research methods**, **Main findings** and **Study limitations**.
3. Select a category or article-specific topic. Read the supporting quotation and source label, then return to the original abstract or indicated PDF page to verify the claim. Missing information is not a negative scientific finding. In a narrow panel, look directly below the selected topic for its explanation. A node focused with the keyboard scrolls into view.
4. Use the zoom controls to inspect the map. Choose **Export full overview as SVG** to save the complete overview, then reopen the SVG and check its text and sources.

An older saved overview can lack article-specific topic data. Use **Regenerate** when you need a newly generated map; regeneration uses the selected model. Merely switching views or exporting the saved overview does not regenerate it.

The map below uses the same Lang paper with its PDF attached, so its label is **Based on selected passages**. The selected topic cites the abstract; other topics may cite PDF pages. Read each source label individually.

<Screenshot src="/img/open-science/v141/overview-mind-map.webp" alt="Paper overview mind map with a topic, supporting quotation and source" width={1440} height={1000} windowBounds={[340, 80, 760, 840]} href="/docs/img/open-science/v141/overview-mind-map.webp" linkLabel="Paper overview mind map with a topic, supporting quotation and source" />

## Generate several overviews together {/* #batch-overviews */}

1. In the Library, select **one to five references** with an abstract or readable full text. Configure Main before starting; overview generation uses that model.
2. Select **More actions → Generate overviews** and follow **Batch overviews**. Inspect each row, not only the finished count.
3. Select **Pause** when needed. Allow in-progress requests to settle; the saved batch retains completed work.
4. Return to **Batch overviews** and choose **Continue remaining** after an interruption, or **Retry failed overviews** after resolving the reported problem. Completed results are kept.
5. Open **View details** for a saved row, check its source label and compare important claims with the original. A finished abstract overview is not evidence of full-text reading.

Keep the Library open while the batch advances. Closing its view pauses further scheduling; completed work remains available when you return. If an item lacks usable evidence, add the abstract or a readable PDF before retrying. A changed source can require a fresh overview.

![Completed batch overviews and an abstract-based study overview](/img/open-science/v120/batch-overviews.webp)

## Import from Zotero {/* #zotero-import */}

Use **Zotero 10 or later** on the same computer as the Open-Science service. In Zotero, open **Settings → Advanced** and enable **Allow other applications on this computer to communicate with Zotero**. Keep Zotero open. A Zotero account or cloud API key is not required for this local import; a Zotero window on a different browser device is not the source.

### Preview and choose records {/* #zotero-preview */}

1. Open **Library → All references → Add → Import from Zotero**.
2. Choose **All references** or a collection. Selecting a parent collection includes its descendants. Use **Search collections** to narrow the list.
3. Leave **Copy local PDF attachments** selected to copy files already available on this computer. Open the PDFs in Zotero first if they are stored only in the cloud. Clear the option for a metadata-only import.
4. Select **Preview Zotero library**. Review titles, authors, dates and identifiers. **New reference** and **Reuse existing** identify the proposed handling; expand **Needs review** or **Identifier conflict** rows before selecting them.
5. For a matched record, use **When identifiers match** to choose whether to reuse it, fill empty fields or keep a separate reference. Reusing retains existing metadata. Do not merge different papers just because one field matches.
6. Check the selected count and choose **Import N references**. For large libraries, use collections to keep each import within 1,000 references. An empty selected collection can be imported with **Import collections**.

<p className="example-label"><strong>Worked example</strong> Import two PRISMA records and their local PDFs</p>

The preview below contains one new record and one existing record requiring a metadata comparison. Both were selected after reviewing the match; the existing record was reused.

![Zotero preview with two selected PRISMA references and local PDF attachments](/img/open-science/v106/zotero-preview.webp)

### Check the imported library {/* #zotero-result */}

Wait for **Import complete**, inspect the reference, PDF and collection counts, then select **Done**. Open the imported collection and its attachments. Compare each PDF's title, DOI and publication with the record: import copies Zotero's file association, so a different publication version or an incorrectly associated PDF still needs your review.

![Zotero import complete with two references, two PDFs and one collection](/img/open-science/v106/zotero-complete.webp)

Metadata, tags, collection nesting and source links are carried over. Zotero notes and annotations are not imported, and later edits do not synchronize back to Zotero. To bring over later additions, preview another import and review the existing-reference matches.

If a PDF cannot be copied, the saved references remain. Restore the missing file in Zotero and use **Retry PDFs**. If Zotero changes after the preview, refresh the preview before importing. A connection error calls for checking Zotero's version, running state and local communication setting; repeated imports will not fix that connection.

## Review Inbox evidence

<p className="example-label"><strong>Worked example</strong> Review three PRISMA candidates</p>

Open the candidate title or **View details**. Inspect its provider, source link and DOI/other identifiers, then compare year, author order and publication with the publisher. **Accept** promotes it into the Library; **Dismiss** removes it from the review queue. Check the row selection before batch actions.

![Three genuine PRISMA candidates awaiting review](/img/open-science/prisma-walkthrough/04-inbox-three-papers.webp)

In this example, the three candidates were accepted individually, and Inbox became clear. A provider match is a starting record, not complete bibliographic validation. The 2020 statement's publication year is **2021**. The two 2009 papers have distinct DOIs and author lists.

## Inspect and correct metadata

From v0.33.3, Crossref metadata completion also imports an abstract when the source supplies one. Inspect **Abstract** against the original record after completion. This does not generate a missing abstract or retrieve full text.

Open a reference, then **More actions → Edit metadata**. Review the current values before using **Complete metadata**, which performs a lookup rather than a purely local edit.

If saving is rejected because the identifiers conflict, reopen the current reference and compare its DOI, PMID, arXiv ID and other identifiers with the original publication. Do not combine identifiers from different works or remove an identifier merely to force a save. Correct the intended record, save again and reopen it to confirm the change. If another client edited it while you were working, compare against the latest saved state before retrying.

![Saved organization-author field reopened](/img/open-science/v0.27.0/04-organization-author.webp)

| Field/control | Input and effect |
| --- | --- |
| Reference type | Select the bibliographic kind: article, review, preprint, book, dataset and other supported kinds |
| Title | Required; preserve the published title |
| Year / Publication | Publication year and journal/container; a year embedded in the title may differ |
| Advanced settings | Volume, Issue, Pages, Publisher, Place and Edition |
| Add creator / Remove creator | Add or remove a creator row in the draft |
| Creator role | Choose Author, Editor or Translator to match the source |
| Name type → Person | Enter Given name and Family name |
| Name type → Organization | Enter the complete organization name; do not split it into invented person names |
| Add identifier | Type and value: DOI, PMID, PMCID, ARXIV, ISBN, ISSN or OTHER |
| Preferred for DOI / ISSN, etc. | Choose the preferred identifier within that type; the choice is not one global flag across all types |
| Remove identifier | Remove the draft identifier row |
| URL / Abstract | Source address and bibliographic summary |
| Save | Persist valid edits |
| Cancel / Close | Discard the draft |

<p className="example-label"><strong>Worked example</strong> Preserve The PRISMA Group as an organization author</p>

To add **The PRISMA Group**, select **Add creator → Creator role: Author → Name type: Organization**, enter the full name and **Save**. Reopen the record and check that the organization follows its four personal authors. Compare the generated citation with the [publisher's author list](https://journals.plos.org/plosmedicine/article?id=10.1371/journal.pmed.1000097).

![APA reference preserves the organization author](/img/open-science/v0.27.0/05-organization-citation.webp)

v0.30.2 corrects PubMed author-name parsing, including surnames, initials and suffixes. When importing or completing metadata, inspect the creator fields and generated citation against the linked source. Do not assume that installing the update rewrites metadata already stored in your Library.

## Smart collections {/* #smart-collections */}

Turn **Smart collection** on in **New collection** to screen Library records against explicit rules. Select **Scope** (all references, a project or a collection), add required **Inclusion criteria** and optional **Exclusion criteria**, then choose the evidence and update options. Unlike an ordinary collection description, smart-collection descriptions provide context for model evaluation.

Configure **Settings → Model → Classification models → Smart collections** first; this feature has no default model. **Included**, **Needs review**, **Excluded** and **Not evaluated** distinguish matched, uncertain, rejected and unevaluated records. Open **Evaluation details** and review the actual source before choosing **Include** or **Exclude**. Manual decisions survive updates until you restore the model decision.

**Trial run (up to 20 references)** saves results. **Live rule preview** evaluates a draft without saving them. **Update automatically** applies to new or changed records in the selected scope; it is opt-in and can incur classification costs. It does not discover new papers outside the Library. Follow [the illustrated screening workflow](../workflows/screen-literature.md) from search to reviewed export.

During a run, open **Screening process** to inspect progress and use **Pause / Resume analysis** to pause or continue. Changes to rules, papers or saved progress can make a previous run non-resumable. **Back to results** returns to the decision list. **Project** and **Collection** scope markers distinguish source types and link to the source; they are not multi-user sharing permissions.

### End a screening run you no longer need {/* #abandon-screening */}

When **Abandon run** is offered beside a paused or interrupted evaluation, select it and read the confirmation. Confirming keeps completed results but prevents that run from resuming; it does not delete papers or empty the collection. Use **Pause / Resume analysis** when you only need a temporary break.

If automatic updates remain enabled, later new or changed records can still trigger a new evaluation. Abandoning one run does not turn off **Update automatically**. See [Auto mode](approval-modes.md#library-auto) for routine Library approval behavior.

## Organize the accepted records

Create an ordinary collection with **New collection** and **Smart collection** off, fill **Name** and optional **Description**, then **Create collection**. The description is organizational text, not Agent Context. Cancel/Close discards the draft. Select records in All references and use **Add to collection** or **Add to project**. Selection clears after the operation; reselect if adding another destination.

In a detail view, project and collection checkboxes show the links. **Manage Tags** adds organizational tags. The table's one-to-five-star rating is your annotation, not an automatic evidence-quality score. **Clear selection** leaves the records unchanged.

| Table control | Scope |
| --- | --- |
| Search references | Bibliographic fields including title, creators, publication, identifiers, abstract and notes |
| Sort references | Choose the displayed order |
| Filters | Narrow by the available type, year, tag and full-text conditions |
| Customize | Choose/reorder displayed columns |
| References per page | 25, 50 or 100 rows |
| Row checkbox / Select all | Set the targets for the available bulk actions |
| Export | Export selected bibliographic records; it does not automatically package all PDFs |

The total library count is independent of the current search/filter result. Read the displayed view and selection counts before a batch action; a smaller filtered result does not mean records were removed.

Clear search and filters before concluding a record has disappeared. Project/collection links do not create independent metadata versions for each destination.

## Add and read full text

**Find full-text PDF** checks applicable public providers: Europe PMC/PMC, OpenAlex, Unpaywall and arXiv. Available identifiers and configured contact/credentials determine applicability. Inspect the source, version label and URL before **Add attachment**. If a publisher rejects a download, Open-Science can try official open-access mirrors for the same paper. Check the version of the PDF you receive.

<p className="example-label"><strong>Worked example</strong> Attach the publisher PDF to the PRISMA 2020 record</p>

If **Add attachment** fails after a source is found, download the publicly available PDF from the publisher and use **Add PDF** on the same record. Open the attached PDF and compare its title and DOI with the publisher record. In this example, **Preview prisma-2020-statement.pdf** shows the matching PRISMA 2020 paper: **806.1 KB and 15 pages**.

![Successfully attached publisher PDF](/img/open-science/prisma-walkthrough/10-publisher-pdf-preview.webp)

A source result is not a saved attachment. An attached PDF is not proof of agent reading. **Read with agent** supplies context for a subsequent request. A Composer `@` reference can select an exact record, a project Library or a Collection: a collection grants retrieval scope, not automatic inclusion of every paper's full text. PDF reading controls are in [Previews](previews.md).

If no public copy is found, retain the checked metadata and use a legitimately available local PDF when appropriate. Background lookup/download tasks can expose pause-after-current, resume, review and cancel controls; cancellation does not imply that completed earlier items are undone.

<ToolOperationGroup>
<summary>Retrieve full text in batches and resume later</summary>

### Retrieve full text in batches and resume later

1. Select the intended records in the Library and open the selection's **More actions → Find full-text PDF**.
2. After searching starts, choose **Pause** when needed. The current item finishes before the task pauses.
3. Check **Checked** and **Pending**, then select **Continue search**. After closing the panel, return to the same task through **Background tasks → Open**.
4. Review each candidate source and warning before selecting items and clicking **Add selected**.
5. Downloading also supports pause and **Continue download**. Inspect the final **Added / Failed / Skipped** states and reopen any successfully added attachment.
6. To discard an unwanted review-ready task, use **Remove task** in **Background tasks**. After removal, confirm that the task is gone and that its references and attachments still open. Removing the task does not delete them.

![Search paused after the current item, retaining the pending records](/img/open-science/priority-completion/14-literature-batch-paused.webp)

A paused search retains its checked and pending records. After continuing or reopening the task, inspect the final counts and each item’s outcome. Candidate discovery and successful PDF attachment are separate results.

![Reopening the completed five-record search from background tasks](/img/open-science/priority-completion/15-literature-batch-resumed.webp)


</ToolOperationGroup>

<ToolOperationGroup>
<summary>A source exists but the PDF cannot be added</summary>

### A source exists but the PDF cannot be added

For **PDF could not be added**, check source sign-in requirements, link validity, the displayed size limit and the current proxy/DNS configuration. Avoid creating duplicate references as a retry mechanism.

If a full-text download reports an address-validation error, follow [full-text proxy troubleshooting](troubleshooting.md#full-text-proxy). Configured proxies using Fake-IP DNS are supported from v1.0.7; do not disable address checks. If you already have an authorized copy, use **Add files**, then verify the title, DOI and page count.


</ToolOperationGroup>

## Format and copy citations

Open **More actions → Citation**. Select **Citation style**, inspect the reference and in-text form, then choose **Copy reference**, **Copy in-text citation**, **Copy BibTeX** or **Copy RIS** as needed. Check names, year, punctuation and DOI against the source before reuse. The corresponding representation does not repair an incomplete record.

**Manage citation styles…** opens style management. The bundled set includes APA, MLA, Chicago author-date, Vancouver, IEEE, Nature, AMA and Harvard. **Preview** shows a style sample, **Browse styles** opens the external style catalog, and **Import CSL** imports a local style file. The PLOS CSL import and its application are verified below. Copy and export are separate operations; check both when moving a bibliography.

<ToolOperationGroup>
<summary>Check a real citation after importing a journal style</summary>

### Check a real citation after importing a journal style

<p className="example-label"><strong>Worked example</strong> Apply the PLOS citation style to a PRISMA record</p>

In **Library → Settings → Import CSL**, choose the independent `plos.csl` file from the [CSL styles repository](https://github.com/citation-style-language/styles/blob/master/plos.csl). In this example, **Imported styles** increased from zero to one and showed **Public Library of Science**. Return to the real PRISMA record's **Citation** panel and select that style under **Citation style**. Check the numbered reference and `[1]` in-text citation. The style-management preview uses a sample article; inspect your actual record before copying a citation.

![Imported PLOS style applied to the real PRISMA record](/img/open-science/v0.27.0/06-imported-csl-citation.webp)


</ToolOperationGroup>

<ToolOperationGroup>
<summary>Copy a citation or export reusable records</summary>

### Copy a citation or export reusable records

<p className="example-label"><strong>Worked example</strong> Copy and round-trip PRISMA citation records</p>

The four Citation copy buttons write different representations to the clipboard. Paste into your intended editor and inspect the result before leaving the panel.

| Button | Result checked for PRISMA 2009 |
| --- | --- |
| Copy reference | APA reference retained the four personal authors, The PRISMA Group, year and DOI |
| Copy in-text citation | `(Moher et al., 2009)` |
| Copy BibTeX | An `@article` entry with the organization author enclosed in braces |
| Copy RIS | A `TY  - JOUR` record with author, title, year and DOI fields |

![Citation copy controls for the real PRISMA record](/img/open-science/local-todo-batch/01-citation-copy.webp)

For a file, close Citation, select the required table rows and choose **Export → BibTeX** or **RIS**. Choose the location in the system save dialog and wait for **Saved**. These files contain bibliographic records, not a PDF attachment bundle. Reimport the saved file into a test collection with **Reuse existing reference** and check its match count. Both exported PRISMA files were reimported and reused the existing DOI without creating another record.

BibTeX stores year and month here, so its round trip returned `2009-7`; RIS retained `2009-07-21`. Check date precision when merging. Plain RIS author fields may not preserve a separate organization-name type in another manager; inspect the imported creator editor when that distinction matters.


</ToolOperationGroup>

## Export bibliographic metadata to CSV {/* #bibliography-csv */}

Use CSV to review or share a reference list in a spreadsheet. It exports bibliographic fields only: attachments, screening decisions and personal notes are excluded. Use BibTeX or RIS when you need a citation-manager interchange file.

1. Open **Library**, then the intended project or collection. Select the required references. Cross-page selection can include more than the visible page; check the selected count and exclude unwanted records.
2. Select **More actions → Export → CSV**. For a whole project or collection, use its export action and choose **CSV**.
3. Save the file through the desktop save dialog or the browser's download flow. Wait for export to finish; a cancelled save does not produce a file.
4. Open the CSV as UTF-8 in a spreadsheet. Compare the row count with the selection and spot-check titles, authors and identifiers against Library. An empty field means missing metadata, not a verified absence.

The 16 column names stay in English across interface languages:

```text
item_id, title, authors, year, item_type, publication, volume, issue,
pages, doi, pmid, pmcid, arxiv_id, url, abstract, language
```

![CSV export offered alongside BibTeX and RIS in Library](/img/open-science/v121/library-csv.webp)

## Resolve duplicates and recover references

<p className="example-label"><strong>Worked example</strong> Merge and restore a PRISMA record with its attachments</p>

<ToolOperationGroup>
<summary>Keep one record and its attachments</summary>

### Keep one record and its attachments

1. Open **Duplicates → Review duplicates**. The view scans active Library records, not just the current collection.
2. Under **Keep reference**, choose the record with the verified identity. Compare DOI, creators, attachment counts and date added. **Show all fields** reveals fields hidden by the conflict-focused view.
3. For each conflicting field, select its source. In the PRISMA BibTeX comparison, choose the full `2009-07-21` publication date over `2009-7`. Empty fields can be filled from the other record.
4. Read **After merging** and its attachment, collection and project counts. Only then select **Merge references**; **Cancel** leaves the records separate.
5. Reopen the survivor and verify metadata, links and PDF contents. The merged-away record appears in Trash as **Merged duplicate**.

![Compare the survivor and conflicting publication dates](/img/open-science/local-todo-batch/03-merge-bibtex.webp)

A PDF with an extracted filename in place of its title may not enter a duplicate group. Correct its title and DOI using the publisher record, then review the matching group. After merging, confirm the retained PDF opens and collection/project associations are still present.

![The merged record retains its PDF and organizational links](/img/open-science/local-todo-batch/06-merged-attachment-links.webp)


</ToolOperationGroup>

<ToolOperationGroup>
<summary>Restore an accidentally removed reference</summary>

### Restore an accidentally removed reference

Use the row's **More actions → Move to Trash**. It disappears from active Library, project and collection views. In **Trash**, search by title or identifier, open its row menu and choose **Restore**. Restore before editing, previewing or exporting: these controls are disabled in Trash. Reopen the original project and collections to verify the restored links. In this example, restoring the PRISMA record retained its PDF and all three links.

![Restore a reference from its Trash row menu](/img/open-science/local-todo-batch/07-trash-restore.webp)


</ToolOperationGroup>

<ToolOperationGroup>
<summary>Permanently remove an unwanted duplicate</summary>

### Permanently remove an unwanted duplicate

In Trash, choose **More actions → Delete permanently** and read the confirmation. **Cancel** preserves the row. Confirmation removes the selected references and metadata; unshared attached files are cleaned up afterward. Historical outputs are retained and search indexes expire separately, so this is not secure erasure. Export anything required before deleting.

After deletion, check that the selected record has left Trash and that the retained reference still opens with its attachments. Removing a collection link, moving a record to Trash and permanently deleting it have different scopes.

![Read the precise permanent-deletion scope](/img/open-science/local-todo-batch/08-reference-delete-scope.webp)


</ToolOperationGroup>

## Attachment changes and concurrent edits

Before removing an attachment, read its deletion confirmation and verify the file/version being targeted. Use the available version history to inspect earlier attachment versions. Removing a PDF, moving its reference to Trash and permanently deleting a reference have different scopes; retained conversation evidence can restrict cleanup.

If another client changes a collection while your editor is open, a stale save can be rejected. Reopen the latest collection, compare its saved values with your intended change and retry against that state. A refresh or cleanup error after saving does not automatically mean the save failed: inspect the current record before repeating the action.


Sources: [batch import](https://github.com/aipoch/open-science/blob/v0.27.0/src/renderer/src/pages/literature/LiteraturePdfBatchImportDialog.tsx), [metadata editor](https://github.com/aipoch/open-science/blob/v0.27.0/src/renderer/src/pages/literature/LiteratureMetadataEditor.tsx), [attachment history/deletion](https://github.com/aipoch/open-science/commit/f4a82d4a), [concurrent edits](https://github.com/aipoch/open-science/commit/dbb9560a).

## Keep PDF reading notes

Open a reference's PDF attachment and use **Notes & Annotations** for annotations, page questions and document notes. The same library file version shares these notes across projects and sessions. Find a note under **Library** in global search, then choose **Show annotation source** to return to the PDF. See [PDF annotations and document notes](pdf-notes.md) for steps and exports.

## Select a loaded page for a batch action {/* #loaded-page-selection */}

Use the select-all checkbox in Library or Inbox to select the records already loaded in that view. Check the selected count and visible rows before choosing a batch action. Selecting this checkbox replaces the selection with the loaded rows; clearing it clears the selection.

When additional matching Library records exist, a separate **Select all matching references** action can extend the selection beyond the loaded page. Inspect its total and active filters before using it. The page checkbox alone does not do this. Use **Clear selection** to start again. Selecting records does not accept Inbox candidates or export files until you choose that action.

<p className="example-label"><strong>Worked example</strong> Review three PRISMA records</p>

1. In **All references**, use **Add → Import references** to open <ExampleDownload path="/examples/prisma/reading.ris">reading.ris</ExampleDownload>. Check the three records and identifier matches, then choose **Import selected**. Skip the import if you already have these papers.
2. Click the first row and Shift-click the last row or checkbox. Ctrl-click or ⌘-click toggles a row. Right-click inside the selection, check the count, then use **Copy** for titles, DOIs or formatted references, or choose **Export**. Press Esc to close the menu and again to clear the selection.

   <Screenshot src="/img/open-science/v145/select.webp" alt="Context menu with three references selected" width={1440} height={1000} windowBounds={[254, 8, 1172, 581]} href="/docs/img/open-science/v145/select.webp" linkLabel="Context menu with three references selected" />

3. Right-click the three selected papers and choose **Find full-text PDF**. Compare the total with the counts for review, completion, skipped, pending and failed items. Here all three papers have candidates awaiting review. An unavailable source does not rule out the others. Check the PDFs after adding them. **Retry** repeats only eligible failures. Use **Search again** for a new search.

   <Screenshot src="/img/open-science/v145/batch.webp" alt="Three PDF candidates awaiting review" width={1440} height={1000} windowBounds={[303, 168, 834, 664]} href="/docs/img/open-science/v145/batch.webp" linkLabel="Three PDF candidates awaiting review" />

## Resume a failed smart-collection batch {/* #smart-collection-retry */}

When a smart-collection evaluation stops on a failed batch, inspect its error and the remaining progress before using the offered retry. From v0.37.0, retry resumes the failed batch while preserving completed evaluation work. Keep the scope and criteria unchanged for that retry, then review Included, Needs review and Excluded results. Do not create a duplicate collection to recover an interrupted evaluation.

## Explore the citation graph {/* #citation-discovery */}

1. Open a paper in **Library**. Under **Citation discovery**, choose **References** or **Cited by**, then switch from **List** to **Citation graph**. Check the original paper's title and identifiers.
2. Choose the source: **Europe PMC**, **OpenCitations · Index v2** or **OpenCitations · SKG-IF**. The default is Europe PMC; coverage and available relationships differ between sources.
3. Use **All**, **References** or **Cited by** to filter the graph. Arrows point from the citing paper to the paper it cites. Select a node or a row in **Paper list** to inspect its details.
4. Choose **Set as center** to explore a related paper. **Back** retraces your exploration; **Original paper** returns to the starting record. Changing the graph center does not replace the Library record.
5. Use **Add to Inbox** for a candidate you want to keep, then review it in Inbox before accepting it. This saves a candidate record, not its full text.

The graph represents loaded results, not a complete citation census. Use the displayed source and coverage notices when interpreting an empty or partial graph. If a lookup is unavailable, retry later or select another appropriate source. A citation link does not establish that one paper supports the other's claim.

![Explore the citation graph](/img/open-science/v1.3.1/citation-graph.webp)

## Import files and supplementary materials {/* #supplementary-materials */}

Drop PDFs or supported bibliography files into the Library and review the import results. For a paper's supporting files, open its details and choose **Find supplementary materials**. Check the source, relation to the paper, filename and license before downloading. Discovery searches Figshare, DataCite and Europe PMC; a source link or an empty search is not proof that every supplement has been found.

Follow each attachment's download progress. For an archive, select the files to extract. Open the resulting attachment using its file-type preview; Word files can be previewed too. Keep the main article and supplementary attachments distinct, and retry only failed downloads after checking what is already present.

## Check retractions and corrections {/* #publication-checks */}

1. Open a reference with one valid DOI. Choose **More actions → Retractions and corrections**, then **Check now**. Use **Check again** to refresh a saved result, or **Retry** after an error.
2. The check sends that DOI to Crossref. Read each notice's type, source, date and DOI link; open the notice before changing how you use the paper.
3. Read **Last checked** beside the saved result. Reopening the panel shows the earlier observation, not a new query.

**No related notices found** means the query returned no notices, not that the paper is unaffected. Crossref coverage is incomplete. Checks do not rewrite bibliographic metadata or screening decisions. If refreshing fails, inspect the date of the previous successful result and retry later.

![A saved Crossref check and its Last checked time](/img/open-science/v105/publication-check.webp)

## Track your reading progress {/* #reading-status */}

Reading status is your own annotation. Opening a PDF, attaching it or asking the Agent to read it does not mark the paper as read.

1. In the Library, use **Customize** to show the **Status** column if it is hidden. Select a row's status, or open the reference's details and its **Reading status** control.
2. Choose **Unread**, **Reading** or **Read**. Records without a saved status start as **Unread**.
3. For several papers, select the intended rows and choose **Set reading status** in the bulk actions. Check the selected count; use [all-matching selection](#loaded-page-selection) only when you intend to include records beyond the loaded page.
4. Use **Filters → Reading status** to find papers at the same stage. If a changed record leaves the current filtered view, clear the filter to find it again.

The status applies to the reference, including its project and collection views. It is separate from smart-collection screening decisions and evidence quality. If saving fails, keep the existing status and retry after checking the current record.

![Filtering the Library by Reading status](/img/open-science/v105/reading-filter.webp)

## Find a paper by your own note {/* #personal-note-search */}

1. In the full Library table, open **Customize** and show **Notes**.
2. Enter a short reminder in the paper's **Notes** cell, then press **Enter** or leave the field to save it.
3. Type a distinctive phrase from that note into **Search references**. Use **All references** to search beyond the current collection, and clear other filters if needed.

<p className="example-label"><strong>Worked example</strong> Find a paper saved for the next lab meeting</p>

The note **Discuss at next lab meeting.** makes the PRISMA 2020 record appear for **lab meeting**, although those words are absent from its title. Clear the search to return to the full list.

![Library search finds the PRISMA record through its saved personal note](/img/open-science/v106/personal-note-search.webp)

This searches saved Library notes. It does not search the web, import Zotero notes or replace [PDF annotation search](pdf-notes.md).
