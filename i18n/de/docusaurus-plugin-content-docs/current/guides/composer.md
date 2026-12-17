---
title: "Unterhaltungen und wartende Anfragen"
last_update:
  date: '2026-12-17'
---

import Screenshot from '@site/src/components/Screenshot';

# Unterhaltungen und wartende Anfragen {/* #conversations-and-queued-requests */}

Der Composer sendet Anweisungen und Eingabereferenzen zur aktuellen Sitzung und lässt Sie Follow-ups während der Ausführung vorbereiten. **Warteschlange · Nicht gespeichert** bedeutet, dass eine in der Warteschlange stehende Anforderung noch nicht zu einer gespeicherten Transkriptanweisung geworden ist.

## Beginnen Sie mit einer Forschungsidee {/* #research-starters */}

**Find literature**, **Deep paper reading**, **Statistical analysis** und **Scientific plotting** bieten Vorlagen für Forschungsanfragen.

1. Öffnen Sie **New** im richtigen Projekt. Sichern Sie einen benötigten Entwurf: Ein Klick auf eine Aufgabe ersetzt den aktuellen Entwurf.
2. Bewegen Sie den Mauszeiger über eine Aufgabe, um die vollständige Anfrage zu lesen. Beim Verlassen erscheint der Entwurf wieder. Die Vorschau sendet nichts.
3. Klicken Sie zum Einfügen und füllen Sie die markierten Platzhalter. **Tab / Shift+Tab** wechselt zwischen ihnen; auch der übrige Text lässt sich bearbeiten.
4. Hängen Sie die tatsächlichen Daten oder Publikationen an und warten Sie auf den Upload. Passen Sie Frage, Methoden und gewünschte Ausgaben an.
5. Prüfen Sie Modell, Anfrage und Anhänge vor dem Senden. Kontrollieren Sie danach Quellen und Ergebnisdateien.

**Import previous research** ist ein eigener Import für `.science`-Pakete. Vorlagen liefern keine Daten oder Belege.

<Screenshot src="/img/open-science/v141/quick-task.webp" alt="Find-literature-Vorlage mit bearbeitbarem Thema und Zeitraum" width={1440} height={1000} windowBounds={[460, 360, 770, 365]} href="/docs/img/open-science/v141/quick-task.webp" linkLabel="Find-literature-Vorlage mit bearbeitbarem Thema und Zeitraum" />

## Bereiten Sie eine Anfrage mit einem überprüfbaren Ergebnis vor {/* #prepare-a-request-with-a-checkable-outcome */}

Wählen Sie **New** im geplanten Projekt und geben Sie eine Anforderung in **Ask anything** ein. Benennen Sie den Input, den gewünschten Output und etwaige Methodeneinschränkungen. Für ein vollständiges Startbeispiel folgen Sie [Dein erstes Projekt](first-project.md).

| Eingang | Aktion | Prüfung vor dem Versenden |
| --- | --- | --- |
| + → Dateien anhängen | Wählen Sie eine lokale Datei aus und warten Sie auf den Upload | Vorgesehener Chip vorhanden; Keine Übertragung bleibt aktiv |
| Anlagechip | Vorschau der gestaffelten Eingabe | Name und Inhalt entsprechen den beabsichtigten Daten |
| Anhang entfernen | Entfernen des Referenzentwurfs | Löscht die ursprüngliche lokale Datei nicht |
| + → Ihre Dateien | Wählen Sie eine vorhandene Projektdatei aus | Korrektes Artefakt / Version, nicht nur ein ähnlicher Name |
| `@` | Wählen Sie eine Datei / ein Artefakt oder eine verfügbare Literaturreferenz | Wählen Sie einen tatsächlichen Vorschlag, um die Referenz zu binden |
| `/` | Wählen Sie ein verfügbares Skill | Methode ist relevant und Voraussetzungen sind vorhanden |
| `#` | Verweisen Sie auf ein Session Transkript für diese Runde | Verspricht nicht, alle Dateien/Kernel dieser Sitzung einzuschließen |
| + → Sparen als Fertigkeit | [Verwandeln Sie einen abgeschlossenen Branch in ein wiederverwendbares Skill](../skills/create.md) | Abschluss der laufenden Tätigkeit; Überprüfen Sie den Tooltip, wenn er nicht verfügbar ist, und überprüfen Sie das gespeicherte Paket |
| + → Kontext | Überprüfen Sie die aktuelle Kontextnutzung | Neue nicht gesendete Sitzungen können einen deaktivierten Eintrag haben |
| + → Review | Beantragen Sie eine Überprüfung, wenn förderfähige Arbeiten vorhanden sind | Ein Ergebnis und ein kompatibler Überprüfungspfad sind erforderlich |

Lange Klartext-Pasten über 10,000-Zeichen oder 300-Zeilen werden zu verwalteten Anhängen. **Show in text field** stellt diesen Text beim Angebot für den Editor wieder her. Zu Beginn eines leeren Composers durchsucht Up/Down den Verlauf der Eingabeaufforderung; prüfen Sie die wiederhergestellten Anhänge vor dem erneuten Senden.

## Wählen Sie, wie die Arbeit beginnt {/* #select-how-work-begins */}

Der Modellwähler wählt zwischen konfigurierten Modellen. Seine Argumentationsmöglichkeiten hängen vom Modell / Rahmen ab. Änderungen gelten für nachfolgende Anfragen, nicht für einen bereits laufenden Turn. **Agent controls** zeigt Berechtigungsmodus, Auto-Review, Specialist-Auswahl und Delegation; jede eine separate Wirkung hat.

| Sendekontrolle | Verwendung | Ergebnis/Grenze |
| --- | --- | --- |
| Nachricht senden | Idle Session, Ready Request | Speichert eine Benutzernachricht und startet die Ausführung |
| Mehr Sendeoptionen → Planen Sie zuerst | Überprüfung der Schritte vor der Ausführung | Reagieren Sie auf den Plan vor genehmigten Arbeitserlösen |
| Side-Chat | Diskutieren Sie in einem unabhängigen Tab mit eingeschränkten Tools | Neue Entwürfe erben das Gesprächsmodell und den Argumentationsaufwand; Überprüfen Sie die Side Chat-Auswahl vor dem Senden. Siehe [Side Chat](delegation.md) |
| Zweigstelle | Unabhängige Fortsetzung, sofern vorhanden | Überprüfen Sie geerbte Geschichte / Dateien; siehe [Sitzungen](sessions.md) |
| Nachricht zur Warteschlange hinzufügen | Bereiten Sie ein Follow-up während des Laufens vor | Ausstehender Antrag bleibt Nicht gespeichert, bis geliefert |
| Ausführung abbrechen | Stop Current Execution | Warten auf Stornierung; bereits gespeicherte Ergebnisse werden nicht automatisch rückgängig gemacht |

## Entwurf offline diktieren {/* #dictation */}

1. Unter macOS oder Windows x64 setzen Sie den Cursor in den Entwurf oder das Vorlagenfeld und wählen **Voice input** neben **Send**. Laden Sie einmalig die Spracherkennung und das Basismodell für Mandarin, Englisch, Kantonesisch, Japanisch und Koreanisch herunter. Das gemeinsame Modell für Französisch und Spanisch finden Sie unter **Settings → Model → Local capabilities**.
2. Erlauben Sie den Mikrofonzugriff und wählen Sie bei Bedarf **Start dictation**. Sprechen Sie, sobald **Recording…** erscheint. Die Erkennung erfolgt lokal. Prüfen Sie die Vorschau und wählen Sie **Stop dictation** zum Übernehmen oder **Esc** zum Verwerfen. Beides lässt die Nachricht ungesendet.
3. Kehren Sie nach einem Gesprächswechsel zum ursprünglichen Feld zurück. Der Text erscheint an der bisherigen Cursorposition. Falls Sie den Entwurf geändert haben, prüfen Sie ihn vor **Insert dictation**. Kontrollieren Sie vor dem Senden Namen und Zahlen.

### In der lokalen Web-App diktieren {/* #web-dictation */}

1. Melden Sie sich auf dem Rechner mit Open-Science in der lokalen Web-App an. Wählen Sie **Voice input** neben **Send**. Bei **Enable offline dictation** oder **Update available** prüfen Sie über **Open Settings** den Bereich **Model → Local capabilities**. Die Mikrofontaste startet keinen Modelldownload.

   <Screenshot src="/img/open-science/v144/voice.webp" alt="Open Settings vor der Installation des Sprachmodells" width={1440} height={1000} windowBounds={[452, 500, 782, 304]} href="/docs/img/open-science/v144/voice.webp" linkLabel="Open Settings vor der Installation des Sprachmodells" />

2. Suchen Sie auf einem unterstützten Mac oder Windows-PC **Offline voice input → Install**. Andere Geräte können die Spracherkennung nicht nutzen. Unter Linux fehlt die Mikrofontaste.

   <Screenshot src="/img/open-science/v144/speech.webp" alt="Offline-Spracheingabe unter Local capabilities" width={1440} height={1000} windowBounds={[445, 602, 744, 231]} href="/docs/img/open-science/v144/speech.webp" linkLabel="Offline-Spracheingabe unter Local capabilities" />

3. Wählen Sie bei bereitem Modell erneut **Voice input** und erlauben Sie das Mikrofon in den Website-Einstellungen. Der Ton bleibt lokal. **Stop dictation** oder ein Gesprächswechsel beendet die Aufnahme und fügt Text in den ursprünglichen Entwurf ein. **Cancel** oder **Esc** verwirft die Aufnahme. Prüfen Sie den Text vor **Send**.

## Verfeinern eines Frageentwurfs {/* #optimize-question */}

In einem Projekt schreiben Sie einen Entwurf in **Ask anything**, dann auswählen **Optimize question** Neben den Agentenkontrollen. Ein konfiguriertes, verfügbares Modell ist erforderlich. Die Aktion verwendet das Aufgabenmodell unter **Settings → Model → Conversation models → Prompt optimization**; **Same as main model** folgt Main.

1. Behalten Sie die Forschungsfrage, die tatsächlichen Inputs und wichtige Einschränkungen im Entwurf. Klicken **Optimize question** zu starten; Tippen allein ruft keine Optimierung auf.
2. Warten Sie auf den neu geschriebenen Entwurf. Verwendung **Cancel optimization** zu stoppen. Wenn Sie den Entwurf ändern, während die Anforderung ausgeführt wird, wird das verspätete Ergebnis nicht auf Ihre Bearbeitungen angewendet.
3. Lesen Sie das Ergebnis vor dem Senden. Überprüfen Sie Nummern, Identifikatoren, Umfang und alle neu vorgeschlagenen Anforderungen. Der neu geschriebene text ersetzt den entwurf; es wurde nicht als konversationsnachricht gesendet.
4. Wählen **Undo optimization** um den ursprünglichen Entwurf wiederherzustellen oder das Ergebnis selbst zu bearbeiten. Die manuelle Bearbeitung beendet die einstufige Undo-Chance. Entfernte eingefügte Textanhänge können als Inline-Text und nicht als fehlende Anhanglinks wiederhergestellt werden.
5. Wählen **Send message** Nur wenn die Frage fertig ist. Wenn die Optimierung fehlschlägt, behalten Sie den ursprünglichen Entwurf bei, überprüfen Sie das ausgewählte Modell und versuchen Sie es gegebenenfalls erneut.

<p className="example-label"><strong>Bearbeitetes Beispiel</strong> Halten Sie eine Lehrfrage in ihren Beweisen</p>

Mit der Auswahl des Codex wurde dieser Entwurf verfeinert, wobei alle fünf Werte und der hypothetische Umfang beibehalten wurden:

```text
Explain the mean and median of 2, 4, 6, 8, 10 for a hypothetical
teaching example. Why can we not generalize to a population?
Keep it concise.
```

Der überarbeitete Entwurf fordert ausdrücklich Einschränkungen ohne erfundene Teilnehmer, Messungen oder Zitate. **Undo optimization** stellt die ursprüngliche Frage wieder her. Das Beispiel [Projektvorlage](projects.md#optimization-template) liefert diese Einschränkungen; die Optimierung überprüft die eventuelle Antwort nicht.

![Eine verfeinerte englische Frage im Composer mit Undo Optimierung verfügbar](/img/open-science/v121/optimized-question.webp)

## Senden Sie präzises Feedback {/* #send-precise-feedback */}

<p className="example-label"><strong>Beispiel</strong> Eingabe- und Ausgabeprüfungen in einem Plan anfordern</p>

Wenn der Plan eine Source-Integrity- oder Output-Prüfung auslässt, fordern Sie ihn an, bevor Sie ihn genehmigen. Passen Sie die Ausgabeanforderungen unten an Ihre Aufgabe an:

```text
Add an explicit before/after SHA-256 check and reopen all three saved
outputs. Use compact sample labels in the plot, and include their exact
original column-name mapping in the CSV/report.
```

Dies wurde über **Respond to Plan → Send Plan feedback** eingereicht, gefolgt von der Genehmigung des überarbeiteten Plans. Es war keine Demonstration der Schlangenlieferung. Siehe [Planung](planning.md) für die tatsächlichen Steuerelemente und Screenshots.

Verwenden Sie für eine laufende Aufgabe die Warteschlange, wenn Sie die nächste Anweisung ändern müssen. Geben Sie an, was sich ändert und was noch erforderlich ist. Eine Nachrichtenaktualisierung autorisiert nicht selbst eine neu angeforderte Paketinstallation oder einen breiteren Dateizugriff.

## Verwalten der Warteschlange einer laufenden Aufgabe {/* #manage-a-running-tasks-queue */}

1. Geben Sie das Follow-up in Ask anything ein, während der Lauf aktiv ist.
2. Wählen Sie **Add message to queue** und erweitern Sie dann die Anzahl, um den ausstehenden Text zu lesen.
3. Verwenden Sie **Edit queued message**, um es zurück in den Composer zu bringen. Bewahren Sie einen vorhandenen Entwurf zuerst auf, wenn die App fragt.
4. **Remove queued message** entfernt das ausstehende Element, keine bereits gelieferte Anweisung.
5. Ziehen Sie den Reorder Handle. Für die Tastatur-Neuordnung, konzentrieren Sie es, drücken Sie **Raum**, um das Element zu holen, **Auf/Abwärts**, um es zu verschieben, dann **Raum**, um es fallen zu lassen.
6. **Send now** fordert die Lieferung über den unterstützten Follow-up-Pfad des Frameworks.
7. Prüfen Sie, ob die Antwort die Korrektur berücksichtigt.

Lesen Sie **Sending…**, **Stopping…** oder **Queued Nachricht wird nach dem aktuellen Laufende gesendet**. Einige Rahmenstaaten verschieben die Lieferung. **Nicht gerettet** bedeutet, dass der Text noch keine dauerhafte Transkriptionsnachricht ist; Bewahren Sie wichtigen anhängigen Text vor dem Schließen / Neuladen auf. Eine Branch-Warnung bedeutet, dass die Warteschlange zu einem anderen Nachrichtenpfad gehört. Beheben Sie einen Sendefehler für das vorhandene Element, bevor Sie Duplikate hinzufügen.

### Anweisung vor dem nächsten Werkzeugaufruf korrigieren {/* #send-now */}

Wählen Sie beim integrierten Agent in der Warteschlange **Send now**. Die Korrektur geht noch ausstehenden Werkzeugaufrufen vor. Bereits ausgeführte Aktionen bleiben bestehen. Nach der Bestätigung erscheint eine eigene Nachricht. Bei bestätigter Nichtzustellung wartet sie auf die nächste Runde. Kopieren Sie bei unklarem Status den Text und prüfen Sie vor dem Löschen oder erneuten Senden den Verlauf.

<p className="example-label"><strong>Praxisbeispiel</strong> Letzten Messwert korrigieren</p>

Fragen Sie nach Mittelwert und Median von 2, 4, 6, 8, 12. Stellen Sie während der Berechnung die Korrektur von 12 auf 30 in die Warteschlange und wählen Sie **Send now**. Der Mittelwert steigt von 6,4 auf 10, der Median bleibt 6. Geben Sie die korrigierten Eingaben mit dem Ergebnis weiter.

<Screenshot src="/img/open-science/v142/queued.webp" alt="Korrektur in der Warteschlange mit Send now" width={1440} height={1000} windowBounds={[389, 793, 891, 195]} href="/docs/img/open-science/v142/queued.webp" linkLabel="Korrektur in der Warteschlange mit Send now" />

<Screenshot src="/img/open-science/v142/ack.webp" alt="Korrektur während der Ausführung" width={1440} height={1000} windowBounds={[400, 84, 862, 228]} href="/docs/img/open-science/v142/ack.webp" linkLabel="Korrektur während der Ausführung" />

### Entwurf wiederherstellen oder erneut versuchen {/* #retry-turn */}

Bei langsamem Speichern bleibt die Nachricht ausstehend. Warten Sie auf die Bestätigung, um doppelte Nachrichten zu vermeiden. Mit **Stop** können Sie eine noch in Vorbereitung befindliche Nachricht zurückholen. Prüfen Sie bei **Message not sent** Text und Anhänge. Sehen Sie bei **Message delivery unconfirmed** zuerst im Verlauf nach, um Doppelungen zu vermeiden.

Beheben Sie beim letzten fehlgeschlagenen Schritt die Ursache und prüfen Sie bereits erstellte Dateien und Aktionen. **Retry** verwendet dieselbe Nachricht in derselben Runde und erhält Ausgaben, Fehlerdetails, Entwurf und Anhänge. Für einen geänderten Auftrag [bearbeiten Sie die Nachricht](sessions.md).

Vorschau, **Retry** und erneutes Senden nach Bearbeitung nutzen die ursprüngliche Version. Hängen Sie die neue Version an eine neue Nachricht an.

### Bearbeiten und Neubestellen von Follow-ups, während ein Bericht geschrieben wird {/* #edit-and-reorder-follow-ups-while-a-report-is-being-written */}

Um mehrere in der Warteschlange stehende Nachrichten zu überarbeiten, bearbeiten Sie die beabsichtigte Anforderung, passen Sie ihre Reihenfolge an und entfernen Sie dann jede Anforderung, die Sie nicht mehr benötigen:

1. Wählen Sie **Edit queued message** neben dem beabsichtigten Element. Es bewegt sich in den Komponisten und verlässt vorübergehend die Warteschlange.
2. Überarbeiten Sie den Text und wählen Sie **Add message to queue**. Überprüfen Sie erneut seine Position; Eine bearbeitete Anfrage kann am Ende zurückkehren.
3. Um die Anforderung früher zu verschieben, fokussieren Sie den **Nachricht in der Warteschlange reordern**-Handle, drücken Sie **Raum**, verwenden Sie die Pfeiltasten und drücken Sie dann erneut **Raum**.
4. Verwenden Sie **Remove queued message** neben einer Erinnerung oder Anweisung, die Sie nicht mehr benötigen.
5. Überprüfen Sie nach der Lieferung das gespeicherte Transkript auf den endgültigen Text und die endgültige Bestellung. Entfernte Anfragen sollten nicht als gelieferte Anweisungen erscheinen.

![Die beiden verbleibenden Anfragen nach Bearbeitung und Neubestellung](/img/open-science/local-todo-batch/14-queue-reordered.webp)

Prüfen Sie, ob die gelieferten Antworten dem bearbeiteten Inhalt und der Bestellung folgen. Elemente mit der Bezeichnung **Nicht gerettet** haben das gespeicherte Transkript nicht eingegeben; Kopieren Sie wichtigen nicht gesendeten Text vor dem Schließen oder Neustarten.

**Exit queued editing** beendet den Queue-Editing-Modus und lässt den Text im Composer. Beim Bearbeiten wird das Originalelement aus der Warteschlange entfernt, so dass das Beenden es nicht zurücksetzt. Um es zu behalten, überprüfen Sie den Entwurf und fügen Sie ihn erneut in die Warteschlange hinzu; Um es zu verwerfen, löschen Sie den Entwurf.

### Anlagen beim Bearbeiten aufbewahren {/* #preserve-attachments-when-editing */}

Wenn eine in der Warteschlange stehende Anforderung eine Datei enthält, bestätigen Sie, dass der Anlagechip immer noch vorhanden ist, wenn Sie den Editor erneut öffnen. Ändern Sie die Anweisungen und wählen Sie dann **Add message to queue**. Vergleichen Sie nach der Lieferung die in der gespeicherten Benutzernachricht angezeigte Datei mit der beabsichtigten Eingabe. Fragen Sie nach einer Dateiprüfsumme, wenn die genaue Dateiidentität wichtig ist.

![Die bearbeitete Anlageanforderung, die mit ihrer Datei und Prüfsumme geliefert wird](/img/open-science/sept11-completion/queue-result.webp)

### Ein Warteschlangen-Anhang wird nicht verfügbar {/* #a-queued-attachment-becomes-unavailable */}

Wenn eine bearbeitete Nachricht in der Warteschlange mit **Die verwaltete Datei oder ihre Sitzung wird gelöscht.** endet, überprüfen Sie die Anhängechips und die Originaldatei in Dateien. Bewahren Sie den Anforderungstext auf, fügen Sie die aktuelle Datei in einer neuen gewöhnlichen Nachricht erneut an und versuchen Sie es erneut. Vermeiden Sie wiederholt das Senden der gleichen veralteten Anhangreferenz. Bewahren Sie den Fehler und die Dateiidentität für einen Diagnosebericht auf, wenn der neue Anhang ebenfalls fehlschlägt.

## Leseaktivität und Abschluss {/* #read-activity-and-completion */}

Erweitern Sie eine Werkzeugkarte, um ihre Argumente, ihren Code und ihre Ausgabe zu überprüfen. Öffnen Sie nach Abschluss jedes angeforderte Ergebnis. Wenn ein Schritt fehlgeschlagen ist, verwenden Sie den ersten Fehler, um die Wiederherstellungsaktion in [Fehlerbehebung](troubleshooting.md) auszuwählen.

**Show more** erweitert eine lange Benutzeranfrage. **Copy message** und Code Copy-Steuerelemente kopieren ihren jeweiligen Inhalt. **Scroll to end** kehrt zum letzten Ereignis zurück; Die desktop-runmarks-schiene springt in einem langen gespräch zwischen den anweisungen. Durch Bearbeiten einer früheren Benutzernachricht wird eine Überarbeitung erstellt; Verwenden Sie [Sitzungen](sessions.md), um den ausgewählten Pfad zu verstehen.

| Problem | Nächste Prüfung |
| --- | --- |
| Absenden von Behinderten | Leerer Text, unvollständiger Upload oder nicht verfügbarer Sitzungszustand |
| Queue Edit abgelehnt | Bestehender Composer-Entwurf muss erhalten/geräumt werden |
| Originalanalyse geht weiter | Update-Lieferung im Vergleich zum aufgeschobenen Zustand bestätigen |
| Aufgabe wartet nach der Plangenehmigung | Eine separate Tool-Berechtigung kann noch ausstehen |
| Modell sagt Fertig, aber ein Werkzeug ist fehlgeschlagen | Überprüfen Sie den ersten Fehler und die tatsächlich gespeicherten Artefakte vor der Annahme |

## Kopieren, Herunterladen oder Vergrößern einer Antworttabelle {/* #copy-download-or-enlarge-an-answer-table */}

Bewegen oder fokussieren Sie die Antworttabelle, um **Kopiertabelle** (Markdown, CSV oder TSV), **Downloadtabelle** (CSV oder Markdown) und **Vollbild anzeigen** anzuzeigen. Wählen Sie das erforderliche Format, bestätigen Sie das Ziel und öffnen Sie die Datei erneut, um Zeilen und Kopfzeilen zu überprüfen. Diese Aktionen exportieren eine bestehende Antwort; Sie führen kein Connector erneut aus oder erstellen eine verwaltete Artefaktversion.

![Die zurückgegebene Metadatentabelle in ihrer Vollbildansicht](/img/open-science/guides-walkthrough/60-response-table.webp)

Verwenden Sie [Hintergrundaufgaben](notebook.md#background-tasks-and-result-delivery) für lang laufende Arbeiten, um den spezifischen Lauf zu öffnen oder abzubrechen. Ein Warteschlangen-Follow-up ist eine ausstehende Anweisung; eine Hintergrundaufgabe ist bereits zugelassene Arbeit. Durch das Schließen der Aufgabenliste wird die Ausführung nicht gestoppt.

Quellen: [Warteschlangenkontrollen](https://github.com/aipoch/open-science/blob/v0.26.0/src/renderer/src/pages/workspace/ComposerMessageQueue.tsx), [Zustellungskontrolle](https://github.com/aipoch/open-science/blob/v0.26.0/src/renderer/src/pages/workspace/workspace-message-queue-controller.ts).

## Dateien in ein Gespräch ablegen {/* #conversation-drop */}

Ziehen Sie normale Dateien zum Anhängen in die Unterhaltung. Die Nachricht wird dabei nicht gesendet. Zum [Paketimport](research-packages.md#import-and-inspect-a-package) ziehen oder kopieren Sie eine einzelne `.science`-Datei ohne weitere Anhänge hinein.

Prüfen Sie nach dem Hochladen die Reihenfolge der Dateien. Das Modell erhält geordnete Verweise auf die angehängten Versionen. Hängen Sie nach Änderungen die neue Version an und geben Sie an, welche gelten soll. Unterstützte Bilder gehen direkt an das Bildmodell. Bei einem Hinweis auf ein unlesbares Bild bleiben die übrigen Dateien nutzbar. Ersetzen Sie das Bild vor der Analyse.

## Erwähnen Sie eine Datei, indem Sie sie ziehen {/* #drag-file-mention */}

Ziehen Sie eine Dateikarte aus **Files** oder den Dateikopf des offenen Artefakts in den Composer. Bestätigen Sie, dass der Entwurf eine Erwähnung für die beabsichtigte Datei enthält, fügen Sie Ihre Frage hinzu und senden Sie dann. Dropping fügt Kontext in den Entwurf ein; Es wird keine Anfrage gestartet. In einem neuen Gespräch kann das Dateifeld auch eine Erwähnung liefern. Überprüfen Sie das ausgewählte Projekt und die Datei vor dem Senden.

## Beantworten Sie eine Klarstellungsfrage {/* #clarification-questions */}

Lesen Sie das Etikett zu jeder Frage: **Single select** erlaubt eine Option; **Multi select** erlaubt mehrere. Wählen Sie die Auswahlmöglichkeiten, die diese Frage beantworten. Längere Optionslisten scrollen innerhalb der Karte. Erweitern Sie nach dem Einreichen eine frühere Antwort, um die vollständige Frage-, Antwort- und Optionsliste zu überprüfen.

Verwenden Sie **Geben Sie Ihre eigene Antwort ein** für eine andere Antwort, **Agent entscheiden lassen**, um diese Option zu delegieren, oder **Skip**, um sie unbeantwortet zu lassen. Eine typisierte Antwort ersetzt die Optionsauswahl. Verwenden Sie **Weiter** und **Back**, um eine Reihe von Fragen zu überprüfen, dann **Finish**, um sie einzureichen. Durch die bloße Auswahl einer Option wird ein Entwurf gespeichert; die Antwort nicht beendet wird. Warten Sie, bis die Karte gelöst ist und die Aufgabe fortgesetzt wird, bevor Sie die gleiche Antwort erneut senden.

Diese Karten verdeutlichen die Forschungsanfrage. Sie gewähren keine Tool-Berechtigungen oder genehmigen einen separaten Plan.

## Behalten Sie einen Entwurf, während Sie einen Block auflösen {/* #draft-recovery */}

Wenn eine in der Warteschlange stehende Nachricht einen Fehler meldet, lesen Sie ihn und verwenden Sie die angebotene Rückgängig-Aktion, bevor Sie sie bearbeiten oder erneut senden. Eine Quit / Reload-Warnung kann bedeuten, dass ein nicht gesendeter Entwurf erhalten bleibt; kehren Sie zum Entwurf zurück oder verwerfen Sie ihn absichtlich. Wenn Sie einen Ordner ablegen, werden Sie nun aufgefordert, Dateien darin auszuwählen: Öffnen Sie den Ordner, wählen Sie die beabsichtigten Dateien aus und warten Sie auf ihre Anhängechips.

Folgen Sie bei einem abgelaufenen Modell oder Connector-Anmeldenachweis der für diesen Dienst gezeigten Wiederherstellungsaktion, kehren Sie dann zur ursprünglichen Konversation zurück und überprüfen Sie ihren Status. Senden Sie nicht die gleiche Anfrage erneut, während die frühere Antwort möglicherweise noch im Gange ist. Artefakt `@` Erwähnungen sind auch in Remote-Web-Konversationen verfügbar; Wählen Sie vor dem Senden die beabsichtigte Datei / Version aus.

## Überspringen Sie eine Klärungsfrage {/* #skip-question */}

Verwendung **Skip** die aktuelle Frage unbeantwortet zu lassen, oder das Menü **Skip all** für die übrigen Fragen. **Let the agent decide** delegiert stattdessen die Wahl; es ist eine andere Antwort. Überprüfen Sie den gespeicherten Antwortverlauf und ob die Konversation wieder aufgenommen wird, bevor Sie nach einem Fehler eine weitere Antwort einreichen.

## Wiederherstellen einer Anforderung aus ihrer Fehlermeldung {/* #request-recovery */}

Lesen Sie den Hinweis neben dem Komponisten und verwenden Sie seine Wiederherstellungsaktion. Anbieterfehler erfordern die Überprüfung des ausgewählten Kontos oder Modells; Umgebungsfehler erfordern die Überprüfung der benannten Laufzeit; Eingabefehler erfordern die Überprüfung des Entwurfs oder der Anlage. Session und interne Fehler haben ihre eigenen Wiederherstellungsaktionen. Bewahren Sie den Entwurf auf und prüfen Sie den aktuellen Zug, bevor Sie ihn erneut senden.

Wenn eine Hintergrundaufgabe noch abgeschlossen ist, kann ein Follow-up in der Warteschlange bleiben. Überprüfen Sie den sichtbaren Zustand, anstatt wiederholt Send zu drücken. Bestätigen Sie nach der Wiederherstellung die neue Anforderung und ihr Ergebnis in der beabsichtigten Sitzung.
