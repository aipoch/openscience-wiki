---
title: ".science-Forschungspakete"
description: "Exportieren Sie eine Sitzung mit ihren Dateien und Beweisen, importieren und inspizieren Sie dann die Forschungsaufzeichnungen in einem anderen Projekt."
last_update:
  date: '2026-12-17'
---

import Screenshot from '@site/src/components/Screenshot';

import ExampleDownload from '@site/src/components/ExampleDownload';

# .science-Forschungspakete {/* #science-research-packages */}

Ein **.science**-Paket enthält Gesprächszweige, Dateien und Belege. Der Import ist schreibgeschützt. Erstellen Sie mit **Fork** am Desktop, lokal im Browser oder per [CLI/MCP](#cli-package-transfer) eine Arbeitskopie.

## Wählen Sie, was zu teilen {/* #choose-what-to-share */}

| Was der Empfänger braucht | Ausfuhr in die Verwendung |
| --- | --- |
| Lesen oder Bearbeiten des Konversationstextes | [Konversation PDF oder Markdown](sessions.md). |
| Verwenden Sie ausgewählte Originaldateien | [Datei-Downloads oder ein Artefakt ZIP](files.md). |
| Überprüfen Sie die Konversation Zweige, Dateien und Beweise zusammen | A `.science` Forschungspaket. |

Ein Paket kann hochgeladenes Forschungsmaterial, Konversationstext und generierte Ergebnisse enthalten. Überprüfen Sie den Inhalt vor dem Teilen. Es handelt sich um eine unabhängige Kopie: Durch das Löschen lokaler Arbeiten werden keine Pakete entfernt, die bereits an andere gesendet wurden.

Side Chat-Konversationen, private [Lesebuchzeichen](bookmarks.md) und deren Notizen sind vom Paket ausgeschlossen. Setzen Sie die Informationen, die der Empfänger benötigt, in einen gespeicherten Bericht oder die Konversation ein, bevor Sie exportieren.

## Überprüfen Sie die Version des Empfängers {/* #package-compatibility */}

Pakete, die von **v0.33.0** exportiert werden, enthalten **RO-Kate 1.1**-Metadaten in `ro-crate-metadata.json`. Es beschreibt den endgültig exportierten Snapshot und ausgewählte unveränderliche Dateien, einschließlich Dateinamen, Medientypen und deren Beziehungen. Re-Export baut diese Referenzen für den neuen Snapshot wieder auf.

Verwenden Sie **v0.33.0 oder ein später kompatibler Reader**, um diese neuen Exporte zu öffnen: Sie deklarieren die erforderliche `ro-crate`-Fähigkeit. Aktualisieren einer älteren Empfangs-App vor dem Import; Das Umbenennen oder Entfernen der Metadaten ist kein Kompatibilitäts-Fix. Bestehende ältere Pakete bleiben ohne Migration lesbar.

Bei Begleitdateien sollte der Empfänger v1.4.4 oder eine kompatible Version verwenden. Das Paket im [Leselistenbeispiel](#package-files) erfordert sowohl `attachment` als auch `ro-crate`.

Verwenden Sie für Ressourcenordner auf beiden Seiten v1.4.4. Der Empfänger braucht Unterstützung für `attachment-resources-v1`. **Files** fasst bis zu 1.000 normale Dateien. Grenzen für Ressourcen und Größe gelten weiterhin.

Diese Metadaten wandern innerhalb des `.science`-Pakets. Es führt keine Berechnungen erneut aus, gewährt keine Anmeldeinformationen oder ersetzt den [Überprüfung der Reproduzierbarkeit einer Artefaktversion](reproducibility.md).

## Exportieren eines Forschungspakets {/* #export-the-session */}

Prüfen Sie vor dem Export oder dem Hochladen eines Team-Beispiels die Anhänge und Webrecherchen. Suchbegriffe, Quellenlinks, Auszüge der Anbieter und abgerufene Webtexte können enthalten sein. Halten Sie die Freigabe bei vertraulichen Daten zurück.

1. Beenden oder beenden Sie die Arbeit in der Sitzung. Öffnen Sie das Menü und wählen Sie **Export → Export Session package**.
2. Überprüfen Sie den Ausfuhrumfang und alle ausgelassenen Inhalte oder Größenbeschränkungen.
3. Bestätigen Sie den Export und speichern Sie die `.science`-Datei im vorgesehenen Ordner.
4. Folgen Sie dem Fortschritt, bis er abgeschlossen ist, und verwenden Sie dann **Show in folder**, um die Datei zu finden.

| Ausfuhroption | Wie man wählt |
| --- | --- |
| Export wesentlicher Inhalte | Bewahren Sie die wesentlichen Datensätze und Literaturmetadaten auf; optionale Literatur PDFs weglassen. |
| Vollständiger Export | Fügen Sie verfügbare Literatur PDFs und die zusätzlichen Inhalte in der Vorschau angezeigt. |
| Inhalte anpassen | Wählen Sie einzelne Literatur PDFs, optionale Dateien und Versionen; erforderliche Nachweise bleiben enthalten. |

Literatur-Metadaten sind immer enthalten. Wenn eine Literatur PDF erforderlich ist, ist **Essential export** nicht verfügbar; Verwenden Sie **Full export** oder **Customize contents** und behalten Sie die erforderliche Datei. Der Exporteur holt die fehlenden Volltexte nicht ab. Überprüfen Sie die aufgeführten PDFs und die Größe, bevor Sie bestätigen; **Full export** entfernt nicht jede Größe oder Inhaltsgrenze.

<p className="example-label"><strong>Praxisbeispiel</strong> Übergeben Sie eine Beispiel-QC-Sitzung</p>

Dieses Beispiel in Open-Science v0.31.1 exportiert eine Sitzung, die das [GSE60450 Proben-QC-Tabelle](../reference/example-data.md) zusammenfasst, es in ein anderes Projekt auf demselben Mac importiert und von einer Fork aus mit **Codex subscription** fortfährt. Beginnen Sie mit der abgeschlossenen Sitzung, die `gse60450-qc-summary.csv` enthält; Die Eingabetabelle allein ist nicht das Forschungspaket.

Wählen Sie **Essential export**, überprüfen Sie den Inhalt und die geschätzte Größe, dann **Export**. Die Vorschau dieser Sitzung schätzte **805.6 KiB**. Warten Sie auf **Package operation completed**, bevor Sie die gespeicherte Datei importieren; Die Größe Ihrer Sitzung wird sich unterscheiden.

![Aktuelle Exportoptionen für QC-Sitzungen und geschätzte Größe](/img/open-science/v0311/package-export.webp)

### Begleitdateien hinzufügen {/* #package-files */}

1. Öffnen Sie im Exportdialog **Attachments → Files**. Wählen Sie **Upload files** oder im Menü **Upload folder**. Trennen Sie Eingaben und Ergebnisse mit **New category** und **Move to category**. Prüfen Sie, welche Dateien übersprungen wurden.
2. Beschreiben Sie in **introduction.md** die Lesereihenfolge in Markdown. Verlinken Sie Dateien mit **@** und prüfen Sie **Preview**. Warten Sie vor der Wahl des Speicherorts, bis die Anhänge gespeichert sind.
3. Filtern Sie nach dem Import im Projekt nach **Science package attachments**. Öffnen Sie eine schreibgeschützte Vorschau oder kopieren Sie die Datei in einen Chat. Anhänge bleiben bei Forks und erneutem Export erhalten.

<p className="example-label"><strong>Praxisbeispiel</strong> PRISMA-Lesereihenfolge weitergeben</p>

Legen Sie die Lesereihenfolge der [zwei PubMed-Treffer](library.md#pubmed-search) als **reading-order.md** unter **Reading notes** ab. Mit **introduction.md** sind es zwei Dateien.

<Screenshot src="/img/open-science/v143/package.webp" alt="Einführung und Datei unter Reading notes vor dem Export" width={1440} height={1000} windowBounds={[220, 100, 1000, 295]} href="/docs/img/open-science/v143/package.webp" linkLabel="Einführung und Datei unter Reading notes vor dem Export" />

<Screenshot src="/img/open-science/v143/readonly.webp" alt="Importierte Anhänge und Vorschau von introduction.md" width={1440} height={1000} windowBounds={[267, 49, 1168, 295]} href="/docs/img/open-science/v143/readonly.webp" linkLabel="Importierte Anhänge und Vorschau von introduction.md" />

### HTML-Einführung hinzufügen {/* #html-introduction */}

Für HTML benötigen Sie v1.4.5 oder eine kompatible Version. Laden Sie bei Bedarf eine lokale HTML-Datei und fügen Sie mit **@** Links oder Bilder aus den Anhängen ein.

<p className="example-label"><strong>Praxisbeispiel</strong> Durch die PRISMA-Leseliste führen</p>

1. Laden Sie <ExampleDownload path="/examples/prisma/core-reading-list.md">core-reading-list.md</ExampleDownload> herunter. Öffnen Sie den Paketexport einer abgeschlossenen Sitzung und fügen Sie die Datei über **Attachments → Files → Upload files** hinzu.
2. Wählen Sie neben dem Namen **html**. Fügen Sie den Code ein, tippen Sie in einer neuen Zeile **@** und wählen Sie **core-reading-list.md**.

   ```html
   <h1>PRISMA handoff</h1>
   <p>Read the 2020 statement first. Compare its checklist with the 2009 version.</p>
   ```

   <Screenshot src="/img/open-science/v145/menu.webp" alt="Anhang in HTML mit @ verlinken" width={1440} height={1000} windowBounds={[221, 100, 998, 338]} href="/docs/img/open-science/v145/menu.webp" linkLabel="Anhang in HTML mit @ verlinken" />

3. Prüfen Sie den Link in **Preview**. Nach dem Speichern wählen Sie **Choose save location…**. Nur das gewählte Format wird exportiert. HTML (UTF-8, maximal 8 MiB) öffnet sich in einer Sandbox. Ältere Versionen benötigen eventuell ein Update.
4. Folgen Sie in der importierten Sitzung dem Link. Die Liste öffnet sich mittig und **Session package guide** markiert sie rechts. Offene Dateien bleiben im bisherigen Bereich aktiv. Prüfen Sie vor der Installation den Ressourcenstatus.

   <Screenshot src="/img/open-science/v145/guide.webp" alt="Importierte Einführung und Paketleitfaden" width={1440} height={1000} windowBounds={[245, 8, 1189, 309]} href="/docs/img/open-science/v145/guide.webp" linkLabel="Importierte Einführung und Paketleitfaden" />

   <Screenshot src="/img/open-science/v145/reading.webp" alt="PRISMA-Liste im mittleren Bereich" width={1440} height={1000} windowBounds={[245, 8, 1189, 458]} href="/docs/img/open-science/v145/reading.webp" linkLabel="PRISMA-Liste im mittleren Bereich" />

Sortieren Sie Kategorien per Ziehen auf bis zu vier Ebenen. **Flatten all files** entfernt die Hierarchie. Prüfen Sie danach die Links. Der Text unter **?** enthält Anhangspfade. Prüfen Sie ihn vor dem Senden.

**Fork** behält Websuchen, Quellen, Auszüge und abgerufene Texte. Der Agent erhält die Anhangsnamen bei jeder Anfrage.

### Ordner für Skills, Connectors oder Spezialisten teilen {/* #resource-folders */}

<p className="example-label"><strong>Praxisbeispiel</strong> Leseliste mit dem Skill weitergeben</p>

Entpacken Sie <ExampleDownload path="/examples/research-workflows/reading-check.zip">reading-check.zip</ExampleDownload> in den Ordner **reading-check** und behalten Sie den Unterordner **templates** bei.

1. Öffnen Sie im Exportdialog **Attachments → Skills**. Wählen Sie über den Pfeil neben **Upload local file** die Option **Upload folder**. Für Spezialisten nehmen Sie **Specialists**.

   <Screenshot src="/img/open-science/v144/folder.webp" alt="Upload folder unter Skills" width={1440} height={1000} windowBounds={[795, 210, 380, 155]} href="/docs/img/open-science/v144/folder.webp" linkLabel="Upload folder unter Skills" />

2. Wählen Sie den Ordner **reading-check** mit **SKILL.md** und **templates/checklist.md**. Warten Sie auf **Folder packaged as reading-check.zip.** und schließen Sie den Export mit gesetztem Häkchen ab.

   <Screenshot src="/img/open-science/v144/attached.webp" alt="Ausgewählter Skill als reading-check.zip verpackt" width={1440} height={1000} windowBounds={[795, 210, 380, 211]} href="/docs/img/open-science/v144/attached.webp" linkLabel="Ausgewählter Skill als reading-check.zip verpackt" />

3. Öffnen Sie nach dem [Gesprächsimport](#import-and-inspect-a-package) **Session package guide → Skills → reading-check**. Klappen Sie **templates** auf und vergleichen Sie die Liste mit **SKILL.md**. Das Öffnen der ZIP zeigt nur die Vorschau.

   <Screenshot src="/img/open-science/v144/archive.webp" alt="Importierte SKILL.md und Checkliste in templates" width={1440} height={1000} windowBounds={[258, 44, 1177, 252]} href="/docs/img/open-science/v144/archive.webp" linkLabel="Importierte SKILL.md und Checkliste in templates" />

Vergleichen Sie in der Desktop-Vorschau unter **Import details** die Inhalte. Prüfen Sie bei **Not imported** vor **Import** die Quelle und bei **Different version installed** lokale Änderungen. Bei **This Skill has been imported** ist kein erneuter Import nötig.

Unter **Connectors** wählen Sie einen Ordner mit genau einer JSON-Vorlage auf oberster Ebene. Prüfen Sie vor der Installation mit **Trust and import** die Serverdefinition. Der Export ersetzt Zugangsdaten durch Platzhalter. Geben Sie die Werte nach dem Import lokal neu ein.

## Import in ein Projekt {/* #import-and-inspect-a-package */}

Wählen Sie unter **New conversation** die Option **Import previous research** oder fügen Sie eine einzelne `.science`-Datei per Drag-and-drop oder Zwischenablage ein. Ist kein Ziel vorgegeben, wählen Sie in **Destination project** ein bestehendes Projekt oder **New project**. Prüfen Sie die Zusammenfassung und bestätigen Sie mit **Import**. Sie können die Fortschrittsanzeige schließen und wieder öffnen, ohne den Import zu unterbrechen.

![Importieren Sie frühere Recherchen auf der leeren Konversationsseite](/img/open-science/v0341/package-entry.webp)

1. Öffnen Sie das Ziel-Projektmenü und wählen Sie **Import Session package…** oder lassen Sie eine `.science`-Datei in dieses Projekt fallen. Durch Öffnen einer zugehörigen Datei werden Sie direkt aufgefordert, das Zielprojekt auszuwählen.
2. Überprüfen Sie die Paketvorschau, den Zielort und den enthaltenen oder weggelassenen Inhalt und bestätigen Sie dann den Import.
3. Warten Sie auf die Fertigstellung und wählen Sie **Open imported Session**.
4. Überprüfen Sie die Konversationszweige und öffnen Sie die Dateien, die für die Übergabe benötigt werden. Überprüfen Sie, ob Sie die Eingaben und Ergebnisse finden können, die für Ihre nächste Aufgabe relevant sind.

Wählen Sie in diesem Beispiel das Zielprojekt **Public Genomics Examples** aus. Die Importvorschau listet **1 Branch, 3 Nachrichten und 13 Dateien** auf. Es heißt auch, dass Kontoanmeldeinformationen, Berechtigungszuschüsse und Anbieterfortsetzungsidentitäten ausgeschlossen sind. Überprüfen Sie diese Details, bevor Sie **Import** auswählen.

![QC-Paketvorschau vor dem Import in das Zielprojekt](/img/open-science/v0311/package-import-preview.webp)

Öffnen Sie die importierte Sitzung und die Zusammenfassung CSV. Der **Imported research history**-Hinweis bestätigt, dass diese Kopie schreibgeschützt ist und keinen Code ausführen oder eine Konversation direkt fortsetzen kann.

![Importierter QC-Record mit geerbter Zusammenfassung und Fork to Continue-Button](/img/open-science/v0311/package-import-readonly.webp)

## Besprechen Sie einen importierten Schritt, ohne den Datensatz zu ändern {/* #linked-discussions */}

Verwendung **Ask about this research** oder eine Wiederholung **Ask about this step** eine Diskussion im Zusammenhang mit dem importierten Elternteil zu beginnen. Überprüfen Sie die beigefügten Beweise und senden Sie Ihre Frage mit einem verfügbaren Modell. Die Child-Diskussion behält die Identität der Eltern, während der importierte Datensatz schreibgeschützt bleibt.

Die Sidebar ordnet importierte Sessions unter **Imported research** und zeigt ihre damit verbundenen Diskussionen. Die archivierung des elternteils behält die beziehung. Das Löschen des Elternteils lässt seine Kindergespräche als gewöhnliche Gespräche; Verlassen Sie sich nicht auf sie als Ersatz für ein vollständiges zurückbehaltenes Quellpaket.

Für eine neue Analyse wählen Sie die prominente **Fork to continue** Maßnahmen. **View replay**, **Ask about this research** und **View-Dateien** für die Überprüfung der empfangenen Aufzeichnung verfügbar bleiben. Eine verknüpfte Diskussion ist keine Gabel und führt ihr Notebook nicht erneut aus.

## Verwenden Sie die erhaltene Forschungsaufzeichnung {/* #use-the-received-research-record */}

1. Wählen Sie **Fork to continue** in der importierten Sitzung oder **Fork** aus dem Sitzungsmenü. Warten Sie auf **Fork completed** und öffnen Sie die neue Sitzung. Code läuft nicht automatisch.
2. Überprüfen Sie die geerbte Zusammenfassung, wählen Sie ein verfügbares Modell aus und bestätigen Sie, dass eine Python-Laufzeit bereit ist. In diesem Beispiel wurde **Codex subscription / gpt-5.6-sol** verwendet. Importierte Anmeldeinformationen und Berechtigungen bieten keine Autorisierung für die empfangende Installation.
3. Senden Sie die folgende Aufforderung. Wenn eine Python-Genehmigung angezeigt wird, prüfen Sie die angeforderte Berechnung und genehmigen Sie, dass sie fortgesetzt wird.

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

4. Öffnen Sie beide neuen Dateien. Dieser Lauf lieferte **12**-Proben, eine Gesamtrohzahl von **269027617** und einen Mittelwert von **22418968.08333333333333333333**. Der Mittelwert fasst die gelieferte QC-Tabelle zusammen; Es ist kein normalisierter Ausdruck oder ein Differenzausdruckergebnis.

![Fork abgeschlossen und die neuen Berechnungsdateien mit Codex erstellt](/img/open-science/v0311/package-continued.webp)

<ExampleDownload path="/examples/v0311/gse60450-qc-summary.csv">Vererbte Zusammenfassung</ExampleDownload> · <ExampleDownload path="/examples/v0311/research-package-continuation.csv">Neue Berechnung</ExampleDownload> · <ExampleDownload path="/examples/v0311/research-package-continuation.md">Berechnungshinweise</ExampleDownload>

Die beiden neuen Dateien werden im Fork gespeichert. Die Zusammenfassungsdateien der ursprünglichen und der importierten Sitzung bleiben unverändert. Siehe [Fork einer bestehenden Sitzung](sessions.md#fork-session). Importierte Nutzung wird nicht zu den lokalen Aktivitätssummen gezählt.

Ein empfangenes Verifizierungsprotokoll beschreibt die vom Absender gelieferten Schecks. Das bedeutet nicht, dass dieser Computer die Prüfungen erneut ausgeführt hat. Lesen Sie die Dateiversion, die Vergleichskriterien und das Ergebnis; Siehe [Reproduzierbarkeit](reproducibility.md), wie diese Prüfungen funktionieren.

## Passen Sie die Übertragungsgeschwindigkeit an und verfolgen Sie den Hintergrundfortschritt {/* #transfer-settings */}

Wählen Sie vor dem Export **Customize contents → Transfer settings**. Während eines Exports oder Imports erweitern Sie **Übertragungsdetails**. Setzen Sie **Limit für Datenträgeraktivität** auf **Auto** für die automatische Anpassung oder wählen Sie ein festes Limit. Niedrigere Grenzwerte reduzieren die Festplattenaktivität und dauern länger. Lesen und Schreiben teilen dieses Limit; Es ist keine Internet-Upload-Geschwindigkeit.

Wählen Sie **Run in background**, um den Vorgang mit dem versteckten Dialog fortzusetzen. Öffnen Sie Details aus dem Hintergrundfortschritt im Fenster erneut, um die aktuelle Datei, den Fortschritt und die Festplattenaktivität zu überprüfen. Warten Sie auf den Abschluss, bevor Sie die exportierte Datei überprüfen oder die importierte Sitzung öffnen.

![Disk-Aktivitätslimit in den Transfereinstellungen des Forschungspakets](/img/open-science/v0333/package-transfer.webp)

## Wenn der Export sensiblen Inhalt kennzeichnet {/* #sensitive-export */}

Wenn der Export bei der Prüfung des sensiblen Inhalts aufhört, erweitern Sie **Nachweis sensibler Inhalte** und prüfen Sie die markierten Dateien. Entfernen Sie Anmeldeinformationen oder privates Material aus der Quelle und starten Sie dann einen neuen Export, wenn sie nicht geteilt werden sollen.

Wenn das gekennzeichnete Material absichtlich Teil einer autorisierten Übergabe ist, bietet der fehlgeschlagene Export **Ich verstehe das Risiko und möchte trotzdem exportieren**, gefolgt von **Trotzdem exportieren**. Dies beinhaltet gekennzeichnete Inhalte **ohne Redaktion**; Es ist kein Datenschutzfilter. Die Bestätigung gehört zu diesem Exportversuch und muss nach einem Fehlschlag erneut ausgewählt werden. Überprüfen Sie das resultierende Paket, bevor Sie es teilen. Verwenden Sie stattdessen [Diagnoseinformationen exportieren](troubleshooting.md#session-diagnostics) zur Fehlerbehebung.

## Abbrechen oder Wiederholen einer Überweisung {/* #cancel-or-retry-a-transfer */}

**Run in background** verbirgt das Fortschrittsfenster, während die Übertragung fortgesetzt wird. Verwenden Sie **Cancel**, um zu stoppen; Das Ausblenden des Fensters storniert die Operation nicht.

Wenn die Bereinigung unvollständig ist, verwenden Sie **Retry cleanup**, bevor Sie es erneut versuchen. Nach einem Fehler ruft **Try again** die gleiche Datei und das gleiche Ziel erneut ab. Wählen Sie ein anderes Paket separat, wenn dies Ihre Absicht ist. Überprüfen Sie den vorhandenen Vorgang, bevor Sie einen zweiten Import starten, und prüfen Sie dann die importierte Sitzung und die Dateien, wenn sie abgeschlossen ist.

## Wiedergabe eines erhaltenen Forschungsprotokolls {/* #replay-import */}

Nachdem der Import abgeschlossen ist, wählen Sie **View replay**, um die aufgezeichneten Schritte zu überprüfen, oder **Discuss**, um in einer beschreibbaren Konversation nach ihnen zu fragen. Die importierte Quelle bleibt schreibgeschützt. Eine Diskussionsreferenz erstellt nicht die ursprüngliche Laufzeit; Verwenden Sie **Fork to continue** für eine Arbeitskopie. Siehe [Session Replay](session-replay.md).

## Import in ein neues Projekt {/* #new-project-import-recovery */}

Wenn eine ältere Version beim Annehmen eines Pakets in den Katalog eines neuen Projekts fehlschlägt, aktualisieren Sie auf v0.37.0 oder höher, prüfen Sie, ob das Ziel bereits vorhanden ist, und verwenden Sie die Wiederherstellungsaktion des Importdialogs, bevor Sie einen anderen Import starten. Überprüfen Sie die resultierende Sitzung und Dateien. Der Fix macht importierte Sitzungen nicht beschreibbar: Verwenden Sie **Fork**, um die Analyse fortzusetzen.

## Importieren eines Pakets von einer Website {/* #browser-import */}

Verwenden Sie eine installierte Desktop-App auf der **derselbe Computer** Als Browser. Die Website muss Open-Science-Pakettransfer anbieten; ein gewöhnlicher Download-Link allein bietet dies nicht an.

1. Wählen Sie auf einer vertrauenswürdigen Paketseite die Open-Science-Import-/Open-Aktion aus. Lassen Sie den Browser die Desktop-App öffnen. Wenn Sie nach lokalem Netzwerkzugang gefragt werden, gewähren Sie diesen nur für die Website, die Sie verwenden möchten.
2. Halten Sie die Seite offen, während die App angezeigt wird **Receiving package…** und **Validating package…**. Eine Website-Belegnachricht bestätigt nur die Lieferung an die App.
3. Überprüfen Sie in der App das Paket, wählen Sie das Zielprojekt aus und bestätigen Sie den Import. Warten Sie auf den Abschluss und öffnen Sie dann die importierte Sitzung.
4. Überprüfen Sie seine Akten und Beweise. Die Forschungsaufzeichnung bleibt schreibgeschützt; Verwendung **Fork to continue** für neue Forschung. Das Bearbeiten des Titels macht die importierte Forschung nicht beschreibbar.

Wenn die Übergabe nicht verfügbar oder blockiert ist, laden Sie die `.science` Datei und verwenden Sie die bestehende Importkontrolle. Sie können es auch auf das Projekt nach Hause legen. Ein normaler Ordner-Drop in den Composer importiert kein Paket. Wenn ein Import einen Teilfehler meldet, überprüfen Sie das Ziel für eine bestehende Sitzung, bevor Sie es erneut versuchen; Erstellen Sie kein anderes Projekt, nur um den gleichen Transfer zu wiederholen.

Für Website-Autoren, die [Browser-Import SDK Guide](https://github.com/aipoch/open-science/blob/v1.0.2/packages/open-science/BROWSER_IMPORT.md) erfordert HTTPS (oder einen Loopback-Entwicklungsursprung), eine Desktop-Handoff-Funktion für den gleichen Computer und ein nicht leeres Paket, das nicht größer als 2 GiB ist. Die lokale Quittung ersetzt niemals die endgültige Importbestätigung des Benutzers.

## Verwenden Sie Pakete aus der CLI oder der lokalen Web-App {/* #local-package-transfer */}

Ab v1.0.5, die authentifizierte **local Web** verwendet die Upload- und Download-Funktionen des Browsers für `.science` Packungen. Remote-Web-Sitzungen erhalten diese Fähigkeit nicht. Die [Website-to-Desktop Handoff](#browser-import) bleibt ein separater Fluss.

### Import, Download und Fork im lokalen Browser {/* #web-package-transfer */}

1. Öffnen Sie den gewünschten lokalen Arbeitsbereich und warten Sie, bis die Quellsitzung inaktiv ist. Wählen Sie im Sitzungsmenü **Export → Export Session package**, legen Sie den Inhalt fest und wählen Sie **Choose save location…**, um das Paket vorzubereiten.
2. Warten Sie, bis das Paket die Vorbereitung abgeschlossen hat. Wählen **Download** Neben dem abgeschlossenen Paketdateinamen speichern Sie ihn dann über den Browser. Ein vorbereitetes Backend-Paket ist noch kein gespeicherter Browser-Download; überprüfen Sie das heruntergeladene `.science` Datei vor dem Teilen.
3. Wählen Sie im neuen Gespräch **Import previous research** und die `.science`-Datei. Prüfen Sie Ziel und Hinweise. Kontrollieren Sie nach **Session imported** den Projektnamen und wählen Sie **Open imported Session**.
4. Prüfen Sie den Import im lokalen Browser und wählen Sie **Fork to continue**. Prüfen Sie nach **Fork completed** die neue Sitzungsnummer und das Modell, bevor Sie fortfahren. Der Eigentümer bleibt gleich, das Original schreibgeschützt. Alternativ steht die lokale [CLI](#cli-package-transfer) bereit.

![Vorbereitetes Forschungspaket mit Download-Schaltfläche](/img/open-science/v105/package-download.webp)

Wenn das Hochladen, Herunterladen oder Importieren fehlschlägt, überprüfen Sie das angezeigte Ergebnis und das Ziel, bevor Sie es erneut versuchen. Behandeln Sie eine empfangene Datei oder einen erfolgreichen Upload nicht als abgeschlossenen Import.

<p className="example-label"><strong>Praxisbeispiel</strong> Werte in der Kopie prüfen</p>

Im [Korrekturbeispiel](composer.md#send-now) endet die Anfrage mit 12, die Antwort verwendet 30. Vergleichen Sie in der Kopie die Reihen 2, 4, 6, 8, 12 und 2, 4, 6, 8, 30 in einer Tabelle. So lässt sich der Mittelwert 10 nachvollziehen.

<Screenshot src="/img/open-science/v142/imported.webp" alt="Fork to continue unter dem Import" width={1440} height={1000} windowBounds={[270, 876, 579, 114]} href="/docs/img/open-science/v142/imported.webp" linkLabel="Fork to continue unter dem Import" />

<Screenshot src="/img/open-science/v142/fork-checked.webp" alt="Vergleich der Mittelwerte 6,4 und 10 in der Kopie" width={1440} height={1000} windowBounds={[406, 131, 862, 291]} href="/docs/img/open-science/v142/fork-checked.webp" linkLabel="Vergleich der Mittelwerte 6,4 und 10 in der Kopie" />

### Verwenden Sie die CLI {/* #cli-package-transfer */}

Starten Sie das gewünschte lokale Profil. Werkzeugaufrufe verwenden einen absoluten Dateipfad; der entfernte Browser erhält keinen Dateisystemimport.

1. Rufen Sie **check_session_import** mit `sourcePath` und gegebenenfalls `expectedProfile` auf. Prüfen Sie `automaticImportReady` und das zurückgegebene Profil. Geprüft werden Fähigkeiten, Dienstbereitschaft und Dateizugriff, **nicht der Archivinhalt**.
2. Nach Zustimmung zu Import und Ziel verwenden Sie **import_session** oder den folgenden Befehl. Automatischer Import benötigt `automatic.profile` aus der Vorprüfung. Bewahren Sie die zurückgegebenen IDs auf.
3. Prüfen Sie den importierten **schreibgeschützten** Verlauf mit **get_session**, **list_artifacts** oder der App, einschließlich Dateien und Auslassungen.
4. Erstellen Sie erst nach Zustimmung zur Fortsetzung einen Fork. Verwenden Sie die neuen IDs innerhalb von `session`; Quell-IDs und `forkOrigin` können auf den ursprünglichen Verlauf verweisen.

```bash
open-science session import /absolute/path/received.science --new-project "Restored session" --non-interactive --json
open-science session fork IMPORTED_SESSION_ID --project PROJECT_ID --json
```

Nach einem Timeout fragen Sie **get_package_operation** mit der ursprünglichen `operationId` oder den Korrelationsdaten ab und prüfen das Ziel vor einem weiteren Import. Eine fehlende Antwort beweist keinen fehlgeschlagenen Speichervorgang.

Paketinhalte erlauben keine Installation, Anmeldung, Codeausführung, Forks, Exporte oder Uploads. Anbieter, Modell, API-Schlüssel und OAuth-Anmeldung werden nicht übertragen. Neue Arbeit verwendet Ihre eigene Modellverbindung.

Exportieren Sie eine inaktive Sitzung mit einem ausdrücklichen `.science`-Ziel:

```bash
open-science session export SESSION_ID --project PROJECT_ID --output ./session.science --json
```

Das Standardzeitlimit beträgt eine Stunde; **--timeout-ms** verlängert es. Prüfen Sie den zurückgegebenen Pfad und die Datei.

Die Werkzeugparameter stehen im [CLI-Vertrag für v1.4.5](https://github.com/aipoch/open-science/blob/v1.4.5/packages/open-science/CLI.md).

## Finden Sie einen Forschungsfall in Sharing Marketplace {/* #use-case-gallery */}

1. Offen **Ressourcenzentrum** von Home oder dem Conversation Workspace, dann öffnen Sie seine Forschungsfallbibliothek. Home bietet auch **Use Case Gallery → Browse all examples**. Ältere Versionen nannten den Fall Browser **Sharing Marktplatz**.
2. Wählen Sie eine Kategorie aus und geben Sie ein Keyword in das Suchfeld ein. Löschen Sie das Keyword oder kehren Sie zu allen Kategorien zurück, wenn die Ergebnisliste zu eng ist.
3. Öffnen Sie einen Fall, um seine Beschreibung zu lesen und die verfügbare Paketaktion zu überprüfen. Überprüfen Sie das Thema, die Eingaben und die beabsichtigten Ausgaben, bevor Sie es herunterladen oder importieren.
4. Verwenden Sie die in den Falldetails angebotene Paketaktion. Verfolgen Sie den Vorbereitungs-, Download- und Verifizierungsfortschritt; Verwendung **Cancel** einen unerwünschten Transfer zu stoppen. Heruntergeladene Bytes sind noch kein importiertes Projekt.
5. Überprüfen Sie das Einfuhrziel und bestätigen Sie es. Öffnen Sie die resultierende Forschungsaufzeichnung, inspizieren Sie ihre Dateien und verwenden Sie **Fork to continue** in der Desktop-App, wenn Sie Ihre eigene Analyse ausführen möchten.

![Keyword search and category filters in the research-case marketplace](/img/open-science/v107/marketplace-search.webp)

**Back to Project** oder **Back to Home** kehrt zu Ihrem Workspace zurück. Die Rückkehr zum Markt behält seinen Browserzustand bei, einschließlich Filter und Scroll-Position. Forschungsfälle unterscheiden sich von den [Geschicklichkeitsmarkt](../skills/marketplace.md): a `.science` Paket führt eine aufgezeichnete Forschungssitzung; eine Fertigkeit liefert wiederverwendbare Anweisungen.

Wenn ein Paket auf ein Ziel wartet, **Continue** öffnet den Import-Dialog erneut. Überprüfen Sie eine vorhandene Übertragung, bevor Sie eine andere starten. Die Download-Verifizierung überprüft die Übertragung, nicht die wissenschaftlichen Schlussfolgerungen des Falles, und liefert keine Modellnachweise.

## Exportieren Sie eine lange Geschichte mit wiederholten Berechnungen {/* #compact-evidence */}

Notebook und Compute verwenden identische Evidenzinhalte im Forschungspaket wieder, während verifizierte Digests beibehalten und Referenzen ausgeführt werden. Dies reduziert wiederholte Bytes, wenn eine lange Sitzung die gleichen Dateien viele Male verwendet; der erste Export kann auch Beweise aus älteren Datensätzen vorbereiten.

Exportieren Sie durch den normalen Session-Paketfluss und warten Sie auf den Abschluss. Importieren Sie das Ergebnis in ein separates Projekt und prüfen Sie die gespeicherten Runs und Dateien. Ein kleineres Archiv beweist nicht, dass jede erforderliche Datei vorhanden ist, und ein erfolgreicher Import ist keine computergestützte Wiederholung. Verwendung [Reproduzierbarkeitsprüfungen](reproducibility.md) Wenn Sie die Ausführung erneut testen müssen.


## Überprüfen Sie einen unterbrochenen Import {/* #import-recovery */}

Wenn ein Import storniert wird, behandeln Sie ihn nicht als abgeschlossen. Wenn ein Timeout das Ergebnis unbestätigt lässt, suchen Sie nach dem Zielprojekt und der importierten Sitzung, bevor Sie einen weiteren Import starten. Öffnen Sie jede resultierende Sitzung und überprüfen Sie ihre Dateien. Wählen Sie für ein fehlendes oder ungültiges Paket die intakte `.science`-Datei aus und behalten Sie die angezeigte Fehler- oder Korrelationskennung bei, wenn Sie Hilfe anfordern. Importieren Sie nicht wiederholt dasselbe Paket, ohne zu prüfen, ob bereits ein vorheriger Versuch die Sitzung erstellt hat.

## Team-Beispiele teilen und importieren {/* #organization-cases */}

[Melden Sie sich bei Team an](providers.md#lab-account). Prüfen Sie Ihre Organisation. Wählen Sie im **Anwendungsfälle** der Startseite **Team** aus. Suchen Sie nach dem Fallnamen oder seinem achtstelligen Share-Code. Öffnen Sie den Fall, prüfen Sie den Autor, die Paketzusammenfassung, enthaltene Dateien und Auslassungen, wählen Sie dann **Importieren** und überprüfen Sie das Zielprojekt. Warten Sie, bis der Import abgeschlossen ist, bevor Sie den empfangenen Datensatz öffnen; Verwenden Sie **Fork to continue** für neue Analysen.

Um Ihre eigene Sitzung zu teilen, öffnen Sie den Exportdialog des Forschungspakets und überprüfen Sie die ausgewählten Inhalte. Wählen Sie **Export and upload**, geben Sie **Case name** und **Description** ein, dann **Confirm and upload**. Dies sendet das ausgewählte Paket direkt an den konfigurierten Team-Server für Ihre Organisation. Warten Sie auf **Session package uploaded**, bevor Sie seinen **Share code** kopieren. Überprüfen Sie das Paket auf Material, das Sie nicht teilen sollten, bevor Sie es bestätigen; Die Anmeldung allein lädt keine Sitzung hoch.

## Wiederherstellen eines Home Page Case Download {/* #case-download-recovery */}

Lesen Sie den spezifischen Fehler, bevor Sie **Use Cases → Import** erneut versuchen. Für ein fehlendes Manifest oder ein nicht verfügbares Paket ist ein gültiges Quellpaket erforderlich; Wiederholte Downloads erzeugen keinen. Für einen Timeout-, Netzwerk- oder Serverfehler überprüfen Sie die Verbindung und versuchen Sie es später erneut. Ein Verifizierungsfehler erfordert ein neues offizielles Paket. Bei Festplatten-Full- oder Speicherfehlern überprüfen Sie den freien Speicherplatz und den Zugriff auf das angezeigte Ziel.

Überprüfen Sie nach einem unterbrochenen Import die Projektliste, bevor Sie erneut importieren. Öffnen Sie die empfangene Sitzung und ihre Dateien nach Abschluss. Warten Sie bei einem Exportfehler, bis Notebook-Reads oder andere benannte Arbeiten erledigt sind, und wiederholen Sie dann den Export; Eine Teildatei ist kein abgeschlossenes Forschungspaket.

Ab v1.3.5 liegen temporäre Paketdateien unter dem konfigurierten Datenverzeichnis. Prüfen Sie vor großen Übertragungen den freien Platz auf diesem Datenträger und am Exportziel. Freier Platz nur auf dem Systemlaufwerk reicht möglicherweise nicht.

Während ein anderer Fall importiert wird, liest die Schaltfläche **Importing another case** und der ursprüngliche Import behält seinen Fortschrittsindikator, kehrt zu diesem Import zurück und überprüft sein Ergebnis, bevor er einen anderen startet.
