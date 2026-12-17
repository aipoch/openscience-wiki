---
title: "Literaturbibliothek und Zitate"
last_update:
  date: '2026-12-17'
---

import Screenshot from '@site/src/components/Screenshot';
import ExampleDownload from '@site/src/components/ExampleDownload';

import ToolOperationGroup from '@site/src/components/ToolOperationGroup';

# Literaturbibliothek und Zitate {/* #literature-library-and-citations */}

Öffnen Sie für die direkte Suche in der vollständigen Bibliothek **Add → Search databases and import** und folgen Sie dem [PubMed-Beispiel](#pubmed-search). Für Vorschläge des Agenten nennen Sie Thema und Kriterien im Gespräch und prüfen **Library → Inbox** wie im [Journal Club](../workflows/journal-club.md). **Search references** filtert vorhandene Einträge.

Die Bibliothek ist eine gemeinsame lokale Bibliographie. Projekte und Sammlungen verlinken auf ihre Aufzeichnungen; Das Hinzufügen des gleichen Papiers zu einer anderen Sammlung erfordert keine weitere Kopie. Dieses Handbuch verwendet die drei echten PRISMA Papiere aus dem [Core-Lese-Workflow](../workflows/core-reading-list.md). Dieser Workflow besitzt das Forschungsziel und die Akzeptanz-Checkliste; Auf dieser Seite werden die Kontrollen der Bibliothek und der Lebenszyklus der Aufzeichnung erläutert.

Um eine Abbildung oder Tabelle aus einem angehängten PDF wiederzuverwenden, folgen Sie [PDF-Extraktion](previews.md#pdf-extraction). Metadatenimport und automatischer Volltextabruf extrahieren selbst keine Zahlen oder Tabellen.

## Wählen Sie die richtige Ansicht {/* #choose-the-correct-view */}

Das Öffnen von **Library** von Home geht in die vollständige Bibliographie ein. In einem Projektarbeitsbereich öffnet der **Library** der Seitenleiste rechts eine kompakte Vorschau.

1. Wählen Sie **Posteingang**, **Aktuelles Projekt**, **All references** oder ein geöffnetes **Sammlung** und verwenden Sie dann **Search references**, um vorhandene Datensätze zu finden.
2. Wählen Sie **Zusammenfassung**, um eine Zusammenfassung zu lesen, und **Show more**, um sie zu erweitern. **Nr. PDF beigefügt** bedeutet, dass der Datensatz kein PDF hat; Ein Abstract ist kein Volltext.
3. Für intelligente Sammlungen, Importe und Datensatzverwaltung wählen Sie **In Literatur öffnen** oder **In Literatur anzeigen** auf einem Datensatz.

![Lesen eines aktuellen Projekt-Abstracts neben dem Literatur-Suchgespräch](/img/open-science/v0333/library-preview.webp)

In der vollständigen Bibliothek kehrt **Zurück zum Projekt / Zurück zu Hause** zum vorherigen Kontext zurück. Sein **Settings** öffnet Zitierstile.

| Anzeigen | Enthält | Verwenden Sie es für |
| --- | --- | --- |
| Posteingang | Von Agenten entdeckte Kandidaten, die auf Ihre Überprüfung warten | Identitäten und Quellen vor der Annahme prüfen |
| Alle Literaturangaben | Akzeptierte aktive Aufzeichnungen | Suchen, bearbeiten und organisieren Sie Ihre Bibliographie |
| Duplikate | Verdächtige Kennung/Metadatenübereinstimmungsgruppen | Vergleichen vor dem Merging |
| Papierkorb | Entfernte Referenzdatensätze | Wiederherstellen oder absichtlich dauerhaft löschen |
| Projekt | Referenzen im Zusammenhang mit diesem Projekt | Halten Sie die Bibliographie für eine Forschungsfrage relevant |
| Sammlung | Eine thematische Gruppe, einschließlich verschachtelter Sammlungen | Wiederverwenden eines Lesesatzes über Projekte hinweg |

![Drei akzeptierte Papiere in der echten PRISMA-Sammlung](/img/open-science/guides-walkthrough/51-library-collection.webp)

### Fügen Sie einen Verweis auf einen Konversationsentwurf hinzu {/* #add-reference-to-chat */}

Wählen Sie im Arbeitsbereich **Library**-Vorschau die **Add to chat** eines Datensatzes aus, um seine Referenz im aktuellen Composer zu platzieren. Verwenden Sie **Wählen Sie ein anderes Gespräch** daneben, um andere Gespräche nach Titel oder Nummer zu durchsuchen oder eine neue Konversation zu beginnen. Überprüfen Sie das Zielprojekt und die Konversation, fügen Sie Ihre Frage hinzu und senden Sie sie dann selbst. **Add to chat sendet keine nachricht automatisch.**

Aktivieren Sie für mehrere Papiere zuerst **Batch actions**, wählen Sie die Datensätze aus, überprüfen Sie die ausgewählte Anzahl und verwenden Sie die Batch-Aktion **Add to chat**. **Clear selection** löscht diese Auswahl; **Done** verlässt den Batch-Modus. Dieser Opt-in-Modus gehört zur Compact Workspace Preview; Die vollständige Bibliothek behält ihre eigenen Tabellenauswahlkontrollen bei.

![Eine vorhandene papierreferenz, die dem konversationsentwurf hinzugefügt wurde, bereit für eine frage und manuelles senden.](/img/open-science/v0340/library-add-to-draft.webp)

**Referenzangaben** öffnet Metadaten und Anhänge; **In Literatur anzeigen** öffnet den vollständigen Bibliotheks-Record. Das Hinzufügen einer Referenz lädt nicht den vollständigen Text herunter. Ein Datensatz, der mit **Nr. PDF beigefügt** gekennzeichnet ist, hat immer noch nur seine verfügbaren Metadaten, abstrakten und anderen vorhandenen Inhalte.

### Review-Kandidaten neben dem Gespräch {/* #workspace-inbox */}

1. Öffnen Sie den Arbeitsbereich **Library → Inbox** oder wählen Sie **Posteingang öffnen** auf der Speicherreferenzkarte des Agenten aus. Das Gespräch bleibt neben der Review-Warteschlange offen.
2. Überprüfen Sie **All projects** und **Ausstehende Überprüfung**: Diese Warteschlange enthält ausstehende Kandidaten für Projekte. Verwenden Sie **Search references**, um vorhandene Kandidaten einzugrenzen, und prüfen Sie jeden Titel, DOI, Quelle und vorgeschlagenes Ziel, bevor Sie ihn akzeptieren.
3. Wählen Sie **Accept** für einen geprüften Kandidaten oder **Dismiss**, um ihn aus der Warteschlange zu entfernen. **Undo** stellt einen entlassenen Kandidaten für eine ausstehende Überprüfung wieder her; Es wird keine Akzeptanz rückgängig gemacht.
4. Schalten Sie für mehrere Kandidaten **Batch actions** ein, wählen Sie explizit Zeilen auf der aktuellen Seite aus, überprüfen Sie **Ausgewählt** und wählen Sie dann **Accept**. Die Auswahl ist auf die aktuelle Seite beschränkt; Ändern der Abfrage oder der Seite löscht sie. Verwenden Sie **Clear selection** oder **Done**, bevor Sie einen anderen Satz auswählen.
5. Bestätigen Sie akzeptierte Datensätze in **Aktuelles Projekt** oder **All references**. Akzeptanz speichert bibliographische Aufzeichnungen; Sie ruft keine fehlenden PDFs ab. Wenn Sie die vollständige Verwaltungsansicht oder zuvor abgewiesene Datensätze benötigen, wählen Sie **In Literatur öffnen**.

<p className="example-label"><strong>Praxisbeispiel</strong> Zwei PRISMA Kandidaten</p>

Die folgende Konversation verwendet Codex, um die PRISMA-2020- und 2009-Anweisungen nachzuschlagen und ihre Metadaten im Posteingang zu speichern. Nachdem Sie ihre DOIs überprüft haben, entlassen Sie einen Kandidaten und verwenden Sie dann **Undo**, um ihn wiederherzustellen; Die Warteschlange geht von zwei Kandidaten zu einem und zurück zu zwei.

![Zwei ausstehende Kandidaten neben dem Gespräch mit Accept and Dismiss Aktionen](/img/open-science/v0341/inbox-review.webp)

Aktivieren Sie **Batch actions**, wählen Sie beide Datensätze aus, überprüfen Sie **Ausgewählt: 2** und wählen Sie dann **Accept**.

![Zwei explizit ausgewählte Kandidaten mit Selected: 2](/img/open-science/v0341/inbox-batch.webp)

Der Posteingang zeigt dann **Inbox is clear** an. Wechseln Sie zu **Aktuelles Projekt**, um **2 Referenzen** zu sehen, beide noch mit **Nr. PDF beigefügt** gekennzeichnet. Das tatsächliche Veröffentlichungsjahr der PRISMA 2020-Erklärung ist **2021**.

![Beide akzeptierten Datensätze im Projekt, ohne PDFs beigefügt](/img/open-science/v0341/inbox-accepted.webp)

### Anzeigejournaldaten {/* #journal-attributes */}

**Library → Journals** importiert Journaldatensätze mit einer Quelle und einem Jahr und zeigt übereinstimmende Attribute in Referenzdetails und Tabellen an. Folgen Sie [Journal-Datensätze und Referenzattribute](journal-datasets.md) für die vollständigen Schritte, Beispiel CSV und Screenshots.

## Literatur im Team teilen {/* #team-literature */}

1. [Melden Sie sich am Desktop bei Team an](providers.md#lab-account). Öffnen Sie **Team → All team literature** in der Bibliothek, um Einträge anzulegen, zu bearbeiten und in Untergruppen zu ordnen.
2. Wählen Sie persönliche Einträge und **Share to team library**. Bei gleichen Kennungen ergänzt **Fill missing fields** leere Felder. Für verschiedene Arbeiten wählen Sie **Keep separate**. Prüfen Sie Konflikte vor **Overwrite with my changes**.

Alle Mitglieder können die Inhalte herunterladen. Der Teamserver erhält Metadaten, bereinigte Links und ausgewählte PDFs, Anhänge und KI-Übersichten. Prüfen Sie eingebettete Notizen in den Originalen. Lesestatus, Bewertungen, private Notizen und Open-Science-Anmerkungen bleiben lokal.

Nutzen Sie **Save to personal library** oder **Link to project**. Übertragen Sie ergänzte Angaben mit **Sync local bibliographic details** in den passenden Eintrag. Stellen Sie Einträge aus **Team trash** wieder her. Endgültiges Löschen betrifft alle.

[Zeitschriftendaten und Zitierstile im Team](journal-datasets.md#team-styles)

## Hinzufügen oder Importieren eines Datensatzes {/* #add-or-import-a-record */}

Wählen Sie **Add** und wählen Sie die Quelle. Auswählen eines PDF öffnet seinen Metadateneditor; Auswählen mehrerer Öffnungen **Import PDFs**.

| Eingang | Eingabe | Prüfung vor dem Einsparen |
| --- | --- | --- |
| Referenz hinzufügen | Bibliographische Felder oder einen Bezeichner wie DOI oder PMID | In v1.2.0 kann ein Titel weggelassen werden, wenn ein Bezeichner angegeben wird; Überprüfen Sie den generierten Titel und füllen Sie die Metadaten aus, bevor Sie zitieren |
| PDF importieren | Eine oder mehrere lokale PDFs | Extrahierte Metadaten für jedes Papier; Multi-File-Auswahl verwendet den Batch-Flow unten |
| Literaturangaben importieren | BibTeX, RIS oder NBIB | Gültige/ungültige Einträge, Ziel- und Kennung Übereinstimmungen |
| Import from Zotero | Lokale Zotero-10+-Bibliothek oder Sammlung | Zuordnungen, Sammlungen und lokale PDFs prüfen; siehe [Zotero-Import](#zotero-import) |
| Search databases and import | Stichwörter oder PubMed-Abfrage | [PubMed-Suche](#pubmed-search) |

### PubMed durchsuchen und Literatur importieren {/* #pubmed-search */}

<p className="example-label"><strong>Praxisbeispiel</strong> Eine PRISMA-Leseliste erstellen</p>

1. Erstellen Sie unter **Library** mit **New collection** neben **Collections** die Sammlung **PRISMA reading list**. Öffnen Sie **All references → Add → Search databases and import**. Für den Einstieg genügen Stichwörter.

   <Screenshot src="/img/open-science/v143/menu.webp" alt="Datenbanksuche im Menü Add" width={1440} height={1000} windowBounds={[787, 46, 312, 360]} href="/docs/img/open-science/v143/menu.webp" linkLabel="Datenbanksuche im Menü Add" />

2. Wählen Sie **PubMed**, geben Sie die folgende Anfrage ein und klicken Sie auf **Search**. Vergleichen Sie unter **Abstract** die Erklärung von [Page et al. (2021)](https://pubmed.ncbi.nlm.nih.gov/33782057/) mit der Erweiterung für laufend aktualisierte Reviews von [Akl et al. (2024)](https://pubmed.ncbi.nlm.nih.gov/39562017/). Die Treffer ändern sich, prüfen Sie Zeitschrift und Jahr.

   `PRISMA 2020 statement[Title] AND BMJ[Journal]`

3. Wählen Sie beide Einträge aus. Die Auswahl bleibt beim Blättern erhalten. Wählen Sie unter **Import to** die Sammlung **PRISMA reading list** und klicken Sie auf **Import 2 references**. Wenn beide **Already in this collection** zeigen, schließen Sie den Dialog und öffnen die Sammlung.

<Screenshot src="/img/open-science/v143/abstract.webp" alt="Zwei BMJ-Artikel für die PRISMA-Sammlung ausgewählt" width={1440} height={1000} windowBounds={[350, 50, 740, 900]} href="/docs/img/open-science/v143/abstract.webp" linkLabel="Zwei BMJ-Artikel für die PRISMA-Sammlung ausgewählt" />

Hier ist **Attachment** bei beiden Einträgen leer. Suchen Sie den Volltext separat über **Find full-text PDF**. Nutzen Sie bei vorhandenen Einträgen **Add to this collection**. Stellen Sie Einträge mit **In Trash** zuerst wieder her. Prüfen Sie Kennungskonflikte vor dem Import.

<Screenshot src="/img/open-science/v143/collection.webp" alt="Zwei gespeicherte Einträge ohne Anhänge" width={1440} height={1000} windowBounds={[248, 18, 1183, 342]} href="/docs/img/open-science/v143/collection.webp" linkLabel="Zwei gespeicherte Einträge ohne Anhänge" />

<ToolOperationGroup>
<summary>Importieren der ausgewählten PDFs eines Ordners</summary>

### Importieren der ausgewählten PDFs eines Ordners {/* #import-a-folders-selected-pdfs */}

1. Wählen Sie die PDFs für das Leseset aus. Warten auf Metadatenextraktion; a detektiertes DOI kann verwendet werden, um bibliographische Felder zu vervollständigen. Überprüfen Sie das Ergebnis mit dem Papier.
2. Überprüfen Sie das Ziel, das neben **Import to** angezeigt wird; Es kommt aus der Bibliotheksansicht, in der Sie den Import gestartet haben. Wählen Sie unter **When identifiers match** eine Richtlinie aus der folgenden Tabelle aus.
3. Verwenden Sie jedes Kontrollkästchen oder **Select all**, um diesen Batch auszuwählen. **Show more** zeigt zusätzliche aufgelistete Dateien.
4. Wählen Sie **Import selected**. Lesen Sie den Gesamtfortschritt und den Status jeder Datei; Eine fehlgeschlagene Datei ist kein abgeschlossener Import.
5. Um zu stoppen, wählen Sie **Stop** und warten Sie, bis **Stopping…** sich beruhigt hat. Bereits festgelegte Referenzen bleiben bestehen; ein Flugbetrieb während des Fluges kann beendet werden.
6. Wählen Sie nach dem Stoppen die verbleibenden Ready-Dateien aus und verwenden Sie **Import selected**. Wenn der Dialog **Retry unfinished** nach einem Fehler anbietet, verwenden Sie ihn für die unvollendete Auswahl. Überprüfen Sie alle gespeicherten Referenzen, bevor Sie einen neuen Import starten, insbesondere wenn der PDF-Upload unterbrochen wurde.
7. Verwenden Sie **Done** oder **Close**, wenn der Dialog ihn anbietet, öffnen Sie dann das Ziel und überprüfen Sie seine Datensätze und PDFs. **Cancel** verzichtet auf die Vorbereitung vor dem Import.

| Identifier-Match-Politik | Ergebnis |
| --- | --- |
| Vorhandenen Eintrag verwenden | Verwenden Sie den passenden Datensatz wieder, anstatt einen weiteren Bibliographieeintrag zu erstellen |
| Als separaten Eintrag behalten | Halten Sie einen eindeutigen Datensatz für einen späteren Vergleich und eine doppelte Überprüfung |
| Leere Felder ergänzen | Füllen Sie fehlende Felder aus, während Sie vorhandene / widersprüchliche Werte beibehalten |

Der Ansatz kann **Pending**, **Reading…**, **Ready**, **Importing…**, **Completed**, **Failed** oder **Skipped** zeigen. Auswahl, Metadatenbereitschaft und Importabschluss sind getrennte Zustände. Wenn die App **PDF upload cancelled. The reference was kept.** meldet, überprüfen Sie, ob die Anhänge des Datensatzes beibehalten wurden; Durch das Abbrechen des Uploads wurde der Bibliographie-Eintrag nicht entfernt.

![Zwei echte PRISMA PDFs bereit zum Import](/img/open-science/v0.27.0/02-pdf-batch-ready.webp)

Mit **Reuse existing reference** kann ein PDF, dessen extrahierter Titel oder DOI nicht übereinstimmt, immer noch einen separaten Datensatz erstellen. Öffnen Sie nach dem Import jedes Papier und bestätigen Sie seinen Titel und DOI. Korrektur von Fehlanpassungen vor [Zusammenführung von Duplikaten](#resolve-duplicates-and-recover-references). **Completed** bestätigt Import, nicht genaue Identifizierung.

![Abgeschlossene Chargen- und Datenergebnisse](/img/open-science/v0.27.0/03-pdf-batch-completed.webp)


</ToolOperationGroup>

<ToolOperationGroup>
<summary>Stoppen Sie eine Charge, ohne abgeschlossene Arbeit zu verlieren</summary>

### Stoppen Sie eine Charge, ohne abgeschlossene Arbeit zu verlieren {/* #stop-a-batch-without-losing-completed-work */}

Eine **Stop**-Anforderung ermöglicht das Ausführen des aktuellen Elements. Überprüfen Sie jede Zeile: **Completed**-Elemente werden beibehalten und können nicht erneut ausgewählt werden; Wählen Sie die verbleibenden **Ready**-Zeilen aus und verwenden Sie **Import selected**, um fortzufahren. Wenn Fehler **Retry unfinished** aussetzen, korrigieren Sie die gemeldete Ursache, bevor Sie erneut versuchen, und überprüfen Sie, ob die abgeschlossenen Datensätze nicht dupliziert wurden.

![Gestoppter PDF-Import behält seine abgeschlossene Reihe](/img/open-science/local-todo-batch/09-pdf-import-stopped.webp)

**The reference was kept. Retry to finish adding its PDF.** bedeutet, dass der Bibliographieeintrag gespeichert wurde, aber seine Anlage unvollendet ist. Prüfen Sie, ob das ursprüngliche PDF noch am ausgewählten Standort verfügbar ist und sich normal öffnet, und wählen Sie dann **Retry unfinished** aus. Kehren Sie nach dem erneuten Versuch zur Zielsammlung zurück und öffnen Sie den PDF, um den Inhalt zu überprüfen. Wenn das Ergebnis nicht bestätigt werden konnte, inspizieren Sie Ihre Bibliothek, bevor Sie einen weiteren Import starten.


</ToolOperationGroup>

<ToolOperationGroup>
<summary>Bringen Sie eine Bibliographie von einem anderen Referenzmanager mit</summary>

### Bringen Sie eine Bibliographie von einem anderen Referenzmanager mit {/* #bring-a-bibliography-from-another-reference-manager */}

<p className="example-label"><strong>Praxisbeispiel</strong> Importieren Sie PRISMA-Datensätze mit drei übereinstimmenden Richtlinien</p>

Öffnen Sie zuerst die Zielsammlung und wählen Sie dann **Import references** und eine `.bib`-, `.ris`- oder `.nbib`-Datei aus. In der Vorschau werden das erkannte Format, das Ziel, die neu/existierenden/übersprungenen Zählungen und die übereinstimmenden Datensätze gemeldet. Erweitern Sie **View details**, um Titel und Autoren vor dem Import zu überprüfen. Bibliographische Importe laden keine PDFs herunter.

| Wahlmöglichkeit | Geprüftes Ergebnis mit der PRISMA-Anweisung |
| --- | --- |
| Als separaten Eintrag behalten | BibTeX hat einen Datensatz erstellt; Duplikate enthielten dann eine Matching-DOI-Gruppe |
| Vorhandenen Eintrag verwenden | RIS wiederverwendet einen Datensatz, wobei Null erstellt, übersprungen oder fehlgeschlagen ist |
| Leere Felder ergänzen | Die [PubMed NBIB Rekord](https://pubmed.ncbi.nlm.nih.gov/19621072/) Hinzugefügt PMID `19621072` und PMCID `PMC2707599`; bestehender Titel und fünf Schöpfer blieben |

Klicken Sie auf **Import selected**, warten Sie auf **Import complete**, prüfen Sie Created/Reused/Skipped/Failed und wählen Sie dann **Done** aus. Öffnen Sie den Datensatz erneut: Eine Importzählung allein stellt keine korrekten Metadaten her. Durch das Ausfüllen leerer Felder können Bezeichner und ein abgekürzter Zeitschriftenname hinzugefügt werden, ohne den vollständigen Zeitschriftentitel zu ersetzen.

![BibTeX-Import mit expliziter Doppelrichtlinie](/img/open-science/local-todo-batch/02-bibtex-import.webp)

![NBIB-Import füllt fehlende bibliographische Felder aus](/img/open-science/local-todo-batch/05-nbib-fill-fields.webp)


</ToolOperationGroup>

## Referenzen von Identifiern oder Links hinzufügen {/* #doi-link-import */}

**View examples** zeigt DOI-Link, DOI, arXiv-ID, PMID und PMCID. Prüfen Sie den Status pro Zeile und wiederholen Sie mit **Retry** nur diese Abfrage. Filtern Sie vor dem Import nach Konflikten und ungültigen Einträgen. Prüfen Sie die Quelle. Fehlt ein Treffer bei Crossref, prüfen Sie den DOI. Bei Zeitüberschreitung oder Ratenbegrenzung wiederholen Sie später nur diese Zeile.


1. **Library → All references → Add → Add from identifiers or links**
2. Geben Sie eine Kennung oder einen Link pro Zeile ein. Unterstützte Inputs sind DOI, doi.org Links, arXiv IDs oder abstract/PDF Links, PMID, PMCID und offizielle PubMed/PMC Artikel Links. Verwenden Sie explizite Präfixe wie `PMID: 19621072` für eine PubMed ID. Gewöhnliche Publisher-URLs werden von diesem Eintrag nicht akzeptiert.
3. Wählen **Find references**. Jede Charge erlaubt bis zu **100 non-empty lines**, vor der Deduplizierung gezählt. Teilen Sie eine längere Liste in kleinere Chargen. Der Lookup normalisiert Bezeichner und kombiniert äquivalente Einträge.
4. Mit mehreren Eingaben, überprüfen Sie die Ergebnisse und wählen **Review references**. Lösen Sie fehlgeschlagene Lookups oder lassen Sie sie aus; Sie wurden nicht gespeichert. In **Import references**, inspizieren ausgewählte Aufzeichnungen und **When identifiers match**, dann auswählen **Import selected**.
5. Für eine einzelne Eingabe, Verwendung **Review reference details**, die Metadaten überprüfen oder bearbeiten, die doppelte Richtlinie auswählen und **Save** Stattdessen.
6. Lesen **Import complete** und deren Created/Reused/Skipped/Failed zählt, dann öffnen Sie die gespeicherten Referenzen erneut. **Reuse existing reference** behält vorhandene Metadaten; verwenden Sie eine andere angebotene Richtlinie nur nach dem Vergleich von Datensätzen. PDF separat abrufen mit **Find full-text PDF** oder **Dateien hinzufügen**.

<p className="example-label"><strong>Bearbeitetes Beispiel</strong> Importieren Sie zwei PRISMA-Anweisungen ohne doppelte Datensätze</p>

Fügen Sie diese drei Zeilen ein:

```text
10.1136/bmj.n71
https://doi.org/10.1136/bmj.n71
PMID: 19621072
```

<Screenshot src="/img/open-science/v108/batch-input.webp" alt="Gemischte DOI- und PubMed-Eingaben im Batch-Importdialog" width={1280} height={720} windowBounds={[320, 206, 640, 310]} href="/docs/img/open-science/v108/batch-input.webp" linkLabel="Gemischte DOI- und PubMed-Eingaben im Batch-Importdialog" />

Der DOI- und DOI-Link identifizieren das gleiche Papier, so dass das Lookup zwei Referenzen zurückgibt: die PRISMA 2020-Erklärung in BMJ und die PRISMA 2009-Erklärung in PLoS Medicine. Überprüfen Sie ihre Titel und Identifikatoren in der Überprüfung.

<Screenshot src="/img/open-science/v108/batch-review.webp" alt="Überprüfen Sie zwei aufgelöste PRISMA-Referenzen und wählen Sie, wie Sie mit vorhandenen Datensätzen umgehen" width={1280} height={720} windowBounds={[270, 16, 740, 688]} href="/docs/img/open-science/v108/batch-review.webp" linkLabel="Überprüfen Sie zwei aufgelöste PRISMA-Referenzen und wählen Sie, wie Sie mit vorhandenen Datensätzen umgehen" />

In diesem Beispiel existierten beide Aufzeichnungen bereits. Auswahl **Reuse existing reference** fertig mit **0 Created, 2 Reused, 0 Skipped, 0 Failed**die Bibliothek ohne zusätzliche Kopien zu verlassen. Eine neue Bibliothek erstellt stattdessen die ausgewählten Datensätze.

<Screenshot src="/img/open-science/v108/batch-complete.webp" alt="Abgeschlossene Einfuhr verwendet zwei bestehende Referenzen wieder" width={1280} height={720} windowBounds={[270, 124, 740, 474]} href="/docs/img/open-science/v108/batch-complete.webp" linkLabel="Abgeschlossene Einfuhr verwendet zwei bestehende Referenzen wieder" />

Ein versionierter arXiv-Link löst aktuelle Metadaten auf, die von einer älteren PDF-Revision abweichen können. Vergleichen Sie das PDF, das Sie anhängen. Für einen ungelösten Bezeichner korrigieren Sie die Eingabe und versuchen Sie es erneut oder verwenden Sie einen Bibliographie-Dateiimport. Metadaten-Lookup allein erhält nicht den Volltext.

## Generieren einer Studienübersicht {/* #study-overview */}

1. Konfigurieren eines verfügbaren **Main model** in **Settings → Model** Überprüfen Sie die Provider-Verbindung. Öffnen Sie eine Referenz mit einem Abstract oder einem lesbaren beigefügten PDF.
2. In seinen Details, finden **Paper overview** und wählen **Generate overview**. Halten Sie die Referenz offen, während die Generation läuft.
3. Lesen Sie das Source Label, bevor Sie das Ergebnis verwenden: **Based on abstract**, **Based on full text** oder **Based on selected passages**. Die fünf Abschnitte decken **Research question**, **Study population**, **Research methods**, **Main findings** und **Study limitations**. Informationen, die in der Quelle fehlen, sind markiert **Not reported in the available source**.
4. Überprüfen Sie wichtige Ansprüche, numerische Ergebnisse und Einschränkungen gegenüber dem Originalpapier. Eine abstrakte Übersicht stellt nicht fest, dass das gesamte Papier gelesen wurde.
5. Öffnen Sie den Verweis erneut, um zu seiner gespeicherten Übersicht zurückzukehren. Verwendung **Regenerate** nach Änderung der Quelle oder wenn eine neue Übersicht benötigt wird. Die Ergebnisse verwenden die aktuelle Schnittstellensprache; das Ändern dieser Sprache oder der zugrunde liegenden Quelle kann eine andere Generation erfordern.

Wenn eine Quelle fehlt, fügen Sie eine Zusammenfassung oder eine lesbare PDF hinzu. Im Browser kann eine längere Anfrage einen Fehler anzeigen, bevor die Übersicht gespeichert wird. Warten Sie kurz und öffnen Sie den Eintrag erneut, um nach dem Ergebnis zu sehen, bevor Sie die Generierung wiederholen. Falls kein Ergebnis erscheint, prüfen Sie das Hauptmodell und die Anmeldung beim Anbieter. Eine gespeicherte, aber nicht lesbare PDF ist keine nutzbare Volltextquelle.

<p className="example-label"><strong>Praxisbeispiel</strong> Die Zusammenfassung einer Arbeit über einen Einzelatomkatalysator lesen</p>

Fügen Sie die DOI `10.1038/s41467-018-08136-3` über **Add from identifiers or links** hinzu. Öffnen Sie **Non defect-stabilized thermally stable single-atom catalyst**, prüfen Sie **Abstract** und wählen Sie **Generate overview**. Dieses Beispiel verwendet Codex mit `gpt-6-astra` ohne PDF-Anhang.

<Screenshot src="/img/open-science/v108/study-overview.webp" alt="Gespeicherte englische Studienübersicht mit fünf Feldern, Abstract-Quellenangabe und Codex-Modell" width={2082} height={1239} windowBounds={[661, 200, 760, 664]} href="/docs/img/open-science/v108/study-overview.webp" linkLabel="Gespeicherte englische Studienübersicht mit fünf Feldern, Abstract-Quellenangabe und Codex-Modell" />

Das gespeicherte Ergebnis trägt die Kennzeichnung **Based on abstract**. Unter **Study limitations** steht **Not reported in the available source**, weil die bereitgestellte Zusammenfassung keine Einschränkungen nennt. Das bedeutet nicht, dass die Studie keine hat. Schließen und öffnen Sie den Eintrag erneut, um die gespeicherte Übersicht ohne erneute Generierung zu lesen.


## Erkunden Sie einen Überblick als Mind Map {/* #overview-mind-map */}

1. Öffnen Sie **Paper overview** und prüfen Sie **Based on abstract**, **Based on full text** oder **Based on selected passages**.
2. Wechseln Sie von **Text** zu **Mind map**. Das nutzt dieselbe Übersicht ohne weitere Modellanfrage. Kategorien: **Research question**, **Study population**, **Research methods**, **Main findings**, **Study limitations**.
3. Wählen Sie ein Thema oder eine Kategorie. Prüfen Sie Zitat und Quellenstelle am ursprünglichen Abstract oder der PDF-Seite. Fehlende Angaben sind kein negatives Forschungsergebnis. In schmalen Ansichten steht die Erklärung direkt unter dem Thema. Per Tastatur fokussierte Knoten werden automatisch ins Bild gescrollt.
4. Nutzen Sie Zoom und **Export full overview as SVG**. Öffnen Sie das vollständige SVG und kontrollieren Sie Text und Quellen.

Ältere Übersichten können ohne artikelspezifische Themen gespeichert sein. **Regenerate** erzeugt mit dem ausgewählten Modell eine neue Übersicht. Ansichtswechsel und Export regenerieren sie nicht.

Die Karte verwendet denselben Lang-Artikel mit angehängtem PDF: **Based on selected passages**. Das ausgewählte Thema zitiert das Abstract. Prüfen Sie die Quellenangabe jedes Themas einzeln.

<Screenshot src="/img/open-science/v141/overview-mind-map.webp" alt="Mindmap der Übersicht mit Thema, Zitat und Quelle" width={1440} height={1000} windowBounds={[340, 80, 760, 840]} href="/docs/img/open-science/v141/overview-mind-map.webp" linkLabel="Mindmap der Übersicht mit Thema, Zitat und Quelle" />

## Mehrere Übersichten gemeinsam generieren {/* #batch-overviews */}

1. In der Bibliothek auswählen **1 bis 5 Referenzen** mit einem abstrakten oder lesbaren Volltext. Konfigurieren Sie Main vor dem Start; die Übersichtsgenerierung verwendet dieses Modell.
2. Wählen **More actions → Generate overviews** und folgen **Batch overviews**. Überprüfen Sie jede Zeile, nicht nur die fertige Zählung.
3. Wählen **Pause** wenn nötig. Lassen Sie laufende Anfragen abwickeln; die gespeicherte Charge behält die abgeschlossene Arbeit.
4. Zurück zum **Batch overviews** und wählen **Continue remaining** nach einer Unterbrechung oder **Retry failed overviews** nach Behebung des gemeldeten Problems. Die abgeschlossenen Ergebnisse werden beibehalten.
5. Offen **View details** Überprüfen Sie für eine gespeicherte Zeile das Quelletikett und vergleichen Sie wichtige Ansprüche mit dem Original. Eine fertige abstrakte Übersicht ist kein Beweis für Volltextlesen.

Halten Sie die Bibliothek geöffnet, während der Batch voranschreitet. Das Schließen der Ansicht unterbricht die weitere Planung; abgeschlossene Arbeiten bleiben bei Ihrer Rückkehr verfügbar. Wenn ein Element keine verwendbaren Beweise enthält, fügen Sie das Abstract oder eine lesbare PDF hinzu, bevor Sie es erneut versuchen. Eine geänderte Quelle kann eine neue Übersicht erfordern.

![Abgeschlossene Chargenübersichten und eine abstraktbasierte Studienübersicht](/img/open-science/v120/batch-overviews.webp)

## Import aus Zotero {/* #zotero-import */}

Verwenden Sie **Zotero 10 or later** auf dem gleichen Computer wie der Open-Science-Dienst. Öffnen Sie in Zotero **Settings → Advanced** und aktivieren Sie **Allow other applications on this computer to communicate with Zotero**. Lassen Sie Zotero geöffnet. Für diesen lokalen Import ist kein Zotero-Konto oder Cloud-API-Schlüssel erforderlich; ein Zotero-Fenster auf einem anderen Browsergerät ist nicht die Quelle.

### Vorschau und Auswahl der Datensätze {/* #zotero-preview */}

1. Öffnen Sie **Library → All references → Add → Import from Zotero**.
2. Wählen **All references** oder eine Sammlung. Die Auswahl einer Elternsammlung umfasst ihre Nachkommen. Verwendung **Search collections** um die Liste einzugrenzen.
3. Lassen Sie **Copy local PDF attachments** ausgewählt, um bereits auf diesem Computer verfügbare Dateien zu kopieren. Öffnen Sie die PDFs in Zotero zuerst, wenn sie nur in der Cloud gespeichert sind. Deaktivieren Sie die Option für einen Metadatenimport.
4. Wählen **Preview Zotero library**. Überprüfen Sie Titel, Autoren, Daten und Identifikatoren. **New reference** und **Reuse existing** Ermittlung der vorgeschlagenen Handhabung; Erweiterung **Needs review** oder **Identifier conflict** Zeilen, bevor sie ausgewählt werden.
5. Für einen Matched Record verwenden **When identifiers match** zu wählen, ob sie wiederverwendet, leere Felder ausgefüllt oder eine separate Referenz beibehalten werden soll. Die Wiederverwendung behält bestehende Metadaten bei. Fügen Sie nicht verschiedene Papiere zusammen, nur weil ein Feld übereinstimmt.
6. Überprüfen Sie die ausgewählte Zählung und wählen Sie **Import N references**. Verwenden Sie für große Bibliotheken Sammlungen, um jeden Import innerhalb von 1.000 Referenzen zu halten. Eine leer ausgewählte Sammlung kann mit **Import collections**.

<p className="example-label"><strong>Praxisbeispiel</strong> Zwei PRISMA-Datensätze und ihre lokalen PDFs importieren</p>

Die folgende Vorschau enthält einen neuen und einen vorhandenen Datensatz, der einen Metadatenvergleich erfordert. Beide wurden nach Prüfung der Übereinstimmung ausgewählt; der bestehende Datensatz wurde wiederverwendet.

![Zotero preview with two selected PRISMA references and local PDF attachments](/img/open-science/v106/zotero-preview.webp)

### Überprüfen Sie die importierte Bibliothek {/* #zotero-result */}

Warten auf **Import complete**, prüfen Sie die Referenz, PDF und Sammlung zählt, dann wählen **Done**. Öffnen Sie die importierte Sammlung und ihre Anhänge. Vergleichen Sie den Titel, den DOI und die Publikation jedes PDF mit dem Datensatz: Importieren Sie die Dateizuordnung von Zotero, sodass eine andere Publikationsversion oder eine falsch zugeordnete PDF-Version noch überprüft werden muss.

![Zotero import complete with two references, two PDFs and one collection](/img/open-science/v106/zotero-complete.webp)

Metadaten, Tags, Collection Nesting und Source Links werden übertragen. Zotero-Notizen und -Anmerkungen werden nicht importiert, und spätere Bearbeitungen werden nicht mit Zotero synchronisiert. Um spätere Ergänzungen zu erhalten, sehen Sie sich einen anderen Import an und überprüfen Sie die vorhandenen Referenzübereinstimmungen.

Wenn ein PDF nicht kopiert werden kann, bleiben die gespeicherten Referenzen erhalten. Wiederherstellen der fehlenden Datei in Zotero und verwenden **Retry PDFs**. Wenn sich Zotero nach der Vorschau ändert, aktualisieren Sie die Vorschau vor dem Importieren. Ein Verbindungsfehler erfordert die Überprüfung der Zotero-Version, des Betriebszustands und der lokalen Kommunikationseinstellung; wiederholte Importe beheben diese Verbindung nicht.

## Überprüfen Sie Inbox-Beweise {/* #review-inbox-evidence */}

<p className="example-label"><strong>Praxisbeispiel</strong> Überprüfen Sie drei PRISMA Kandidaten</p>

Öffnen Sie den Kandidatentitel oder **View details**. Überprüfen Sie den Anbieter, den Quelllink und die DOI/anderen Identifikatoren und vergleichen Sie dann Jahr, Autorauftrag und Veröffentlichung mit dem Herausgeber. **Accept** fördert es in die Bibliothek; **Dismiss** entfernt es aus der Überprüfungswarteschlange. Überprüfen Sie die Zeilenauswahl vor Batchaktionen.

![Drei echte PRISMA-Kandidaten warten auf eine Überprüfung](/img/open-science/prisma-walkthrough/04-inbox-three-papers.webp)

In diesem Beispiel wurden die drei Kandidaten einzeln akzeptiert und Inbox wurde klar. Ein Provider-Match ist ein Startrekord, keine vollständige bibliographische Validierung. Das Veröffentlichungsjahr der 2020-Erklärung ist **2021**. Die beiden 2009-Papiere haben unterschiedliche DOIs und Autorenlisten.

## Überprüfen und korrekte Metadaten {/* #inspect-and-correct-metadata */}

Von v0.33.3 importiert die Crossref-Metadatenvervollständigung auch ein Abstract, wenn die Quelle eines liefert. Überprüfen Sie **Zusammenfassung** nach Abschluss mit dem Originaldatensatz. Dadurch wird kein fehlendes Abstract generiert oder Volltext abgerufen.

Öffnen Sie eine Referenz, dann **More actions → Edit metadata**. Überprüfen Sie die aktuellen Werte, bevor Sie **Complete metadata** verwenden, das einen Lookup anstelle einer rein lokalen Bearbeitung durchführt.

Wenn das Speichern abgelehnt wird, weil die Identifikatoren in Konflikt stehen, öffnen Sie die aktuelle Referenz erneut und vergleichen Sie ihre DOI, PMID, arXiv ID und andere Identifikatoren mit der ursprünglichen Veröffentlichung. Kombinieren Sie keine Bezeichner aus verschiedenen Werken oder entfernen Sie einen Bezeichner nur, um ein Speichern zu erzwingen. Korrigieren Sie den beabsichtigten Datensatz, speichern Sie ihn erneut und öffnen Sie ihn erneut, um die Änderung zu bestätigen. Wenn ein anderer Client es bearbeitet hat, während Sie gearbeitet haben, vergleichen Sie ihn mit dem letzten gespeicherten Zustand, bevor Sie es erneut versuchen.

![Gespeichertes Organisations-Autor-Feld wieder geöffnet](/img/open-science/v0.27.0/04-organization-author.webp)

| Feld/Steuerung | Input und Wirkung |
| --- | --- |
| Literaturart | Wählen Sie die bibliographische Art: Artikel, Rezension, Preprint, Buch, Dataset und andere unterstützte Arten |
| Titel | erforderlich; Bewahren Sie den veröffentlichten Titel |
| Jahr / Veröffentlichung | Veröffentlichungsjahr und Zeitschrift/Container; Ein Jahr, das in den Titel eingebettet ist, kann sich unterscheiden |
| Erweiterte Einstellungen | Volume, Issue, Pages, Publisher, Place und Edition |
| Creator hinzufügen / Creator entfernen | Hinzufügen oder Entfernen einer Creator-Zeile im Entwurf |
| Rolle | Wählen Sie Autor, Editor oder Übersetzer, um der Quelle zu entsprechen |
| Name type → Person | Vorname und Familienname eintragen |
| Name type → Organisation | Geben Sie den vollständigen Namen der Organisation ein; Teilen Sie es nicht in erfundene Personennamen auf |
| Identifikator hinzufügen | Typ und Wert: DOI, PMID, PMCID, ARXIV, ISBN, ISSN oder ANDERE |
| Bevorzugt für DOI / ISSN, etc. | Wählen Sie den bevorzugten Identifikator innerhalb dieses Typs; Die Wahl ist nicht eine globale Flagge über alle Arten hinweg |
| Identifikator entfernen | Entfernt die Draft Identifier Zeile |
| URL / Abstract | Quelladresse und bibliographische Zusammenfassung |
| Speichern | Beharren Sie auf gültigen Edits |
| Stornieren / Schließen | Verwerfen Sie den Entwurf |

<p className="example-label"><strong>Praxisbeispiel</strong> Bewahren Sie die PRISMA Group als Organisationsautor</p>

Um **Die PRISMA Gruppe** hinzuzufügen, wählen Sie **Add creator → Creator role: Author → Name type: Organization**, geben Sie den vollständigen Namen und **Save** ein. Öffnen Sie die Aufzeichnung erneut und überprüfen Sie, ob die Organisation ihren vier persönlichen Autoren folgt. Vergleichen Sie das generierte Zitat mit dem [Autorenliste des Herausgebers](https://journals.plos.org/plosmedicine/article?id=10.1371/journal.pmed.1000097).

![APA-Referenz bewahrt den Autor der Organisation](/img/open-science/v0.27.0/05-organization-citation.webp)

v0.30.2 korrigiert PubMed Autor-Name-Parsing, einschließlich Nachnamen, Initialen und Suffixe. Überprüfen Sie beim Importieren oder Vervollständigen von Metadaten die Erstellerfelder und generierten Zitate mit der verknüpften Quelle. Gehen Sie nicht davon aus, dass durch die Installation des Updates bereits in Ihrer Bibliothek gespeicherte Metadaten neu geschrieben werden.

## Intelligente Sammlungen {/* #smart-collections */}

Schalten Sie **Smart collection** in **New collection** ein, um Bibliotheksdatensätze mit expliziten Regeln zu screenen. Wählen Sie **Scope** (alle Referenzen, ein Projekt oder eine Sammlung), fügen Sie erforderliche **Inclusion criteria** und optionale **Exclusion criteria** hinzu und wählen Sie dann die Evidenz- und Aktualisierungsoptionen aus. Im Gegensatz zu einer gewöhnlichen Sammlungsbeschreibung bieten Smart-Collection-Beschreibungen einen Kontext für die Modellbewertung.

**Settings → Model → Classification models → Smart collections** zuerst konfigurieren; Dieses Feature hat kein Standardmodell. **Included**, **Needs review**, **Excluded** und **Not evaluated** unterscheiden übereinstimmende, unsichere, abgelehnte und nicht bewertete Datensätze. Öffnen Sie **Evaluation details** und überprüfen Sie die tatsächliche Quelle, bevor Sie **Include** oder **Exclude** auswählen. Manuelle Entscheidungen überleben Updates, bis Sie die Modellentscheidung wiederherstellen.

**Trial run (up to 20 references)** speichert Ergebnisse. **Live rule preview** wertet einen Entwurf aus, ohne ihn zu speichern. **Update automatically** gilt für neue oder geänderte Datensätze im ausgewählten Bereich; es ist opt-in und kann Klassifizierungskosten verursachen. Es entdeckt keine neuen Papiere außerhalb der Bibliothek. Folgen Sie [Der illustrierte Screening-Workflow](../workflows/screen-literature.md) von der Suche bis zum überprüften Export.

Öffnen Sie während eines Laufs **Screening process**, um den Fortschritt zu überprüfen, und verwenden Sie **Pause/Resume Analyse**, um anzuhalten oder fortzufahren. Änderungen an Regeln, Papieren oder gespeicherten Fortschritten können dazu führen, dass ein vorheriger Lauf nicht wieder aufgenommen werden kann. **Zurück zu den Ergebnissen** kehrt zur Entscheidungsliste zurück. **Project** und **Sammlung** Scope Marker unterscheiden Quellentypen und verlinken mit der Quelle; Es handelt sich nicht um Mehrbenutzer-Sharing-Berechtigungen.

### Beenden Sie einen Screening-Lauf, den Sie nicht mehr benötigen {/* #abandon-screening */}

Wenn **Lauf aufgeben** neben einer angehaltenen oder unterbrochenen Bewertung angeboten wird, wählen Sie diese aus und lesen Sie die Bestätigung. Das Bestätigen behält die abgeschlossenen Ergebnisse, verhindert jedoch, dass der Lauf wieder aufgenommen wird; Es löscht keine Papiere oder leert die Sammlung. Verwenden Sie **Pause/Resume Analyse**, wenn Sie nur eine vorübergehende Pause benötigen.

Wenn automatische Updates weiterhin aktiviert bleiben, können spätere neue oder geänderte Datensätze dennoch eine neue Auswertung auslösen. Das Verlassen eines Laufs schaltet **Update automatically** nicht aus. Siehe [Auto-Modus](approval-modes.md#library-auto) für das routinemäßige Bibliotheksgenehmigungsverhalten.

## Organisieren Sie die akzeptierten Aufzeichnungen {/* #organize-the-accepted-records */}

Erstellen Sie eine gewöhnliche Sammlung mit **New collection** und **Smart collection**, füllen Sie **Name** und optional **Description**, dann **Create collection**. Die Beschreibung ist Organisationstext, nicht Agent Context. Cancel/Close verwirft den Entwurf. Wählen Sie Datensätze in Alle Referenzen aus und verwenden Sie **Add to collection** oder **Add to project**. Auswahl nach der Operation löscht; Wieder auswählen, wenn ein anderes Ziel hinzugefügt wird.

In einer Detailansicht zeigen Projekt- und Sammlungs-Checkboxen die Links an. **Manage Tags** fügt organisatorische Tags hinzu. Die eins-zu-fünf-sterne-bewertung des tisches ist ihre annotation, keine automatische evidenzqualität. **Clear selection** lässt die Datensätze unverändert.

| Tabellensteuerung | Anwendungsbereich |
| --- | --- |
| Literaturangaben durchsuchen | Bibliographische Felder einschließlich Titel, Schöpfer, Veröffentlichung, Identifikatoren, Abstract und Notizen |
| Literaturangaben sortieren | Wählen Sie die angezeigte Reihenfolge |
| Filter | Eng nach verfügbarem Typ, Jahr, Tag und Volltext-Bedingungen |
| Anpassen | Ausgewählte / erneut angezeigte Spalten |
| Literaturangaben pro Seite | Zeilen 25, 50 oder 100 |
| Zeilen-Checkbox / Alle auswählen | Festlegung der Ziele für die verfügbaren Massenaktionen |
| Exportieren | Export ausgewählter bibliografischer Aufzeichnungen; nicht automatisch alle PDFs verpacken |

Die Gesamtzahl der Bibliotheken ist unabhängig vom aktuellen Such-/Filterergebnis. Lesen Sie die angezeigte Ansicht und Auswahl zählt vor einer Batch-Aktion; Ein kleineres gefiltertes Ergebnis bedeutet nicht, dass Datensätze entfernt wurden.

Klare Suche und Filter, bevor ein Datensatz abgeschlossen wird, ist verschwunden. Projekt-/Sammlungslinks erstellen keine unabhängigen Metadatenversionen für jedes Ziel.

## Hinzufügen und Lesen des Volltexts {/* #add-and-read-full-text */}

**Find full-text PDF** prüft die entsprechenden öffentlichen Anbieter: Europe PMC/PMC, OpenAlex, Unpaywall und arXiv. Verfügbare Identifikatoren und konfigurierte Kontakte/Berechtigungen bestimmen die Anwendbarkeit. Überprüfen Sie Quelle, Versionsetikett und URL vor **Add attachment**. Lehnt der Verlag den Download ab, kann Open-Science offizielle Open-Access-Spiegel nach demselben Artikel durchsuchen. Prüfen Sie die PDF-Version.

<p className="example-label"><strong>Praxisbeispiel</strong> Verbinden Sie den Publisher PDF mit dem PRISMA 2020 Datensatz</p>

Wenn **Add attachment** fehlschlägt, nachdem eine Quelle gefunden wurde, laden Sie das öffentlich verfügbare PDF vom Publisher herunter und verwenden Sie **Add PDF** auf demselben Datensatz. Öffnen Sie das angehängte PDF und vergleichen Sie dessen Titel und DOI mit dem Publisher-Record. In diesem Beispiel zeigt **Preview prisma-2020-statement.pdf** das passende PRISMA 2020-Papier: **806.1 KB und 15 Seiten**.

![Erfolgreich angeschlossener Publisher PDF](/img/open-science/prisma-walkthrough/10-publisher-pdf-preview.webp)

Ein Quellergebnis ist kein gespeicherter Anhang. Ein angehängtes PDF ist kein Beweis für das Lesen des Agenten. **Read with agent** liefert Kontext für eine nachfolgende Anfrage. Eine Composer `@`-Referenz kann einen genauen Datensatz, eine Projektbibliothek oder eine Sammlung auswählen: Eine Sammlung gewährt Abrufumfang, nicht die automatische Einbeziehung des Volltexts jedes Papiers. PDF Lesesteuerungen sind in [Vorschau](previews.md).

Wenn keine öffentliche Kopie gefunden wird, behalten Sie die geprüften Metadaten bei und verwenden Sie gegebenenfalls ein rechtmäßig verfügbares lokales PDF. Hintergrund-Lookup- / Download-Aufgaben können Pause-nach-Strom, Wiederaufnahme, Überprüfung und Abbrechen von Steuerelementen aussetzen; Die Stornierung bedeutet nicht, dass abgeschlossene frühere Artikel rückgängig gemacht werden.

<ToolOperationGroup>
<summary>Volltext in Batches abrufen und später wieder aufnehmen</summary>

### Volltext in Batches abrufen und später wieder aufnehmen {/* #retrieve-full-text-in-batches-and-resume-later */}

1. Wählen Sie die gewünschten Datensätze in der Bibliothek aus und öffnen Sie die **More actions → Find full-text PDF** der Auswahl.
2. Nach dem Suchbeginn wählen Sie bei Bedarf **Pause**. Das aktuelle Element endet, bevor die Aufgabe anhält.
3. Überprüfen Sie **Geprüft** und **Pending**, dann wählen Sie **Continue search**. Nachdem Sie das Panel geschlossen haben, kehren Sie über **Background tasks → Open** zur gleichen Aufgabe zurück.
4. Überprüfen Sie jede Kandidatenquelle und Warnung, bevor Sie Elemente auswählen und auf **Add selected** klicken.
5. Das Herunterladen unterstützt auch Pause und **Continue download**. Überprüfen Sie die endgültigen **Added / Failed / Skipped**-Zustände und öffnen Sie alle erfolgreich hinzugefügten Anhänge erneut.
6. Um eine unerwünschte, überprüfungsbereite Aufgabe zu verwerfen, verwenden Sie **Remove task** in **Background tasks**. Bestätigen Sie nach dem Entfernen, dass die Aufgabe verschwunden ist und dass ihre Referenzen und Anhänge noch geöffnet sind. Das Entfernen der Aufgabe löscht sie nicht.

![Suche nach dem aktuellen Element angehalten, Beibehaltung der ausstehenden Datensätze](/img/open-science/priority-completion/14-literature-batch-paused.webp)

Eine pausierte Suche behält ihre überprüften und ausstehenden Datensätze. Nachdem Sie die Aufgabe fortgesetzt oder erneut geöffnet haben, überprüfen Sie die endgültigen Zählungen und das Ergebnis jedes Elements. Kandidatenentdeckung und erfolgreiche PDF-Anhängung sind separate Ergebnisse.

![Wiedereröffnen der abgeschlossenen Fünf-Datensätze-Suche aus Hintergrundaufgaben](/img/open-science/priority-completion/15-literature-batch-resumed.webp)


</ToolOperationGroup>

<ToolOperationGroup>
<summary>Eine Quelle existiert, aber der PDF kann nicht hinzugefügt werden</summary>

### Eine Quelle existiert, aber der PDF kann nicht hinzugefügt werden {/* #a-source-exists-but-the-pdf-cannot-be-added */}

Prüfen Sie für **PDF could not be added** die Anforderungen an die Quellanmeldung, die Linkvalidität, die angezeigte Größenbegrenzung und die aktuelle Proxy/DNS-Konfiguration. Vermeiden Sie es, doppelte Referenzen als Retry-Mechanismus zu erstellen.

Meldet der Volltext-Download einen Fehler bei der Adressprüfung, folgen Sie der [Proxy-Fehlerbehebung](troubleshooting.md#full-text-proxy). Konfigurierte Proxys mit Fake-IP-DNS werden seit v1.0.7 unterstützt; deaktivieren Sie die Adressprüfung nicht. Eine berechtigt erhaltene Kopie können Sie mit **Add files** hinzufügen. Prüfen Sie danach Titel, DOI und Seitenzahl.


</ToolOperationGroup>

## Format und Kopie der Zitate {/* #format-and-copy-citations */}

Öffnen Sie **More actions → Citation**. Wählen Sie **Citation style**, prüfen Sie die Referenz- und Textform und wählen Sie dann **Copy reference**, **Copy in-text citation**, **Copy BibTeX** oder **Copy RIS** nach Bedarf. Überprüfen Sie Namen, Jahr, Interpunktion und DOI vor der Wiederverwendung gegen die Quelle. Die entsprechende Darstellung repariert einen unvollständigen Datensatz nicht.

**Manage citation styles…** eröffnet Style Management. Das gebündelte Set umfasst APA, MLA, Chicago Author-Date, Vancouver, IEEE, Nature, AMA und Harvard. **Preview** zeigt ein Style-Sample, **Browse styles** öffnet den externen Style-Katalog und **Import CSL** importiert eine lokale Style-Datei. Der PLOS CSL-Import und seine Anwendung werden im Folgenden überprüft. Kopieren und Exportieren sind getrennte Operationen; Überprüfen Sie beides beim Bewegen einer Bibliographie.

<ToolOperationGroup>
<summary>Überprüfen Sie ein echtes Zitat nach dem Importieren eines Journalstils</summary>

### Überprüfen Sie ein echtes Zitat nach dem Importieren eines Journalstils {/* #check-a-real-citation-after-importing-a-journal-style */}

<p className="example-label"><strong>Praxisbeispiel</strong> Wenden Sie den PLOS-Zitierstil auf einen PRISMA-Datensatz an</p>

Wählen Sie in **Library → Settings → Import CSL** die unabhängige `plos.csl`-Datei aus dem [CSL-Styles-Repository](https://github.com/citation-style-language/styles/blob/master/plos.csl) aus. In diesem Beispiel stieg **Imported styles** von Null auf Eins und zeigte **Öffentliche Bibliothek der Wissenschaft**. Kehren Sie zum **Citation**-Panel des echten PRISMA-Datensatzes zurück und wählen Sie diesen Stil unter **Citation style** aus. Überprüfen Sie die nummerierte Referenz und `[1]` in-Text-Zitat. Die Style-Management-Vorschau verwendet einen Beispielartikel; Überprüfen Sie Ihre aktuelle Aufzeichnung, bevor Sie ein Zitat kopieren.

![Importierter PLOS-Stil, der auf den echten PRISMA-Datensatz angewendet wird](/img/open-science/v0.27.0/06-imported-csl-citation.webp)


</ToolOperationGroup>

<ToolOperationGroup>
<summary>Kopieren eines Zitats oder Exportieren von wiederverwendbaren Datensätzen</summary>

### Kopieren eines Zitats oder Exportieren von wiederverwendbaren Datensätzen {/* #copy-a-citation-or-export-reusable-records */}

<p className="example-label"><strong>Praxisbeispiel</strong> Kopieren und Round-Trip PRISMA Zitieraufzeichnungen</p>

Die vier Citation Copy Buttons schreiben unterschiedliche Darstellungen in die Zwischenablage. Fügen Sie in Ihren beabsichtigten Editor ein und prüfen Sie das Ergebnis, bevor Sie das Panel verlassen.

| Button | Ergebnis geprüft für PRISMA 2009 |
| --- | --- |
| Literaturangabe kopieren | APA Referenz behielt die vier persönlichen Autoren, The PRISMA Group, Jahr und DOI |
| Kurzbeleg kopieren | `(Moher et al., 2009)` |
| BibTeX kopieren | An `@article` Eintrag mit dem Autor der Organisation in Klammern eingeschlossen |
| RIS kopieren | A `TY  - JOUR` Datensatz mit Autor, Titel, Jahr und DOI-Feldern |

![Citation Copy Controls für den echten PRISMA-Record](/img/open-science/local-todo-batch/01-citation-copy.webp)

Schließen Sie für eine Datei Citation, wählen Sie die erforderlichen Tabellenzeilen aus und wählen Sie **Export → BibTeX** oder **RIS**. Wählen Sie den Speicherort im Systemspeicherdialog und warten Sie auf **Saved**. Diese Dateien enthalten bibliographische Datensätze, kein PDF-Anhangbündel. Reimportieren Sie die gespeicherte Datei in eine Testsammlung mit **Reuse existing reference** und überprüfen Sie die Übereinstimmungszahl. Beide exportierten PRISMA-Dateien wurden reimportiert und das bestehende DOI wiederverwendet, ohne einen weiteren Datensatz zu erstellen.

BibTeX speichert Jahr und Monat hier, so dass seine Rundreise `2009-7` zurückgegeben; RIS behielt `2009-07-21`. Überprüfen Sie die Datumsgenauigkeit beim Zusammenführen. Plain RIS-Autorenfelder dürfen keinen separaten Organisationsnamentyp in einem anderen Manager beibehalten; Überprüfen Sie den importierten Creator-Editor, wenn diese Unterscheidung wichtig ist.


</ToolOperationGroup>

## Bibliographische Metadaten in CSV exportieren {/* #bibliography-csv */}

Verwenden Sie CSV, um eine Referenzliste in einer Tabelle zu überprüfen oder zu teilen. Es exportiert nur bibliographische Felder: Anhänge, Screening-Entscheidungen und persönliche Notizen sind ausgeschlossen. Verwenden Sie BibTeX oder RIS, wenn Sie eine Citation-Manager-Austauschdatei benötigen.

1. Offen **Library**, dann das beabsichtigte Projekt oder die Sammlung. Wählen Sie die erforderlichen Referenzen. Seitenübergreifende Auswahl kann mehr als die sichtbare Seite enthalten; Überprüfen Sie die ausgewählte Anzahl und schließen Sie unerwünschte Datensätze aus.
2. Wählen **More actions → Export → CSV**. Verwenden Sie für ein ganzes Projekt oder eine Sammlung die Exportaktion und wählen Sie **CSV**.
3. Speichern Sie die Datei über den Desktop-Speicherdialog oder den Download-Flow des Browsers. Warten Sie, bis der Export abgeschlossen ist; ein storniertes Speichern erzeugt keine Datei.
4. Öffnen Sie den CSV als UTF-8 in einer Tabelle. Vergleichen Sie die Zeilenanzahl mit den Auswahl- und Spot-Check-Titeln, Autoren und Identifikatoren mit Bibliothek. Ein leeres Feld bedeutet fehlende Metadaten, keine verifizierte Abwesenheit.

Die 16 Spaltennamen bleiben in Englisch über Schnittstellensprachen hinweg:

```text
item_id, title, authors, year, item_type, publication, volume, issue,
pages, doi, pmid, pmcid, arxiv_id, url, abstract, language
```

![CSV-Export neben BibTeX und RIS in Bibliothek angeboten](/img/open-science/v121/library-csv.webp)

## Duplikate auflösen und Referenzen wiederherstellen {/* #resolve-duplicates-and-recover-references */}

<p className="example-label"><strong>Praxisbeispiel</strong> Zusammenführen und Wiederherstellen eines PRISMA-Datensatzes mit seinen Anhängen</p>

<ToolOperationGroup>
<summary>Führen Sie einen Datensatz und seine Anhänge</summary>

### Führen Sie einen Datensatz und seine Anhänge {/* #keep-one-record-and-its-attachments */}

1. Öffnen Sie **Duplicates → Review duplicates**. Die Ansicht scannt aktive Bibliotheksaufzeichnungen, nicht nur die aktuelle Sammlung.
2. Wählen Sie unter **Keep reference** den Datensatz mit der verifizierten Identität aus. Vergleichen Sie DOI, Ersteller, Anzahl der Anhänge und Datum hinzugefügt. **Show all fields** zeigt Felder, die durch die konfliktorientierte Ansicht verborgen sind.
3. Wählen Sie für jedes widersprüchliche Feld die Quelle aus. Wählen Sie im PRISMA BibTeX-Vergleich das vollständige `2009-07-21`-Veröffentlichungsdatum über `2009-7`. Leere Felder können aus dem anderen Datensatz ausgefüllt werden.
4. Lesen Sie **After merging** und seine Anlage, Sammlung und Projekt zählt. Nur dann wählen Sie **Merge references**; **Cancel** lässt die Datensätze getrennt.
5. Öffnen Sie den Überlebenden erneut und überprüfen Sie Metadaten, Links und PDF-Inhalte. Der fusionierte Datensatz erscheint in Trash als **Merged duplicate**.

![Vergleichen Sie die Überlebenden und widersprüchliche Veröffentlichungsdaten](/img/open-science/local-todo-batch/03-merge-bibtex.webp)

Ein PDF mit einem extrahierten Dateinamen anstelle seines Titels darf keine doppelte Gruppe eingeben. Korrigieren Sie den Titel und DOI mit dem Publisher-Record und überprüfen Sie dann die passende Gruppe. Bestätigen Sie nach dem Zusammenführen, dass die beibehaltenen PDF-Öffnungen geöffnet werden und Sammlungs- / Projektassoziationen weiterhin vorhanden sind.

![Der fusionierte Datensatz behält seine PDF und organisatorischen Verbindungen bei](/img/open-science/local-todo-batch/06-merged-attachment-links.webp)


</ToolOperationGroup>

<ToolOperationGroup>
<summary>Wiederherstellen einer versehentlich entfernten Referenz</summary>

### Wiederherstellen einer versehentlich entfernten Referenz {/* #restore-an-accidentally-removed-reference */}

Verwenden Sie die **More actions → Move to Trash** der Zeile. Es verschwindet aus aktiven Bibliotheks-, Projekt- und Sammlungsansichten. Suchen Sie in **Trash** nach Titel oder Bezeichner, öffnen Sie das Zeilenmenü und wählen Sie **Restore**. Wiederherstellen vor dem Bearbeiten, Vorschauen oder Exportieren: Diese Steuerelemente sind in Trash deaktiviert. Öffnen Sie das ursprüngliche Projekt und die ursprünglichen Sammlungen, um die wiederhergestellten Links zu überprüfen. In diesem Beispiel behielt das Wiederherstellen des PRISMA-Datensatzes seinen PDF und alle drei Links bei.

![Wiederherstellen einer Referenz aus dem Trash-Zeilenmenü](/img/open-science/local-todo-batch/07-trash-restore.webp)


</ToolOperationGroup>

<ToolOperationGroup>
<summary>Ein unerwünschtes Duplikat dauerhaft entfernen</summary>

### Ein unerwünschtes Duplikat dauerhaft entfernen {/* #permanently-remove-an-unwanted-duplicate */}

Wählen Sie in Papierkorb **More actions → Delete permanently** und lesen Sie die Bestätigung. **Cancel** bewahrt die Zeile. Die Bestätigung entfernt die ausgewählten Referenzen und Metadaten; nicht geteilte angehängte Dateien werden danach bereinigt. Historische Ausgaben werden beibehalten und Suchindizes verfallen separat, so dass dies keine sichere Löschung ist. Exportieren Sie alles, was vor dem Löschen erforderlich ist.

Überprüfen Sie nach dem Löschen, ob der ausgewählte Datensatz den Papierkorb verlassen hat und ob die beibehaltene Referenz mit ihren Anhängen weiterhin geöffnet wird. Das Entfernen eines Sammellinks, das Verschieben eines Datensatzes in den Papierkorb und das dauerhafte Löschen haben unterschiedliche Bereiche.

![Lesen Sie den genauen Permanent-Löschungsumfang](/img/open-science/local-todo-batch/08-reference-delete-scope.webp)


</ToolOperationGroup>

## Änderungen von Anhängen und gleichzeitige Bearbeitungen {/* #attachment-changes-and-concurrent-edits */}

Bevor Sie einen Anhang entfernen, lesen Sie die Löschbestätigung und überprüfen Sie die Datei / Version, auf die Sie abzielen. Verwenden Sie die verfügbare Versionshistorie, um frühere Anhängeversionen zu prüfen. Das Entfernen eines PDF, das Verschieben seines Verweises auf den Papierkorb und das dauerhafte Löschen eines Verweises haben unterschiedliche Bereiche; Einbehaltene Konversationsbeweise können die Bereinigung einschränken.

Wenn ein anderer Client eine Sammlung ändert, während Ihr Editor geöffnet ist, kann ein veraltetes Speichern abgelehnt werden. Öffne die neueste Sammlung, vergleiche die gespeicherten Werte mit deiner beabsichtigten Änderung und versuche es erneut mit diesem Zustand. Ein Aktualisierungs- oder Bereinigungsfehler nach dem Speichern bedeutet nicht automatisch, dass das Speichern fehlgeschlagen ist: Überprüfen Sie den aktuellen Datensatz, bevor Sie die Aktion wiederholen.


Quellen: [Chargeneinfuhr](https://github.com/aipoch/open-science/blob/v0.27.0/src/renderer/src/pages/literature/LiteraturePdfBatchImportDialog.tsx), [Metadaten-Editor](https://github.com/aipoch/open-science/blob/v0.27.0/src/renderer/src/pages/literature/LiteratureMetadataEditor.tsx), [Anhangverlauf/Löschung](https://github.com/aipoch/open-science/commit/f4a82d4a), [Concurrent Edits](https://github.com/aipoch/open-science/commit/dbb9560a).

## Halten Sie PDF Lesenotizen {/* #keep-pdf-reading-notes */}

Öffnen Sie den PDF-Anhang einer Referenz und verwenden Sie **Notes & Annotations** für Anmerkungen, Seitenfragen und Dokumentnotizen. Die gleiche Version der Bibliotheksdatei teilt diese Notizen über Projekte und Sitzungen hinweg. Suchen Sie in der globalen Suche eine Notiz unter **Library** und wählen Sie dann **Show annotation source**, um zum PDF zurückzukehren. Siehe [PDF Anmerkungen und Dokumentnotizen](pdf-notes.md) für Schritte und Exporte.

## Wählen Sie eine geladene Seite für eine Batch-Aktion aus {/* #loaded-page-selection */}

Verwenden Sie das Kontrollkästchen "Alle auswählen" in Bibliothek oder Posteingang, um die in dieser Ansicht bereits geladenen Datensätze auszuwählen. Überprüfen Sie die ausgewählte Anzahl und die sichtbaren Zeilen, bevor Sie eine Batch-Aktion auswählen. Durch Auswählen dieses Kontrollkästchens wird die Auswahl durch die geladenen Zeilen ersetzt; Wenn Sie es löschen, wird die Auswahl gelöscht.

Wenn zusätzliche übereinstimmende Bibliotheksdatensätze vorhanden sind, kann eine separate **Select all matching references**-Aktion die Auswahl über die geladene Seite hinaus erweitern. Überprüfen Sie die gesamten und aktiven Filter, bevor Sie sie verwenden. Die Checkbox der Seite allein tut dies nicht. Verwenden Sie **Clear selection**, um erneut zu starten. Das Auswählen von Datensätzen akzeptiert keine Posteingangskandidaten oder Exportdateien, bis Sie diese Aktion ausgewählt haben.

<p className="example-label"><strong>Praxisbeispiel</strong> Drei PRISMA-Einträge prüfen</p>

1. Öffnen Sie unter **All references** mit **Add → Import references** die Datei <ExampleDownload path="/examples/prisma/reading.ris">reading.ris</ExampleDownload>. Prüfen Sie die drei Einträge und Kennungen vor **Import selected**. Überspringen Sie den Import bei vorhandenen Einträgen.
2. Klicken Sie die erste Zeile an und mit Umschalt die letzte Zeile oder das Kästchen. Strg oder ⌘ schaltet einzelne Zeilen um. Prüfen Sie per Rechtsklick die Anzahl. **Copy** kopiert Titel, DOIs oder formatierte Quellen. **Export** exportiert sie. Esc schließt das Menü und löscht beim zweiten Mal die Auswahl.

   <Screenshot src="/img/open-science/v145/select.webp" alt="Kontextmenü für drei Einträge" width={1440} height={1000} windowBounds={[254, 8, 1172, 581]} href="/docs/img/open-science/v145/select.webp" linkLabel="Kontextmenü für drei Einträge" />

3. Klicken Sie mit der rechten Maustaste auf die drei Einträge und wählen Sie **Find full-text PDF**. Vergleichen Sie Gesamtzahl, zu prüfende, abgeschlossene, übersprungene, ausstehende und fehlgeschlagene Einträge. Hier warten drei Treffer auf Prüfung. Fällt eine Quelle aus, prüfen Sie andere. Öffnen Sie hinzugefügte PDFs. **Retry** wiederholt geeignete Fehlerfälle, **Search again** startet eine neue Suche.

   <Screenshot src="/img/open-science/v145/batch.webp" alt="Drei PDF-Quellen zur Prüfung" width={1440} height={1000} windowBounds={[303, 168, 834, 664]} href="/docs/img/open-science/v145/batch.webp" linkLabel="Drei PDF-Quellen zur Prüfung" />

## Eine fehlgeschlagene Smart-Collection-Charge fortsetzen {/* #smart-collection-retry */}

Wenn eine Smart-Collection-Auswertung bei einem fehlgeschlagenen Batch stoppt, überprüfen Sie dessen Fehler und den verbleibenden Fortschritt, bevor Sie den angebotenen Wiederholungsversuch verwenden. Von v0.37.0 aus wird der fehlgeschlagene Batch wieder aufgenommen, während die abgeschlossene Bewertungsarbeit erhalten bleibt. Behalten Sie den Umfang und die Kriterien für diesen Wiederholungsversuch unverändert bei, dann überprüfen Sie Included, Needs review und Excluded results. Erstellen Sie keine doppelte Sammlung, um eine unterbrochene Auswertung wiederherzustellen.

## Erkunden Sie den Citation Graphen {/* #citation-discovery */}

1. Öffnen Sie ein Papier in **Library**. Wählen Sie unter **Zitationssuche** **Referenzen** oder **Zitiert von** und wechseln Sie dann von **Liste** zu **Citation graph**. Überprüfen Sie den Titel und die Identifikatoren des Originalpapiers.
2. Wählen Sie die Quelle: **Europe PMC**, **OpenCitations · Index v2** oder **OpenCitations · SKG-IF**. Der Standard ist Europe PMC; Abdeckung und verfügbare Beziehungen unterscheiden sich zwischen den Quellen.
3. Verwenden Sie **All**, **Referenzen** oder **Zitiert von**, um das Diagramm zu filtern. Pfeile zeigen von dem zitierten Papier zu dem Papier, das es zitiert. Wählen Sie einen Knoten oder eine Zeile in **Publikationsliste** aus, um die Details zu überprüfen.
4. Wählen Sie **Set as center**, um ein verwandtes Papier zu untersuchen. **Back** verfolgt Ihre Erkundung; **Original paper** kehrt zum Startrekord zurück. Das Ändern des Graphenzentrums ersetzt nicht den Bibliotheksdatensatz.
5. Verwenden Sie **Zum Posteingang hinzufügen** für einen Kandidaten, den Sie behalten möchten, und überprüfen Sie ihn dann im Posteingang, bevor Sie ihn annehmen. Dies speichert einen Kandidatendatensatz, nicht seinen vollständigen Text.

Der Graph stellt geladene Ergebnisse dar, nicht eine vollständige Zitierzählung. Verwenden Sie die angezeigten Quellen- und Abdeckungshinweise, wenn Sie einen leeren oder teilweisen Graphen interpretieren. Wenn ein Lookup nicht verfügbar ist, versuchen Sie es später oder wählen Sie eine andere geeignete Quelle aus. Ein Zitierlink stellt nicht fest, dass ein Papier den Anspruch des anderen unterstützt.

![Erkunden Sie den Citation Graphen](/img/open-science/v1.3.1/citation-graph.webp)

## Einfuhrdateien und ergänzendes Material {/* #supplementary-materials */}

Lassen Sie PDFs oder unterstützte Bibliographiedateien in die Bibliothek fallen und überprüfen Sie die Importergebnisse. Für die unterstützenden Dateien eines Papiers öffnen Sie die Details und wählen **Find supplementary materials**. Überprüfen Sie die Quelle, die Beziehung zum Papier, den Dateinamen und die Lizenz vor dem Herunterladen. Discovery sucht Figshare, DataCite und Europe PMC; ein Quelllink oder eine leere Suche ist kein Beweis dafür, dass jede Ergänzung gefunden wurde.

Folgen Sie dem Download-Fortschritt jedes Attachments. Wählen Sie für ein Archiv die zu extrahierenden Dateien aus. Öffnen Sie den resultierenden Anhang mit der Vorschau des Dateityps; Word-Dateien können ebenfalls in der Vorschau angezeigt werden. Halten Sie den Hauptartikel und die ergänzenden Anhänge getrennt und wiederholen Sie nur fehlgeschlagene Downloads, nachdem Sie überprüft haben, was bereits vorhanden ist.

## Rückzieh- und Korrekturkontrollen {/* #publication-checks */}

1. Öffnen Sie eine Referenz mit einem gültigen DOI. Wählen **More actions → Retractions and corrections**, dann **Check now**. Verwendung **Check again** ein gespeichertes Ergebnis aufzufrischen oder **Retry** Nach einem Fehler.
2. Die Prüfung sendet diesen DOI an Crossref. Lesen Sie Typ, Quelle, Datum und DOI jedes Hinweises und öffnen Sie den Hinweis, bevor Sie über die Verwendung des Artikels entscheiden.
3. Lesen **Last checked** Neben dem gespeicherten Ergebnis. Das erneute Öffnen des Panels zeigt die frühere Beobachtung, keine neue Abfrage.

**No related notices found** bedeutet, dass die Abfrage keine Hinweise lieferte, nicht dass der Artikel unbetroffen ist. Crossref ist nicht vollständig. Die Prüfung ändert weder Metadaten noch Auswahlentscheidungen. Bei einem Fehler das Datum des letzten erfolgreichen Ergebnisses prüfen und später erneut versuchen.

![Gespeichertes Crossref-Ergebnis mit Last checked](/img/open-science/v105/publication-check.webp)

## Verfolgen Sie Ihren Lesefortschritt {/* #reading-status */}

Der Lesestatus ist Ihre eigene Anmerkung. Das Öffnen eines PDFs, das Anfügen oder das Bitten des Agenten, es zu lesen, markiert das Papier nicht als gelesen.

1. In der Bibliothek, verwenden **Customize** um zu zeigen, **Status** Spalte, wenn sie versteckt ist. Wählen Sie den Status einer Zeile oder öffnen Sie die Details der Referenz und ihre **Reading status** Kontrolle.
2. Wählen **Unread**, **Reading** oder **Read**. Datensätze ohne gespeicherten Status beginnen als **Unread**.
3. Wählen Sie für mehrere Papiere die vorgesehenen Zeilen aus und wählen Sie **Set reading status** bei Massenaktionen. Überprüfen Sie die ausgewählte Anzahl; verwenden [Gesamtauswahl](#loaded-page-selection) nur wenn Sie beabsichtigen, Datensätze über die geladene Seite hinaus aufzunehmen.
4. Verwendung **Filters → Reading status** Papiere in der gleichen Phase zu finden. Wenn ein geänderter Datensatz die aktuelle gefilterte Ansicht verlässt, löschen Sie den Filter, um ihn erneut zu finden.

Der Status gilt für die Referenz, einschließlich der Projekt- und Sammlungsansichten. Es ist getrennt von Smart-Sammlung Screening-Entscheidungen und Beweisqualität. Wenn das Speichern fehlschlägt, behalten Sie den vorhandenen Status bei und versuchen Sie es erneut, nachdem Sie den aktuellen Datensatz überprüft haben.

![Die Bibliothek nach Reading status filtern](/img/open-science/v105/reading-filter.webp)

## Einen Artikel über eigene Notizen finden {/* #personal-note-search */}

1. Öffnen Sie in der vollständigen Bibliothekstabelle **Customize** und blenden Sie **Notes** ein.
2. Schreiben Sie eine kurze Erinnerung in die **Notes**-Zelle des Artikels. Drücken Sie **Enter** oder verlassen Sie das Feld, um zu speichern.
3. Geben Sie eine charakteristische Formulierung der Notiz in **Search references** ein. Mit **All references** suchen Sie auch außerhalb der aktuellen Sammlung. Entfernen Sie bei Bedarf andere Filter.

<p className="example-label"><strong>Praxisbeispiel</strong> Einen Artikel für die nächste Laborbesprechung finden</p>

Die Notiz **Discuss at next lab meeting.** macht den PRISMA-2020-Datensatz über **lab meeting** auffindbar, obwohl diese Wörter nicht im Titel stehen. Leeren Sie die Suche, um zur vollständigen Liste zurückzukehren.

![PRISMA-Datensatz über eine gespeicherte persönliche Notiz gefunden](/img/open-science/v106/personal-note-search.webp)

Die Suche umfasst gespeicherte persönliche Bibliotheksnotizen. Sie durchsucht weder das Web noch importiert sie Zotero-Notizen und ersetzt nicht die [Suche in PDF-Anmerkungen](pdf-notes.md).
