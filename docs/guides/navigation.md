---
title: "Navigation and search"
last_update:
  date: '2026-12-17'
---

import Screenshot from '@site/src/components/Screenshot';

# Navigation and search

Use Home to choose the investigation, the session list to choose its conversation, and previews to inspect its sources and results. This chapter follows the real **GSE60450 - RNA-seq count quality** project.

## Start from Home

Use **Settings → Appearance** to change the app language or theme. The [settings center](../settings/overview.md) groups panels by purpose and provides its own search.

![Home with the gene-expression and literature projects](/img/open-science/v0.27.0/01-home.webp)

| Entry | Action | Check after opening |
| --- | --- | --- |
| Project card | Open that project's workspace | Project name above the session list |
| Recent session | Resume that conversation directly | Session title and owning project; similar titles can belong to different projects |
| New project | Enter Name, Description and Agent Context | See [Projects](projects.md) for field scope and folder access |
| Search | Open global search | Find projects, messages, files and literature; Wiki search is separate |
| Library | Open shared references | Project and collection views are links into the same library |
| Model settings | Configure model access | A connected account and a successful research run are separate states |
| Settings → Appearance | Change Language / Theme | interface language does not translate task content |
| Messages | Inspect application messages | Read the actual event; an unread counter is not a task-failure count |

In a workspace, **All projects** returns to Home. The project-name menu contains project actions; the menu beside a session affects that session. **New** under Sessions starts another conversation in the current project. It does not create another project or copy its source folders.

## Keep the conversation and evidence visible

The workspace has a session sidebar, a conversation and an optional preview area. **Files** opens the file library; **Library** opens references; **Open notebook** opens recorded execution. Select a preview tab to change the visible file. Opening another result can add a tab while previously opened tabs remain available.

Drag the **Resize left panel** or **Resize right panel** divider to allocate space. Collapse the sidebar or preview panel when reading wide content; reopen it using the corresponding edge control. These are layout changes. They do not cancel a running task, delete a file or remove its version history. Full-screen file browsing and full-screen previews are separate controls; close the correct surface to return to the prior layout.

### Arrange conversations and previews in tabs {/* #workspace-tabs */}

<p className="example-label"><strong>Worked example</strong> Compare two questions for a group meeting</p>

1. In one project, ask about study design. Choose **New** and ask how to interpret a result. Leave a follow-up question in the second draft. If only one pane is visible, click **Files** to open the right pane.

   <Screenshot src="/img/open-science/v144/opened.webp" alt="Two conversation tabs on the left and Files on the right" width={1440} height={1000} windowBounds={[12, 8, 1416, 346]} href="/docs/img/open-science/v144/opened.webp" linkLabel="Two conversation tabs on the left and Files on the right" />

2. Drag the second tab onto the tab strip beside **Files**. Check that the draft is on the right before sending. You can also move a preview. Save any edits when prompted. Preview actions still belong to the original conversation.

   <Screenshot src="/img/open-science/v144/compare.webp" alt="Study design on the left, results and an unsent draft on the right" width={1440} height={1000} windowBounds={[249, 8, 1182, 981]} href="/docs/img/open-science/v144/compare.webp" linkLabel="Study design on the left, results and an unsent draft on the right" />

The layout is saved per project. Keep one pane open. With focus on a tab, use **← / →** to switch, **Home / End** to jump to either end and **Delete** to close the tab.

Reopening the project restores saved preview tabs. **⌘W / Ctrl+W** — On desktop, closes the focused conversation tab. A browser may handle this shortcut itself.

## Choose the right search scope

| Search surface | Searches | Useful example |
| --- | --- | --- |
| App global search | Projects, sessions, message text, uploaded/generated file names and Library records/collections; indexed contents of supported uploads | A phrase from a reply, a filename or a paper title |
| Files → Search project files | Names within the chosen project/file-source filter | `rnaseq` after selecting All artifacts |
| Library → Search references | Bibliographic fields, including title, creators and identifiers | A PRISMA DOI |
| PDF document search | Searchable text in the open PDF | A phrase on a paper’s pages |
| This documentation’s Search | Wiki titles, headings and body text | `Inbox`, `SHA-256` or `remote access` |

Global search finds message text, uploaded-file names and indexed upload contents. Generated files are searched by name; unindexed content is not searched. It does not imply full-text indexing of every PDF, image or other binary format. Use the document’s own search when looking inside a PDF.

## Find a message, file or paper {/* #find-a-result-by-name */}

1. Press **⌘K** on macOS or **Ctrl+K** on Windows/Linux, or select **Search**.
2. Enter a recognizable phrase, title or filename. **All** groups results by category; choose a category to narrow the list.
3. Open **Advanced filters** beside the categories. Use **Search scope**, **Result order**, **Time range** and the result-specific sender, file-format or Library-kind filter. A filter only applies to the relevant result type.
4. Select a result to open its detail pane. Check the owning project/session, matching text or file version before navigating.
5. Open the matching message or file from the detail pane. For a file, use its source-message action when you need the conversation that produced or attached it. Library results open the corresponding reference or collection.
6. Load more within a result category when needed. Close the detail pane to continue searching, or press **Esc** to leave search.

The detail pane updates when you select another result. A short initial list is not the complete match count; use the group’s load-more control or continue scrolling within a selected category. With no query, recent sessions, files and literature help you return to recent work.

The number beside **Advanced filters** shows active conditions. Collapsing the filter column keeps those conditions applied while you inspect results. Reopening search returns the category to **All** and collapses the column; check the filter count and controls before assuming you are searching everything.

## When a result seems missing

Clear category and other filters, check the owning project and search a distinctive phrase or the saved filename. Use Archived when looking for archived work. A path printed in a failed tool response is not a saved artifact. Newly changed or reordered content may require refreshing the search. If a file opens but cannot be previewed, follow [Files](files.md) and [Troubleshooting](troubleshooting.md).

## Switch sessions from the tray {/* #tray-navigation */}

Open the **Open-Science** icon's menu in the macOS menu bar, Windows tray or a Linux desktop with tray support. Use **Running sessions** to find active work, **Pinned sessions** for pinned conversations, or **Recent items** for recent content. Longer lists continue under **More items**. After choosing an entry, check the project and conversation title that opens.

Use **Pin** beside a conversation title to keep it handy. **Show / Hide** changes window visibility; **Quit** exits the app. Switching conversations does not stop a task. Linux icon availability depends on the desktop's tray support. See [appearance and notifications](appearance.md) for window-close behavior and alerts.

## Open the Resource center {/* #resource-center */}

Use **Resource center** on Home or in the project sidebar. Choose **Skills**, **Connectors**, **Specialists** or **Use Cases**. These resources now have their own workspace rather than panels inside Settings; older screenshots can show the previous Settings entry.

1. Choose a resource type. Use **Installed** for local resources and **Marketplace** for published packages where offered.
2. Search by name and open **Filters** to narrow the list. Clear the search or reset filters if an expected item disappears.
3. Open **View details** to inspect the resource. Check its source, version, requirements and availability before installing or enabling it.
4. Use **Manage access** or the resource's availability controls to check which agents can use it. Installation, agent access and approval for a particular operation are separate decisions.
5. Return to the project with its conversation intact. Opening a Skill reference in the Composer or a sent message opens the resource detail in the project pane.

![Skills, Connectors, Specialists and Use Cases in the Resource center](/img/open-science/v121/resource-center.webp)

See [Skill installation](../skills/marketplace.md), [Connector setup](connectors.md) and [Specialist roles](../specialists/overview.md).
