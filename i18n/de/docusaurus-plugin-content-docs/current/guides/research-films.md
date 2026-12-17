---
title: "Erstellen und Teilen eines Forschungsfilms"
last_update:
  date: '2026-12-17'
---

import Screenshot from '@site/src/components/Screenshot';

# Erstellen und Teilen eines Forschungsfilms

Open-Science erstellt einen Film aus einer Momentaufnahme des abgeschlossenen Gesprächs. Das Modell schreibt das Skript, ohne die Analyse zu wiederholen oder Ergebnisse zu bestätigen. Standard ist die lokale englische Stimme. Externe Stimmen sind möglich.

## Bereiten Sie die Sitzung und Erzählung vor {/* #prepare-film */}

1. Verwenden Sie die Desktop-App oder die authentifizierte lokale Web-App und öffnen Sie die Sitzung und den Zweig, den Sie präsentieren möchten. Beenden Sie zuerst die aktuelle Antwort. Eine leere Sitzung oder eine, die noch auf eine Antwort wartet, kann keinen Film generieren.
2. Überprüfen Sie die aufgezeichneten Eingaben, Ergebnisse und Einschränkungen. Entfernen Sie empfindliches Material aus der Quelle, die Sie teilen möchten, bevor Sie beginnen; Überprüfen Sie den generierten Film separat, bevor Sie ihn verteilen.
3. In **Settings → Model**Bestätigen Sie ein kompatibles Hauptmodell und Arbeitsanmeldeinformationen. Ein bestehendes Codex-Abonnement kann mit der Codex-Laufzeit ausgewählt bleiben.
4. Für **Local Kokoro · English** wählen Sie **Local capabilities → Research narration → Install** und warten auf **Installed** oder nutzen im Filmdialog **Install and generate**.

Jeder Zweig speichert seinen Film. Prüfen Sie den Zweig und lassen Sie den Rechner laufen. Das Skript verbraucht Modell-Tokens.

## Sprache und Stimme auswählen {/* #speech-services */}

1. Öffnen Sie **Settings → Model → Conversation models**. Klappen Sie unter **Scenario models** den Eintrag **Text to speech** auf. Behalten Sie die lokale Stimme oder öffnen Sie **Speech services → Add speech service**.

   <Screenshot src="/img/open-science/v145/scenario.webp" alt="Sprachauswahl unter Scenario models" width={1440} height={1000} windowBounds={[437, 154, 762, 685]} href="/docs/img/open-science/v145/scenario.webp" linkLabel="Sprachauswahl unter Scenario models" />

2. Benennen Sie den Audio-Speech/WAV-Dienst. Tragen Sie die HTTPS-Basis-URL ohne `/audio/speech`, Zugangsdaten und Abfrageparameter ein. Geben Sie den API-Schlüssel separat an. Nur Loopback erlaubt HTTP und einen leeren Schlüssel. Weiterleitungen sind gesperrt.

   <Screenshot src="/img/open-science/v145/config.webp" alt="Sprachdienst, Modell, Stimm-ID und Sprache" width={1440} height={1000} windowBounds={[437, 154, 762, 690]} href="/docs/img/open-science/v145/config.webp" linkLabel="Sprachdienst, Modell, Stimm-ID und Sprache" />

3. Geben Sie **Model ID**, **Voice ID** und **Voice language** an. **Test voice** sendet einen Probetext. Nach **Save** wählen Sie die Stimme unter **Text to speech**. Alle drei Modi übertragen bei neuen Filmen den Sprechertext an den Dienst. Kosten sind möglich. Vorhandene Filme behalten ihren Ton.

## Generieren und Watch {/* #generate-film */}

1. Öffnen Sie **Session actions → Generate research film**. In der Wiederholung ist die gleiche Aktion unter **Mehr Maßnahmen** verfügbar.
2. Wählen Sie **Film mode → Research explanation** für die Frage, Methoden und Ergebnisse, **Operation replay** für Konversationsaktionen oder **Scene video** für eine vorbereitete 3D-Szene. Lesen Sie die Erklärung zur Modellnutzung, lösen Sie die aufgeführten Voraussetzungen und wählen Sie dann **Start generation**. Bereiten Sie die Szene zuerst für [Szenenvideo](#scene-video) vor.
3. Folgen Sie den Phasen des Schreibens und der Mediengeneration. Sie können den Dialog schließen, während die Generation fortgesetzt wird, und dann **View generation progress** wieder öffnen. **Cancel** stoppt den Filmjob, nicht das Ausgangsgespräch.
4. Wenn **Research film ready** erscheint, prüfen Sie den Titel und die Dauer und wählen Sie dann **Play research film**.
5. Sehen Sie sich den ganzen Film an. Überprüfen Sie Zahlen, Einheiten, Erklärungen, Visuals, Narration und die angegebenen Grenzen gegenüber der Quellsitzung. Achten Sie besonders darauf, ob hypothetische Beispiele oder vorläufige Ergebnisse noch als solche beschrieben werden.

Prüfen Sie Spalten, Filter, Reihenfolge und Werte. Oben steht die Gesprächssprache, unten die gesprochene Sprache. Bei gleicher Sprache oder unvollständiger Übersetzung bleiben nur die Untertitel zur Tonspur.

<Screenshot src="/img/open-science/v141/film-mode.webp" alt="Modi Research explanation, Operation replay und Scene video" width={1440} height={1000} windowBounds={[360, 140, 720, 411]} href="/docs/img/open-science/v141/film-mode.webp" linkLabel="Modi Research explanation, Operation replay und Scene video" />

<p className="example-label"><strong>Bearbeitetes Beispiel</strong> Erklären Sie ein fünfstelliges Unterrichtsbeispiel</p>

Beginnen Sie ein Gespräch mit Codex und senden Sie:

```text
In English, explain a small hypothetical teaching example: observations
are 2, 4, 6, 8, 10. Compute their mean and median, then explain in no more
than 200 words why this five-number example does not support a claim
about a real population. Do not use tools or create files.
Keep the numerical result explicit.
```

Die ausgefüllte Antwort gibt einen Mittelwert und Median von **6** und erklärt das Fehlen eines definierten Populations- oder Probenahmedesigns. Überprüfen Sie diese Punkte vor der Auswahl **Generate research film**. Dies ist ein Lehrbeispiel, keine empirische Studie.

![Forschungsfilmgenerierung aus einem abgeschlossenen Lehrgespräch](/img/open-science/v120/film-progress.webp)

![Bereiter Forschungsfilm mit englischer Erzählung und Wiedergabeaktion](/img/open-science/v120/film-ready.webp)

In v1.2.1 stoppt der Wechsel zu einer anderen Sitzung nicht die Filmgeneration. Halten Sie die App am Laufen und kehren Sie zur Quellsitzung zurück **View generation progress** oder **View research film** um das Ergebnis zu überprüfen. Die explizite Absage des Filmjobs stoppt immer noch die Generation.

## Exportieren Sie einen überprüften Film {/* #export-film */}

In der Vorschau den generierten Player öffnen. **More actions → Download** auswählen, um den tragbaren HTML-Player zu speichern. Für eine Videodatei **Export MP4** auswählen; falls aufgefordert, **Install and export** auswählen. Speichern Sie im Desktop-Dialog oder Browser-Download-Fluss und überprüfen Sie dann die resultierende Datei. Narrationsressourcen und die MP4-Exportkomponente sind separate Downloads.

Beim Speichern desselben Films über das Vorschau- oder Tabmenü bleibt die Tonspur in beiden Fällen verlustfrei erhalten.

Warten Sie, bis der Export abgeschlossen ist, und öffnen Sie die gespeicherte Datei außerhalb von Open-Science erneut. Überprüfen Sie die Wiedergabe, den Ton, die Bildunterschriften und das Ende. Das Abbrechen eines Speicherdialogs erzeugt keine exportierte Datei. Halten Sie die ursprüngliche Sitzung oder [`.science` Forschungspaket](research-packages.md) wenn Empfänger die zugrunde liegenden Beweise untersuchen müssen; eine MP4 allein ist eine Präsentation.

![Research-Film-Player und MP4-Exportkontrolle](/img/open-science/v120/film-player.webp)

## Bereiten Sie einen 3D Szenenfilm vor {/* #scene-video */}

1. Bitten Sie die Agent in der beabsichtigten Branche, **3D Assets** zu verwenden, um eine filmreife Szene aus den vorhandenen Forschungsergebnissen vorzubereiten und sie als Artefakt zu veröffentlichen. Geben Sie an, welche Zahlen, Modelle und Erklärungen sie verwenden sollen. Inspizieren Sie die Szene und die Quellenbeweise, bevor Sie fortfahren.
2. Beenden Sie diese Antwort und öffnen Sie dann **Generate research film → Film mode → Scene video**.
3. Wenn **This branch needs a film-ready 3D scene.** erscheint, kehre zum selben Zweig zurück und bereite die Szene vor oder korrigiere sie.
4. Beginnen Sie die Generierung, wenn die Anforderungen erfüllt sind. Überprüfen Sie die komplette Spieler-, Narrations- und Szenennavigation vor dem Export. Eine 3D-Präsentation fügt keine neuen experimentellen Beweise hinzu. Prüfen Sie im Player Namen, Objekte und Steuerung der Szene. Testen Sie vor der Freigabe die Projektion einer Abbildung in die 3D-Ansicht, falls verfügbar.

Fehlt die Szene, wählen Sie in einem bearbeitbaren Zweig **Copy prompt → Go to conversation**. Fügen Sie den Text ein und prüfen Sie vor dem Senden den Skill-Verweis **/3D Assets**. Der Film folgt dem sichtbaren Gespräch ab der ersten Nachricht und berücksichtigt die letzten Szenenänderungen.

<Screenshot src="/img/open-science/v144/scene-original.webp" alt="Copy prompt und Go to conversation in Scene video" width={1440} height={1000} windowBounds={[360, 140, 720, 551]} href="/docs/img/open-science/v144/scene-original.webp" linkLabel="Copy prompt und Go to conversation in Scene video" />

## Generieren und Teilen von einem Browser {/* #web-film */}

Die authentifizierte lokale Web-App unterstützt Filmgenerierung und -export. Beim ersten Gebrauch benötigt das Rendern eine Browserkomponente von ungefähr **100 MB**, die auf dem Host-Computer heruntergeladen und zwischengespeichert wird. Halten Sie den Host für diesen Download online und laufen Sie während des Generierens/Exports. Wenn Sie diese Komponente abrufen, wird die Sitzung nicht hochgeladen; das Filmautorisieren verwendet immer noch den konfigurierten Modellanbieter.

Ein gepaarter Browser kann einen Film erzeugen und abspielen, ohne die Sitzungsansicht des Desktops zu übernehmen. Die Wiedergabe verwendet ein isoliertes Dokument ohne externe Netzwerkanforderungen, Formulare, Pop-ups oder App-Steuerung. Exportieren Sie den tragbaren HTML-Player, wenn Empfänger eine eigenständige Kopie benötigen, und öffnen Sie diese Kopie erneut, bevor Sie sie teilen. Diese Filmsteuerelemente ermöglichen keine nicht zusammenhängenden Desktop-Funktionen im Remote-Webzugriff.

## Forschungsfilm im Terminal verwalten {/* #film-cli */}

[Bereiten Sie Sitzung und Sprecherstimme vor](#prepare-film). Ersetzen Sie Projekt-, Sitzungs- und Zweig-ID. Verwenden Sie in jedem Befehl denselben Zweig und Modus. Zur Wahl stehen **research-explanation**, **operation-replay** und **scene-video**.

```bash
open-science session film generate SESSION_ID --project PROJECT_ID --branch BRANCH_ID --mode operation-replay --json
open-science session film status SESSION_ID --project PROJECT_ID --branch BRANCH_ID --mode operation-replay --json
```

Prüfen Sie mit **status**, bis der aktuelle Auftrag abgeschlossen ist. Beim erneuten Erstellen kann der alte Film verfügbar bleiben. Zum Abbrechen ersetzen Sie **status** durch **cancel**. Setzen Sie für **FILM_ID** die **result.filmId** der gewünschten Version ein.

```bash
open-science session film export SESSION_ID --project PROJECT_ID --branch BRANCH_ID --mode operation-replay --film-id FILM_ID --output ./film.mp4 --resolution 1080p --json
```

Für den HTML-Player setzen Sie **--output** auf **./film.html** und lassen **--resolution** weg. Prüfen Sie **bytes** und **sha256** in der Rückmeldung und spielen Sie die Datei ab. [SDK / MCP](../reference/api.md#film-api)

## Regenerieren oder Rückgewinnung {/* #film-recovery */}

Während ein Forschungsfilm generiert, bleibt seine Konversation in **Active** mit dem sichtbaren Filmstatus. Wenn ein Filmdialog von der Generation einer anderen Konversation blockiert wird, wählen Sie **Go to conversation** aus, um diesen Besitzer zu öffnen und den Fortschritt zu überprüfen, bevor Sie einen anderen Job beginnen.

Wenn ein Film unterbrochen wird und der Dialog **Retry** anbietet, setzen Sie fort, um validierte Szenen, Erzählungen und Timings wiederzuverwenden. Checkpoints überleben einen Prozessneustart. **Generate again** startet stattdessen einen neuen Versuch; verwenden, wenn Sie den beabsichtigten Inhalt ändern oder den vorherigen Versuch absichtlich verwerfen. Überprüfen Sie den Fortschritt und den abgeschlossenen Film nach beiden Aktionen.

- Wenn Generation Sie auffordert, ein Modell auszuwählen oder Anmeldeinformationen zu überprüfen, beheben Sie diese Anforderung in **Settings → Model** und kehren Sie dann zur Sitzung zurück.
- Wenn der Download der Erzählung fehlschlägt, verwenden Sie **Retry** und warten Sie auf **Installed**, bevor Sie erneut generieren.
- Verwenden Sie **View research film → Generate again**, nachdem Sie die Sitzung geändert haben oder wenn das Ergebnis einen weiteren Versuch erfordert. Bestätige die neue Generation; Es kann mehrere Minuten dauern und die Modellkapazität wieder verwenden.
- Verwenden Sie das **More actions → Delete research film** des Filmdialogs nur, wenn Sie die lokalen Filmdateien dieses Zweigs entfernen möchten. Die Bestätigung erklärt, dass Konversationsinhalte und separat gespeicherte Kopien aufbewahrt werden.

Siehe [Session Replay](session-replay.md) zum Überprüfen der beibehaltenen Schritte und [Vergleichbarkeit](reproducibility.md) zum Ausführen einer separaten Überprüfung.

## Entfernte Sprachausgabe für Integrationen {/* #remote-narration */}

Bei Integrationen akzeptiert die [Forschungsfilm-Bibliothek](https://github.com/aipoch/open-science/blob/v1.3.5/packages/research-film/README.md#remote-speech-backends) pro Anfrage Einstellungen für audio-speech oder chat-completions und erwartet WAV. Ohne diese Einstellungen nutzt sie lokale Sprache.
