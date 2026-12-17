---
title: "CLI und strukturierter Output"
last_update:
  date: '2026-12-17'
---

import PlatformGuide, {PlatformContent} from '@site/src/components/PlatformGuide';

# CLI und strukturierter Output {/* #cli-and-structured-output */}

Verwenden Sie `open-science`, um den Anwendungsstatus zu überprüfen, Aufgaben auszuführen, Konnektoren und Anmeldeinformationen zu verwalten und den lokalen Dienst zu betreiben. Beginnen Sie mit dem installierten Launcher und bestätigen Sie, mit welcher lokalen Instanz er sich verbindet.

<PlatformGuide />

**Application Updater entfernt:** v1.0.0 akzeptiert `open-science update`, einschließlich seines `--json`-Formulars, nicht mehr. Verwenden Sie die Desktop-Update-Steuerelemente oder den Original-Installationsprogramm- / Paketmanager. Die ehemaligen Updater-only-Exitcodes 5 und 6 sind nicht Teil der aktuellen CLI-Tabelle. Siehe [Aktualisierungsleitfaden](../guides/installation.md#version-compatibility).

## Aufgesetzt von einem Terminal {/* #terminal-setup */}

Installieren Sie den Desktop-Launcher, verwenden Sie ein v1.4.5-Standalone-Archiv oder folgen Sie dem [npm Installationsschritte](../guides/installation.md#npm-cli). Standalone-Archive bündeln Node, Backend und Web-UI; die nachstehenden Extraktionsschritte gelten für diese Archive.

1. Wählen Sie macOS oder Linux arm64/x64 oder Windows x64, die zum Host passen.
2. Extrahieren Sie das komplette Archiv in einen beschreibbaren Ort. Halten Sie den Launcher, `backend` und `node-runtime` zusammen; Durch das Kopieren nur des Launchers wird der Start unterbrochen.
3. Führen Sie `./open-science --help` in macOS/Linux oder `./open-science.cmd --help` in PowerShell aus. Nachdem Sie dieses Verzeichnis zu PATH hinzugefügt haben, öffnen Sie ein neues Terminal und verwenden Sie `open-science` wie unten.
4. Starten Sie das lokale Backend und überprüfen Sie die Bereitschaft. Allein das Starten konfiguriert kein Modell.

```bash
open-science init
open-science start --no-open
open-science runtime list --json
open-science doctor --json
```

`init` erstellt das Konfigurationsverzeichnis, ohne die Anwendung zu starten. `--profile` Alias `--config-root` für ein tragbares CLI-Profil. Verwenden Sie das gleiche absolute Konfigurationsverzeichnis für Init-, Start- und Folgebefehle; Ein separates Profil hat eine eigene Einrichtung. `runtime list` zeigt die erkannten Framework-Bereitschaft, Version und verwaltete / externe Quelle, ohne ausführbare Pfade freizulegen.

Optional: um die separate Codex-Laufzeit zu verwenden:

```bash
open-science runtime install codex --json
open-science codex login
open-science doctor --json
```

Folgen Sie dem Login-Flow. Diese optionalen Befehle bereiten die verwaltete Codex-Laufzeit vor oder reparieren sie und registrieren ihr Abonnement; Sie importieren keine externen Codex-Login-Dateien. Der eingebaute Agent bleibt der Clean-Installationsstandard und benötigt diese externe Laufzeit nicht. Um ein Codex-Abonnement mit dem eingebauten Agent zu verwenden, halten Sie es ausgewählt und konfigurieren Sie das Abonnement in **Settings → Model**. In Konflikt stehende bestehende Konfiguration wird gemeldet und nicht stillschweigend ersetzt.

Wenn Sie stattdessen einen OpenAI API-Schlüssel verwenden, verwenden Sie `provider add --type official --vendor openai --model MODEL_ID --api-key-env OPENAI_API_KEY --json`, mit einer unterstützten Modell-ID und dem bereits über Ihre Geheimverwaltungsumgebung gelieferten Schlüssel. Verwenden Sie für OpenAlex `connector configure literature --openalex-key-env OPENALEX_API_KEY --json`. Präfixieren Sie beide Befehle mit `open-science`. Setzen Sie den Schlüssel niemals selbst in Befehlsargumente. Eine erfolgreiche Nachweisprüfung stellt nicht fest, dass eine Forschungsanfrage abgeschlossen ist oder dass die Quote verbleibt.

Lesen Sie **bereit**, das individuelle **Kontrollen** und die vorgeschlagenen **Nächster**-Aktionen aus `doctor`. Ein Bericht kann erfolgreich beendet werden, während `ready` falsch ist; Wenn das Backend abwesend ist, meldet Doctor es und verlässt 3. Füllen Sie die gemeldete Voraussetzung aus, überprüfen Sie erneut, dann [Führen Sie eine Aufgabe](#run-input-and-control-flags) im beabsichtigten Projekt.

Für die Installation von Homebrew oder Linux `.deb`/`.rpm` folgen Sie dem [Packungsanweisungen](../guides/installation.md#standalone-cli). Linux-Verteilungspakete bieten `open-science-cli`; Ersetzen Sie diesen Befehl in den Beispielen auf dieser Seite, um zu vermeiden, dass Sie einen anderen Desktop-Launcher auswählen.

## Eingangsorte {/* #entry-points */}

| Eingang | Anforderungen | Befehl |
| --- | --- | --- |
| Installierter Application Launcher | **Settings → General → Command line tool → Install command** | `open-science --help` |
| Quelle Checkout | Builded Application und Repository Abhängigkeiten | `node packages/open-science/cli.mjs --help` |
| Standalone CLI Archiv | Anpassendes Betriebssystem/Architektur; Bewahren Sie das vollständige extrahierte Verzeichnis auf | `./open-science --help` oder `./open-science.cmd --help` |
| npm-Client / SDK | Node.js 22.13+ und ein laufendes kompatibles Backend; Prüfen Sie die Anforderungen des Pakets vor der Installation | Packungskennung `@aipoch/open-science` |

Der installierte Launcher verwendet die gebündelte Laufzeit der Anwendung. Wenn das Verzeichnis im PATH fehlt, folgen Sie der angezeigten Anweisung des General-Panels und öffnen Sie ein neues Terminal. Benennen Sie die ausführbare Datei nicht in das Display-Branding um.

<PlatformContent platform="windows">

Öffnen Sie nach **Install command** ein neues PowerShell-Fenster und führen Sie aus:

```powershell
Get-Command open-science | Select-Object Name, Source
open-science --help
open-science status --json
```

Überprüfen Sie, ob **Source** auf den im Allgemeinen angezeigten Launcher zeigt, normalerweise ein `open-science.cmd` unter Ihrem Benutzerprofil. Erfolgreiche Hilfeleistung bestätigt die Launcher-Läufe. Wenn der Status `{"running":false}` zurückgibt, hat der CLI kein laufendes Backend gemeldet; Dies bedeutet nicht, dass das Desktop-Fenster geschlossen ist. Überprüfen Sie die beabsichtigte Instanz mit [Servermodus](server.md), bevor Sie Aufgaben senden oder Dateien herunterladen.

</PlatformContent>

## Vervollständigen Sie eine kleine Kommandozeilenaufgabe {/* #complete-a-small-command-line-task */}

<p className="example-label"><strong>Beispiel</strong> Speichern Sie eine Notiz aus der Befehlszeile</p>

1. Installieren Sie den Befehl mit dem oben genannten Eintrag. Führen Sie ein Backend mit einem funktionierenden Modell, entweder über den Desktop oder `start --no-open`.
2. Führen Sie `open-science status --json`, dann `open-science project list --json`. Überprüfen Sie die beabsichtigte Instanz und kopieren Sie eine zurückgegebene Projekt-ID.
3. Speichern Sie `task.md` mit: **Speichern Sie project-note.md mit einer kurzen Verbindungsüberprüfung. Lesen Sie keine anderen Dateien oder verwenden Sie das Netzwerk.**
4. Führen Sie die Befehle unter [Eingabe- und Kontrollflaggen ausführen](#run-input-and-control-flags) aus. Ersetzen Sie jeden Platzhalter erst nach Erhalt seiner ID aus dem vorherigen Ergebnis.
5. Wenn der lauf für die erlaubnis pausiert, antworten sie in der entsprechenden desktop- oder authentifizierten browserkonversation. `--wait` kann Timeout, während die Aufgabe fortgesetzt wird; Überprüfen Sie `run status RUN_ID --json`, bevor Sie erneut einreichen.
6. Wählen Sie die zurückgegebene Markdown-Artefakt-ID aus, laden Sie sie auf einen neuen lokalen Dateinamen herunter und öffnen Sie sie. Ein abgeschlossener Lauf ohne das angeforderte Artefakt erfordert ein Follow-up in dieser Sitzung. Wenn das Artefakt existiert, der Download jedoch fehlschlägt, folgen Sie [Artefakt Download-Wiederherstellung](./api.md#a-completed-task-whose-file-will-not-download).

Verwenden Sie für Plan-First-Aufgaben `--return-on-attention`, prüfen Sie den zurückgegebenen Plan und antworten Sie über die Anwendung oder die Planbefehle unten. Bei JSON-Integrationen unterscheiden Sie zwischen Laufen, abgeschlossen, fehlgeschlagen und abgebrochen, anstatt jede erfolgreiche HTTP-Antwort als abgeschlossene Aufgabe zu behandeln.

## Kommandofamilien {/* #command-families */}

| Befehl | Argumente/Flaggen | Wirkung |
| --- | --- | --- |
| `project list` | `--json` | Verfügbare Projekte lesen |
| `project create` | Name, fakultativ `--description`, einer von `--agent-context` / `--agent-context-file` | Erstellen Sie ein Projekt |
| `project update` | ID oder genauer Name, gelieferte Metadaten/Kontextfelder | Ändern Sie nur bereitgestellte Felder; `--clear-agent-context` Klarstellung des Kontextes |
| `project session-defaults show` | Projekt-ID oder genauer Name | Read defaults für neue Sessions |
| `project session-defaults update` | Projekt plus Session-Optionen | Update-Standards mit Concurrent-Editing-Schutz |
| `run` | `--project`, prompte Eingabe, optional `--session`, `--wait` | Beginn oder Fortsetzung der Arbeiten |
| `run status` / `run cancel` | Laufende ID | Überprüfen oder explizit abbrechen eines Laufs |
| `session status` | Sitzungs-ID | Sitzungszustand lesen |
| `session config show` | Sitzungs-ID | Lesen Sie persistente / effektive Konfiguration und Überarbeitung |
| `session config update` | Sitzungs-ID, `--revision`, gelieferte Optionen | Ändern Sie zukünftige Wendungen, wenn die Sitzung das Update akzeptieren kann |
| `settings agent-routing show/update` | Framework und Reviewer/Subagent Routing-Optionen | Lesen oder atomar aktualisieren globale Routing |
| `plan show/approve/reject/revise` | Sitzungs-ID; Entscheidung erfordert genaue Artefaktversion und Revision | Lesen oder antworten Sie auf den aktiven Plan |
| `artifacts list` | Sitzungs-ID | Gespeicherte Artefakte lesen |
| `artifacts download` | Artefakt-ID, `--output` | Speichern Sie eine externe Kopie |

Verwenden Sie Projekt-IDs in Skripten. Der CLI kann einen eindeutigen genauen Projektnamen auflösen; Duplikatnamen sind mehrdeutig. SDK/HTTP Routing erfordert IDs direkt. Der Projektkontext akzeptiert bis zu 16,000-Zeichen, und Listen-/Erstellungs-/Aktualisierungsergebnisse zeigen `hasAgentContext` anstelle des privaten Kontextkörpers.

Wenn `artifacts download` mit HTTP 500 fehlschlägt, aktualisieren Sie eine ältere Anwendung und wiederholen Sie die gleiche zurückgegebene Artefakt-ID. Der [Download Wiederherstellungsschritte](api.md#a-completed-task-whose-file-will-not-download) unterscheidet eine abgeschlossene Aufgabe von einer fehlgeschlagenen Dateiübertragung; Führen Sie die Forschungsaufgabe nicht erneut aus, nur um ihren vorhandenen Output zu erhalten.

## Verwalten von Connectors und Anmeldeinformationen {/* #manage-connectors-and-credentials */}

Diese Befehle verwenden das laufende Backend und die gespeicherten Einstellungen. Bestätigen Sie die beabsichtigte Instanz vor dem Bearbeiten. Custom Connector und Credential Writes erfordern eine lokale authentifizierte Verbindung; Führen Sie für einen Server das CLI auf diesem Server aus, einschließlich über SSH.

| Befehl | Input/Ergebnis |
| --- | --- |
| Open-Science-Connector-Liste --Json | Sichere Einstellungen Ansichten der verfügbaren Connectors |
| Open-Science-Connector-Show CONNECTOR_ID --json | Konfiguration/Status für eine zurückgegebene ID |
| Open-Science-Connector ermöglichen CONNECTOR_ID | Setzen Sie Ihre aktivierte Präferenz |
| Open-Science-Connector deaktiviert CONNECTOR_ID | Klarstellung der aktivierten Präferenz |
| Open-Science-Connector hinzufügen --json | Lesen Sie eine neue benutzerdefinierte MCP-Definition aus JSON stdin |
| Open-Science-Connector-Update CONNECTOR_ID --json | Lesen Sie das Konfigurationsupdate von JSON stdin |
| Open-Science-Connector entfernen CONNECTOR_ID | Entfernen einer benutzerdefinierten MCP-Definition |
| Open-Science-Steckverbindertest CONNECTOR_ID --json | Entdecken Sie Tools durch eine separate Verbindung und schließen Sie sie dann |
| Open-Science-Berechtigungsliste --son | Lesen Sie Credential Metadaten ohne rohe Geheimnisse |
| Open-Science-Beglaubigungen hinzufügen --json | Lesen Sie einen neuen Nachweis von JSON stdin |
| Open Science Credential Update CREDENTIAL_ID --json | Update displayName und/oder Secret von JSON stdin |

<p className="example-label"><strong>Beispiel</strong> Senden Sie eine lokale Connector-Konfiguration</p>

Senden Sie Ihre vorbereitete lokale Konfigurationsdatei mit:

~~~bash
open-science connector add --json < connector.json
~~~

| Konfigurationsfeld | Anforderungen |
| --- | --- |
| Name/AnzeigeName | Erforderlich für ein neues benutzerdefiniertes Connector; Name/ID bleibt bei Updates stabil |
| Transport | stdio, streamable_http oder sse; Auch für Updates erforderlich |
| Kommando/Args | Lokal ausführbare und optionale Argumente für stdio |
| url | Endpunkt für HTTP/SSE |
| envCredentialIds / headerCredentialIds | Umgebungs-/Headernamen an gespeicherte Anmeldeinformationen binden |
| oauthCredentialId | Binden Sie einen bestehenden gemeinsamen OAuth-Anmelder |
| Ausgelassene Credentialbindungen | Speichern Sie gespeicherte Werte beim Update; ein leeres Umgebungs-/Header-Bindungsobjekt löscht diese Karte |

Nur benutzerdefinierte MCP-Definitionen können hinzugefügt, bearbeitet oder entfernt werden. **Enabled** ist eine Auswahlpräferenz, kein Nachweis der Konnektivität oder des globalen Widerrufs des Specialist-Zugangs.

**Test** aktiviert das Connector nicht oder führt seine Business-Tools nicht aus. Es gibt Erfolg, optionalen toolCount und eine Nachricht zurück; Die Entdeckung ist auf zehn Sekunden begrenzt und der Fehler verlässt ungleich Null. Die gebündelte Connector-Live-Diagnose wird nicht unterstützt. Das Testen kann bestehende OAuth-Token aktualisieren, führt jedoch keine erstmalige Browser-Anmeldung durch.

Credential schreibt akzeptiere geheimnisse durch JSON stdin. Halten Sie sie aus Befehlsargumenten und Shell-Geschichte heraus. Ein Token-Eingang verwendet displayName, type: token und secret; api_key wird ebenfalls unterstützt. Binden Sie die zurückgegebene createdCredential.id an den Connector. Ältere Backends ohne diese Endpunkte geben einen Fehler zurück, anstatt auf direkte Einstellungen-Datei-Bearbeitungen zurückzugreifen.

## Eingabe- und Kontrollflaggen ausführen {/* #run-input-and-control-flags */}

```bash
open-science project list --json
open-science run --project PROJECT_ID --prompt-file ./task.md --wait --json
open-science artifacts list SESSION_ID --json
open-science artifacts download ARTIFACT_ID --output ./result.csv --json
```

Ersetzen Sie die kapitalisierten Platzhalter durch zurückgegebene IDs. Das Beispiel benennt keinen erfundenen Skill oder Provider, der auf Ihrer Installation vorhanden sein muss.

| Flagge | Vertrag |
| --- | --- |
| `--prompt` / `--prompt-file` | Inline-Text oder UTF-8-Datei; Stdin kann eine Aufforderung geben, wenn sie weggelassen wird |
| `--session` | Setzen Sie die angegebene Sitzung fort |
| `--cwd` | Externes Arbeitsverzeichnis; CLI löst einen relativen Pfad auf, Server kanonisiert und validiert ihn |
| `--approval-profile` | `ask`, `auto`, `full`; Ausfall `ask` |
| `--provider` + `--model` / `--provider-default-model` | Wählen Sie einen konfigurierten Anbieter und ein explizites oder anbietereigenes Standardmodell aus |
| `--reasoning-effort` | CLI Hilfelisten `default`, `low`, `medium`, `high`, `xhigh`, `max`; UI-Modellauswahl kann unterschiedlich sein |
| `--skill` | Wiederholbar installierte Skill ID; Installiert kein fehlendes Skill |
| `--plan-first` | Erfordern Sie eine Planantwort vor der Ausführung |
| `--auto-review` / `--no-auto-review` | Automatische Sitzung einstellen |
| `--memory` / `--no-memory` | Sitzungsspeicher einstellen; sich gegenseitig ausschließend |
| `--specialist` | Binden Sie eine neue Sitzung nach UUID oder stabilem Profilnamen; Presentation Display Name ist keine Routing ID |
| `--delegation allow/deny` | Kontrolle der Zulassung neuer delegierter Arbeiten; Leugnen Sie nicht stornieren bestehende Kinder |
| `--compute-host` | Wiederholbar konfigurierte Host-IDs; wählt Ausführungsziele aus, konfiguriert nicht SSH |
| `--enable-compute-host` / `--clear-compute-hosts` | Zugangs-/Standardkontrollen für neue Sitzungen; Änderungen des vorhandenen Sitzungszugriffs verwenden Konfigurationsupdate |

Ein externes `cwd` bleibt im Besitz des Anrufers. Die Wiederverwendung von `--session` mit `--cwd` erfordert das gleiche kanonische Verzeichnis; Die Run Request verschiebt die Session nicht. Das Auslassen einer Host-Option bewahrt die bestehende Auswahl; den expliziten Clearingvorgang zu nutzen, wenn dies beabsichtigt ist.

## Warten, Aufmerksamkeit und Annullierung {/* #waiting-attention-and-cancellation */}

| Option/Staat | Ergebnis |
| --- | --- |
| ohne `--wait` | Rückkehr nach der Zulassung; Behalten `id` und `sessionId` Um später abzustimmen |
| `--wait` | Warten auf Terminal Run State |
| `--wait --return-on-attention` | Auch zurückgeben, wenn die Genehmigung eines strukturierten Plans erforderlich ist; Berechtigungsaufforderungen sind nicht die gleiche Aufmerksamkeitsbedingung |
| `--timeout-ms` | Stoppen Sie das Warten des Kunden nach Ablauf der Frist; Der Server-Run geht weiter |
| `--cancel-on-timeout` | Ausdrücklich nach einem Timeout abbrechen; Der Befehl meldet immer noch das Timeout |
| `run cancel RUN_ID` | Warten auf Stornierung / Finalisierung; bereits finalisierte Artefakte erhalten |

Für die Plangenehmigung lesen Sie zuerst `plan show`, dann geben Sie sowohl `--artifact-version` als auch `--revision` an. Eine veraltete Planentscheidung darf nicht für einen neueren Plan gelten. Sitzungskonfigurationsupdates erfordern in ähnlicher Weise die von `session config show` zurückgegebene Revision; Alte Updates geben `session_revision_conflict` zurück. Aktiver Root-Agent, Subagent oder Notebook können ein Update mit `session_busy` blockieren.

## Strukturierte Output- und Exit-Codes {/* #structured-output-and-exit-codes */}

`--json` gibt ein Ergebnis ab. `--jsonl` ist mit `run --wait` verfügbar, streamt Ereignisse und endet mit einem Laufergebnis. Kombinieren Sie die beiden nicht. Fehler werden auf Stderr strukturiert, wenn sie angefordert werden; Analysieren Sie den `error.code`, nicht nur den Prozessausgangscode.

Die folgende Ungültig-Optionsantwort wurde lokal reproduziert:

```json
{"error":{"code":"invalid_cli_usage","message":"Use only one of --json or --jsonl."},"exitCode":2}
```

| Exit-Code | Bedeutung |
| ---: | --- |
| 0 | Befehlserfüllung; Inspizieren Sie den zurückgegebenen Lauf-/Aufmerksamkeitszustand, falls zutreffend |
| 1 | Allgemeiner/laufender Ausfall, Timeout, Konflikt oder Status, der keinen laufenden Dienst meldet |
| 2 | Ungültige Nutzung von CLI |
| 3 | Lokaler Daemon nicht verfügbar |
| 4 | Angefordertes Projekt/Run/Session/Artefakt/Specialist nicht gefunden |

JSONL kann `run.progress` und `stream.resync-required` enthalten. Wenn die Wiedergabe nach der Wiederverbindung nicht verfügbar ist, lesen Sie den autoritativen Laufzustand erneut; Gehen Sie nicht davon aus, dass der Ereignisstrom eine permanente Geschichte ist. Lifecycle-Befehle haben separate Flaggenbeschränkungen, die in [Kopfloser Dienst](./server.md) beschrieben sind.

[CLI Implementierung](https://github.com/aipoch/open-science/blob/v1.4.5/packages/open-science/cli.mjs), [Upstream-Kommandobefehlsgeber](https://github.com/aipoch/open-science/blob/v1.4.5/packages/open-science/CLI.md).

Technische Referenz: [CLI Vertrag](https://github.com/aipoch/open-science/blob/v1.4.5/packages/open-science/CLI.md).

## Unbeaufsichtigte Strecken {/* #unattended-runs */}

Füge `--permission-prompts none` zu `run` hinzu, um ungelöste menschliche Interaktionen abzulehnen, anstatt auf unbestimmte Zeit zu warten. Das ausgewählte Genehmigungsprofil und die erinnerten Zuschüsse gelten weiterhin; verbleibende Berechtigungsanfragen werden abgelehnt, Benutzerfragen werden abgelehnt und Pläne, die eine menschliche Überprüfung erfordern, werden abgelehnt. Dies billigt nicht jede Aktion.

```bash
open-science run --project "Sequence and PDF Research" \
  --prompt "Summarize the existing public-data result. Do not request user input." \
  --approval-profile ask --permission-prompts none --wait --jsonl
```

Die Option gilt nur für diesen Aufruf und wird nicht als Session-Präferenz gespeichert. Es kann nicht mit `--plan-first` kombiniert werden. Überprüfen Sie den endgültigen Status und Fehler: Das Vermeiden eines menschlichen Wartens garantiert nicht den Abschluss der Aufgabe. Der Client prüft die Hostfähigkeit `permission-prompts-none`; Aktualisieren Sie den passenden Client und die passende App, wenn ein älterer Host `unsupported_capability` zurückgibt.

## Windows-Startpfade {/* #windows-launcher-paths */}

Ab v1.3.5 installiert das Windows-Installationsprogramm den Befehlsstarter `open-science` auch im unbeaufsichtigten Modus. Führen Sie in einem neuen PowerShell-Fenster `Get-Command open-science` und anschließend `open-science --help` aus. Fehlt der Befehl oder verweist er auf eine alte Installation, verwenden Sie **Settings → General → Command line tool → Install command** und die angezeigten PATH-Hinweise. Prüfen Sie Backend und Modell gesondert vor dem Absenden von Aufgaben.

## Überprüfen Sie die installierte CLI, ohne einen Dienst zu starten {/* #local-information */}

```bash
open-science version --json
open-science help run
open-science paths --json
open-science paths --profile /ABSOLUTE/PATH/TO/PROFILE --json
```

Diese Befehle funktionieren ohne ein laufendes Backend. `version` meldet die aufgerufene Installation, nicht die Version eines verbundenen Dienstes. `paths` Berichte `cliPath`, `nodePath`, `startupConfigRoot` und `discoveryConfigRoots`; es identifiziert keinen aktiven Dienst oder das Forschungsdatenverzeichnis. Ein explizites Profil wählt den Start-/Entdeckungsort aus, ohne ihn zu erstellen. Pfade können lokale Benutzernamen preisgeben, also überprüfen Sie die Ausgabe, bevor Sie sie teilen.

## Verbinden Sie einen externen MCP-Client {/* #external-mcp */}

Konfigurieren Sie drei lokale **stdio**-Einträge mit demselben Profil: **core** für Einrichtung und Bereitstellung, **research** für Projekte, Sitzungen, Runs und Entscheidungen und **literature** für Bibliotheksoperationen. In v1.4.1 registriert die Initialisierung das Profil, ohne ein Backend zu starten. Ersetzen Sie die ausführbaren und Profilpfade in jedem Eintrag:

```json
{
  "mcpServers": {
    "open-science-core": {
      "command": "/absolute/path/to/open-science",
      "args": [
        "mcp",
        "--group",
        "core",
        "--config-root",
        "/absolute/path/to/profile"
      ]
    },
    "open-science-research": {
      "command": "/absolute/path/to/open-science",
      "args": [
        "mcp",
        "--group",
        "research",
        "--config-root",
        "/absolute/path/to/profile"
      ]
    },
    "open-science-literature": {
      "command": "/absolute/path/to/open-science",
      "args": [
        "mcp",
        "--group",
        "literature",
        "--config-root",
        "/absolute/path/to/profile"
      ]
    }
  }
}
```

Rufen Sie nach der Initialisierung **get_service_status** auf. Wenn das vorgesehene Profil keinen laufenden Dienst hat und Sie es starten möchten, rufen Sie **start_service** explizit auf. Ein neu gestarteter Dienst verwendet standardmäßig einen vom Betriebssystem zugewiesenen Port; ein vorhandener Dienst behält seinen Port. Der lokale Agentenführer und der Katalog der Fähigkeiten bleiben verfügbar, während das Backend gestoppt wird. Das Schließen des MCP-Clients stoppt nicht einen Dienst, den Sie explizit gestartet haben; stoppt ihn absichtlich, nachdem die Arbeit abgeschlossen ist.

Lassen Sie den Client die Werkzeuge erkennen. Lesen Sie vor einem Ablauf **list_capabilities**, **describe_capability** und **get_agent_guide** oder `openscience://agent/guide`. Nutzen Sie zurückgegebene Ressourcen-IDs statt vermuteter Namen. Die entsprechenden CLI-Befehle sind:

```bash
open-science tools list --json
open-science tools list setup --check-service --profile /absolute/path/to/profile --json
open-science tools describe doctor --json
open-science tools call get_agent_guide --json
```

`tools list` und `tools describe` prüfen den Katalog; `--check-service` prüft den bestehenden Dienst, ohne ihn zu starten. `tools call` nimmt ein JSON-Objekt über die Standardeingabe an und kann je nach Fähigkeit Schreiboperationen ausführen. Prüfen Sie vor Wiederholungen den ursprünglichen Beleg und den Run-Status. Das Abbrechen einer Client-Anfrage beendet keinen angenommenen Run; verwenden Sie **cancel_run**. Diese Verbindungen sind lokale stdio-Dienste, keine entfernten MCP-URLs.

Der Client handelt unter den vorhandenen Berechtigungen des Profils. Es kann persistente Projekte erstellen, die Konfiguration ändern und mit der Arbeit beginnen, die Dateien schreibt, oder Modellkosten verursachen. Genehmigungen erfordern möglicherweise weiterhin Maßnahmen in Open-Science. Überprüfen Sie den aktuellen Zustand nach einem Timeout, bevor Sie ein Schreiben wiederholen. Das Schließen des Clients oder das Stornieren seiner Anfrage storniert nicht die akzeptierte Recherche: Verwenden Sie **cancel_run** explizit. Siehe [offizielles MCP-Tool und Berechtigungsreferenz](https://github.com/aipoch/open-science/blob/v1.4.5/packages/open-science/CLI.md#external-agents-through-mcp).

Für Paketbefehle folgen Sie [CLI Import und Export](../guides/research-packages.md#local-package-transfer).

### Eine Seite im integrierten Browser öffnen {/* #builtin-browser */}

Nutzen Sie `open_in_builtin_browser` von Core MCP in Codex Desktop oder Doubao Work. Die Beispiele öffnen Startseite, Modelle, Notebook-Laufzeiten und eine Projektsitzung. Pro Aufruf ein Objekt senden und im letzten Beispiel beide IDs ersetzen.

- `{}`
- `{"section":"model"}`
- `{"section":"notebook"}`
- `{"projectId":"<id>","sessionId":"<id>"}`

Bei `host_open_required` muss der Host noch öffnen. Der Einmallink für diese lokale Instanz gilt 60 Sekunden. Direkt an den Browser übergeben, weder protokollieren noch vorab laden oder teilen. Prüfen Sie den Tab. Ohne integrierten Browser nutzen Sie `open_setup` oder `open_session` im Systembrowser.

### Forschungsfilme {/* #session-film */}

[Forschungsfilm im Terminal verwalten](../guides/research-films.md#film-cli) · [SDK / MCP](api.md#film-api)

### CLI Paketwiederherstellung {/* #mcp-installation-recovery */}

Wenn MCP mit `Cannot find package '@modelcontextprotocol/sdk'` endet oder das CLI `Missing @aipoch/open-science-<platform>` meldet, reparieren Sie den Client und sein Plattformpaket. Installieren Sie die passende aktuelle Version mit optionalen Abhängigkeiten:

```bash
npm install --global --include=optional @aipoch/open-science@1.4.5
```

Überprüfen Sie `open-science status --config-root /absolute/path/to/profile --json` für `startup_unconfirmed` und führen Sie dann `open-science start --no-open --config-root /absolute/path/to/profile` aus, um den tatsächlichen Startfehler zu lesen. Wenn der Port bereits besetzt ist, überprüfen Sie, welches Profil ihn besitzt, bevor Sie etwas stoppen. Wiederholen Sie **list_projects** nach der Lösung der gemeldeten Ursache. Tool Discovery allein bestätigt kein funktionierendes Backend.

## Halten Sie einen Dienst für die Automatisierung am Laufen {/* #persistent-service */}

Verwendung `open-science start --no-open --json` für das gewünschte Profil ausführen, bevor Sie den Desktop beenden, wenn CLI-, Browser- oder SDK-Arbeit weiterlaufen soll. Ab v1.0.6 aktiviert dies einen dauerhaften Weiterbetrieb; Wiederholungen werden nicht addiert. Der einfache Befehl `stop` deaktiviert diesen Weiterbetrieb; bei einer verbundenen App bleibt der Dienst aktiv. Lesen Sie die [Lebenszyklusergebnisse](server.md#lifecycle-commands) bevor ein erfolgreicher Stop-Befehl als gestoppter Dienst behandelt wird.

## Arbeiten mit der Literaturbibliothek {/* #literature-library */}

Verwenden Sie die CLI gegen das gleiche Laufprofil wie die Desktop-App. `literature search` Sucht Referenzen bereits in dieser Bibliothek; es ist keine Online-Papier-Entdeckungsabfrage.

```bash
open-science literature search "single-atom catalyst" --limit 20 --json
open-science literature show <item-id> --json
open-science literature styles
open-science literature format <item-id> --style apa --locale en-US
open-science literature lookup 10.1038/s41467-018-08136-3 --json
```

`lookup` Metadatenquellen kontaktiert; es importiert keinen Datensatz oder lädt seine PDF herunter. Verwendung `literature add <identifier>` um eine gelöste Referenz zu speichern. Für Bibliographie-Dateien, Vorschau vor dem Begehen:

```bash
open-science literature import ./references.bib --json
open-science literature import ./references.bib --commit --duplicates reuse --json
open-science literature link <item-id> --project "My project"
open-science literature status read <item-id>
```

ohne **-Commit**, `import` Nur Previews. Unterstützte Dateien umfassen BibTeX, RIS und NBIB. Die doppelte Politik ist `reuse`, `separate` und `fill-missing`. `link` ordnet eine vorhandene Referenz einem Projekt zu; es kopiert seine PDF nicht. Wenn ein Import Referenzen speichert, die Projektverknüpfung jedoch fehlschlägt, verwenden Sie die zurückgegebenen IDs, um die Verknüpfung erneut zu versuchen, anstatt erneut zu importieren.

Verwendung `literature collection create`, `collection add` und `collection remove` um Aufzeichnungen zu organisieren. `literature trash` verschiebt Verweise auf Papierkorb; `literature restore` erholt sie. Überprüfen Sie die ausgewählten IDs vor einem Schreiben. Lese- / Schreibbibliothekstools werden auch durch [MCP](#external-mcp); ihre Berechtigungen und Eingabeschemata gelten weiterhin.

## Default Agent in einer sauberen Installation {/* #default-agent */}

v1.3.3 startet eine saubere CLI-Installation mit dem eingebauten Open-Science-Agenten. Initialisieren Sie das Profil, starten Sie den Dienst und inspizieren Sie **Settings → Agent** in seinem lokalen Web-Arbeitsbereich; ein externer Agent SDK ist optional. Verbinden Sie ein Modell, bevor Sie eine Aufgabe ausführen. Bestehende konfigurierte Laufzeitoptionen bleiben von diesem Clean-Installation-Standard getrennt. [Wahl des Vermittlers](../guides/frameworks.md#default-runtime).
## Verfolgen Sie einen eingebauten Agent Run {/* #otel-traces */}

Konfigurieren Sie das [OTLP-Empfänger und Erfassungsdetails](diagnostics.md#agent-tracing) des Backends und entscheiden Sie sich dann explizit für einen Run:

```bash
open-science run --project <project-id> --prompt-file ./task.md --otel-traces --wait
```

`--otel-traces` funktioniert auch beim Fortsetzen mit `--session <session-id>`. Es aktiviert das Tracing für diesen Run auch bei ausgeschaltetem Projektschalter und ändert keine gespeicherte Projekt- oder Sitzungseinstellung. Ohne dieses Flag gilt die Projekteinstellung zum Zeitpunkt des Auftragsstarts.

Der Host muss `run-otel-traces` unterstützen, den integrierten Agent verwenden und eine gültige Exportkonfiguration besitzen. Ein externes Framework oder eine fehlende Empfängerkonfiguration verhindert die Vorbereitung des Runs. Nach dem Start wird ein Übertragungsfehler in der Upload-Diagnose gemeldet; der Run kann dabei weiterlaufen. Prüfen Sie den Empfang unabhängig vom Run-Ergebnis.

## Untersuchen Sie die erweiterte lokale Kontrollfläche {/* #local-controls */}

Verwenden Sie **list_capabilities**, dann **describe_capability** für die genauen Argumente Ihrer installierten Version. v1.4.1 deckt Sitzungseröffnung und Zweighistorie, versionierte Projektdateien und Uploads, Notebook läuft und begrenzte Ausgabeseiten, Provider-Setup und SSH-Host-Management ab. Lesen Sie die aktuelle Zweigrevision vor dem Wechsel von Zweigen und verwenden Sie zurückgegebene IDs für nachfolgende Anrufe.

Für eine `.science`-Übergabe folgen Sie [import → inspect → autorisierte Fork](../guides/research-packages.md#cli-package-transfer). Für eine Installationsänderung führen Sie [Upgrade Preflight](server.md#guarded-upgrade) aus, bevor Sie etwas stoppen. SSH-Passwörter gehören in die versteckte lokale Eingabeaufforderung, die durch die Übergabe von Berechtigungen angeboten wird, nicht im Chat, in Befehlsargumenten oder Protokollen.
