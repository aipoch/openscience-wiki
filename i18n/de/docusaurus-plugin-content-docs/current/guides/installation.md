---
title: "Installation und Aktualisierungen"
last_update:
  date: '2026-12-17'
---

import PlatformGuide, {PlatformContent} from '@site/src/components/PlatformGuide';

# Installation und Aktualisierungen {/* #installation-and-updates */}

Die meisten Benutzer sollten das Desktop-Paket von GitHub Releases installieren. Mitwirkende oder alle, die den neuesten code testen, können die app von der quelle aus ausführen. Der Electron-Desktop-Client verbindet sich mit einem gemeinsamen Node-Backend, das auch die authentifizierte lokale Browseroberfläche bedient.

<PlatformGuide />

**Aktuelle Pakete:** [v1.4.3 Vermögenswerte](https://github.com/aipoch/open-science/releases/tag/v1.4.3) umfasst Desktop-Installer, eigenständige CLI-Archive und Linux CLI `.deb`/`.rpm` Pakete. Wählen Sie den vorgesehenen Installationstyp und die Architektur aus und überprüfen Sie dann die Prüfsumme aus demselben Release. Der Desktop-Launcher bleibt über **Settings → General → Command line tool → Install command** verfügbar.

## Wählen Sie eine Installationsmethode {/* #choose-an-installation-method */}

### Laden Sie ein Desktop-Installationsprogramm herunter {/* #install-the-desktop-app */}

1. Öffnen Sie [Open-Science Releases](https://github.com/aipoch/open-science/releases).
2. Laden Sie das Paket herunter, das zu Ihrem Betriebssystem und Ihrer CPU-Architektur passt.
3. Lizenz lesen, Installation abschließen und App starten. Der Begrüßung folgt die Anbieterverbindung; Speicher, Agent und Notebook finden Sie unter **Advanced options**.
4. Wenn das Betriebssystem eine nicht signierte App blockiert, laden Sie sie erneut aus dem offiziellen AIPOCH GitHub-Repository herunter und folgen Sie der Sicherheitsaufforderung der Plattform erst nach Überprüfung der Quelle.

Wählen Sie aus dem **Vermögenswerte**, das an das Release angehängt ist, und nicht aus dem automatisch generierten Quellcode ZIP. Die Verfügbarkeit hängt von den veröffentlichten Assets dieser Veröffentlichung ab.

<PlatformContent platform="macos">

| Computer | Identifizieren Sie die Architektur | Paket und Installation |
| --- | --- | --- |
| macOS, Apple Silicon | Über diesen Mac zeigt einen Apple M-Serie Chip | Wählen Sie `mac-arm64.dmg`; Öffnen Sie es, ziehen Sie die App zu Anwendungen, dann starten Sie es dort |
| macOS, Intel | Über diesen Mac zeigt einen Intel-Prozessor | Wählen Sie `mac-x64.dmg`; Installieren in Anwendungen. Die App benötigt macOS 12 oder höher |

**Installieren Sie mit Homebrew**

Sie können auch mit Homebrew installieren:

~~~bash
brew install --cask open-science
~~~

Homebrew wählt Apple Silicon oder Intel automatisch aus. Öffnen Sie nach der Installation **Settings → General** und bestätigen Sie die installierte Version; Ein Paketmanager kann ein neueres Release als die Dokumentations-Baseline auflösen. [Tags Installationsanweisungen](https://github.com/aipoch/open-science/blob/v0.27.0/README.md).

</PlatformContent>

<PlatformContent platform="windows">

Offizielle Windows-Installateure sind von v0.33.2 signiert; v0.33.3 erweitert die Signatur auf gebündelte ausführbare Dateien. Laden Sie von [Offizielle Download-Seite](https://aipoch.com/open-science/download) oder [GitHub Releases](https://github.com/aipoch/open-science/releases) herunter und folgen Sie den offiziellen Verifizierungshinweisen, um die Paketquelle zu überprüfen.


| Computer | Identifizieren Sie die Architektur | Paket und Installation |
| --- | --- | --- |
| Windows | Einstellungen → System → Über → Systemtyp | Wählen Sie das Matching `win-…-setup.exe`; Führen Sie den aktuellen Benutzer-Installer aus und folgen Sie seinen Standortaufforderungen |

1. Öffnen Sie das heruntergeladene Windows-Installationsprogramm und gehen Sie zur Seite Installationsort.
2. Behalten Sie den Standardspeicherort bei oder wählen Sie **Browse…**, um einen Ordner für die Anwendung auszuwählen, und wählen Sie dann **Install**.
3. Warten Sie auf die Abschlussseite. Lassen Sie die Startoption ausgewählt und wählen Sie **Finish**, um Open-Science zu öffnen.
4. Folgen Sie [Ersteinrichtung](onboarding.md), um die Umgebung zu überprüfen und den Datenstandort, den Agenten und das Modell zu konfigurieren.

</PlatformContent>

<PlatformContent platform="linux">

| Computer | Identifizieren Sie die Architektur | Paket und Installation |
| --- | --- | --- |
| Ubuntu / Debian | `uname -m`: `x86_64` bedeutet x64, `aarch64` bedeutet ARM64 | Wählen Sie das Matching `.deb`, öffnen Sie es mit dem Systempaket-Installer und starten Sie dann aus dem Anwendungsmenü |
| Andere unterstützte Linux-Distributionen | Überprüfung `uname -m` | Wählen Sie das Matching `.AppImage`Erlauben Sie die Ausführung in den Berechtigungen der Datei und öffnen Sie sie dann; Beheben Sie alle Abhängigkeitsfehler, die von der Verteilung gemeldet wurden |

v1.4.3 bietet Linux **x64 und ARM64** Pakete. Wählen Sie für ARM64 `aipoch-open-science-1.4.3-linux-arm64.AppImage` oder `aipoch-open-science_1.4.3_arm64.deb`. Die x64 Gegenstücke sind `aipoch-open-science-1.4.3-linux-x86_64.AppImage` und `aipoch-open-science_1.4.3_amd64.deb`. Laden Sie von den offiziellen Assets des ausgewählten Releases herunter und passen Sie das Ergebnis von `uname -m` an.

</PlatformContent>

Der Installationsordner enthält die Anwendung; **Data location** im Einrichtungsassistenten enthält Forschungsdateien und Laufzeitumgebungen. Beide Speicherorte werden getrennt festgelegt. Fahren Sie nach der Installation mit der [Ersteinrichtung](onboarding.md) fort.

### Verwenden Sie das Standalone CLI {/* #standalone-cli */}

Laden Sie für eine Terminal-/Browserinstallation ein passendes eigenständiges CLI-Archiv aus [v1.4.3](https://github.com/aipoch/open-science/releases/tag/v1.4.3) herunter. Es bündelt Node, das Backend und die Web-Benutzeroberfläche. Extrahieren Sie das komplette Verzeichnis und folgen Sie dann [CLI Setup](../reference/cli.md#terminal-setup). Halten Sie das CLI und das Backend aus derselben Installation zusammen.

#### HomeBrew CLI {/* #homebrew-cli */}

Installieren oder verwalten Sie das Homebrew CLI mit `brew install aipoch/tap/open-science`, getrennt vom Desktop-Cask. Überprüfen Sie die von Homebrew tatsächlich angebotene Version; Die Formel kann hinter einem GitHub-Release zurückbleiben. Die Installation startet keinen Systemdienst. Wenn Launcher Konflikte haben, inspizieren Sie `type -a open-science` und verwenden Sie `"$(brew --prefix aipoch/tap/open-science)/bin/open-science"` für diese Installation.

#### Linux CLI Pakete {/* #linux-cli-packages */}

Wählen Sie für die Verwendung von Linux-Terminals/Browsern **Open-Science-Cli**, getrennt vom **aipoch-offene Wissenschaft**-Desktoppaket. Laden Sie das passende Paket und `CLI-PACKAGE-SHA256SUMS.txt` von [v1.4.3 Vermögenswerte](https://github.com/aipoch/open-science/releases/tag/v1.4.3) herunter und überprüfen Sie dies vor der Installation.

| Distribution / Architektur | v1.4.3 CLI Vermögensanlage |
| --- | --- |
| Debian / Ubuntu, x64 | `open-science-cli_1.4.3_amd64.deb` |
| Debian / Ubuntu, ARM64 | `open-science-cli_1.4.3_arm64.deb` |
| Fedora, x64 | `open-science-cli-1.4.3-1.x86_64.rpm` |
| Fedora, ARM64 | `open-science-cli-1.4.3-1.aarch64.rpm` |

Installieren Sie die heruntergeladene Datei mit dem entsprechenden Paketmanager. Diese Beispiele verwenden x64; Verwenden Sie gegebenenfalls den ARM64-Dateinamen.

```bash
# Debian / Ubuntu
sudo apt install ./open-science-cli_1.4.3_amd64.deb
# Fedora: use this instead of the apt command
sudo dnf install ./open-science-cli-1.4.3-1.x86_64.rpm
```

Führen Sie `open-science-cli start --no-open`, dann `open-science-cli status --json`. Verwenden Sie nach der Ausführung `open-science-cli url`, um die authentifizierte lokale Weboberfläche zu öffnen; Halten Sie diese URL privat. Fahren Sie mit [CLI Setup](../reference/cli.md#terminal-setup) für die Modellkonfiguration und `doctor`-Prüfungen fort und ersetzen Sie `open-science` durch `open-science-cli` in diesen Befehlen.

Das Paket bündelt Node, das Backend und die Web-Benutzeroberfläche. Es installiert weder Python/R noch erstellt es einen automatisch gestarteten Systemdienst. Die OS-Anmeldedatenspeicher- und Sandbox-Voraussetzungen gelten weiterhin; siehe [Headless Linux-Zugangsdaten](../reference/server.md). Verwenden Sie `open-science-cli` explizit, wenn auch ein Desktop-Launcher installiert ist.

Bevor Sie das Paket aktualisieren oder entfernen, beenden Sie die Arbeit und stoppen Sie **jedes Profil, das von diesem Paket gestartet wurde**. Installieren Sie das nächste heruntergeladene Paket über apt/dnf; Es gibt kein AIPOCH apt/dnf-Repository, das von dieser Installation konfiguriert wurde. Paketentfernung bewahrt Forschungsdaten und Anmeldeinformationen. Der [Offizielle Paketanleitung](https://github.com/aipoch/open-science/blob/v1.4.3/docs/standalone-runtime.md#linux-cli-distribution-packages) beschreibt Befehlskonflikte und Plattformanforderungen.

### Laufen Sie von der Quelle {/* #run-from-source */}

Sie benötigen Git, Node.js 24, npm und die Plattformbauvoraussetzungen für Electron. Installieren oder wählen Sie ein Agent-Framework in der Anwendung aus. Während der Installation generiert das Repository den Prisma Client, wendet App-Patches an und bereitet native Electron-Abhängigkeiten vor.

Wählen Sie für eine reproduzierbare Quellinstallation das vorgesehene Release-Tag aus [Changelog](../changelog/v1.4.3.md), bevor Sie Abhängigkeiten installieren. Ein Standardklon folgt dem Branch und nicht einem festen Release. Notieren Sie die ausgewählten Tag-, Source-Commit- und Runtime-Versionen, damit eine andere Person die Umgebung reproduzieren kann.

Ersetzen Sie `RELEASE_TAG` unten durch das genaue Tag, das auf dem ausgewählten Release angezeigt wird (einschließlich des führenden `v`). Um der laufenden Entwicklung zu folgen, lassen Sie stattdessen `--branch RELEASE_TAG --depth 1` weg; Dieser Checkout folgt dem Default Branch.

```bash
git clone --branch RELEASE_TAG --depth 1 https://github.com/aipoch/open-science.git
cd open-science
npm install
npm run dev
```

Vor dem Verpacken eines Produktions-Builds führen Sie Folgendes aus:

```bash
npm run build
```

Verwenden Sie die package.json und [Standalone Runtime Guide](https://github.com/aipoch/open-science/blob/v1.4.3/docs/standalone-runtime.md) des ausgewählten Tags für seine Build-Ziele und Abhängigkeiten. `npm run dev:web` entwickelt den Node/Web-Eingangspunkt; `npm run dev` bereitet auch den Desktop-Client vor. Verwenden Sie ein isoliertes Konfigurationsverzeichnis, um Testdaten getrennt zu halten.

## Vollständige Ersteinrichtung {/* #complete-first-time-setup */}

### Voraussetzungen für den ersten Start {/* #external-services-and-runtimes */}

| Leistungsfähigkeit | Erforderlich? | Zweck |
| --- | --- | --- |
| Integrierter Open-Science Agent | Enthalten; Standard bei neuer Einrichtung | Führt Gespräche ohne separate Installation eines Agent-Frameworks aus |
| Codex / Claude Agent / OpenCode / CodeBuddy / Pi | Optional | Laufzeit nur installieren oder erkennen lassen, wenn ein externes Framework gewählt wird |
| Zugang zu Modellen | Erforderlich für Agentenanfragen | Ein unterstütztes Abonnement oder API-Anbieter; Der Abonnementzugriff erfordert keinen separaten API-Schlüssel |
| Python oder R | Fakultativ | Läuft Notebook-Code aus; Verwenden einer erkannten Systemumgebung oder einer App-verwalteten Umgebung |
| Netzwerkzugriff | Empfohlen | Installiert Laufzeiten und verbindet Anbieter, GitHub, Remotedienste und MCP Connectors |
| SSH-Host | Fakultativ | Führt Remote-Jobs aus und ruft Ergebnisse über das Compute-Panel ab |

### Lokale Daten {/* #local-data */}

Der Setup-Assistent zeigt den verwalteten Datenspeicherort für große Forschungsdateien wie Artefakte, Notebook-Dateien und Umgebungen an. Anwendungseinstellungen und Konversationshistorie bleiben am Konfigurationsort. Das Verschieben des Forschungsdatenstandorts ist kein vollständiges Anwendungs-Backup. Halten Sie es vom Quell-Repository getrennt; Verwenden Sie [Speicher](storage.md), um es zu verschieben, anstatt interne Dateien manuell zu verschieben, während die App ausgeführt wird.

## Bestätigen Sie, dass die App bereit ist {/* #installation-is-complete-when */}

Die Anwendung öffnet sich, die erforderlichen Umgebungsprüfungen sind bestanden, der gewählte Agent ist bereit und aktiv, und die Modellverbindung ist geprüft. Open-Science Agent ist in der Anwendung enthalten; nur ein gewähltes externes Framework erfordert eine separate Installation oder Erkennung. Python/R-Setup ist zusätzlich nur für Arbeiten erforderlich, die diese Sprachen ausführen. Das Öffnen einer CSV- oder PDF-Vorschau validiert keine Notebook-Laufzeit. Folgen Sie [Ersteinrichtung](./onboarding.md), dann [Anbieter und lokales Modell-Setup](./providers.md).

## Überprüfen Sie nach Anwendungsupdates {/* #choose-a-reproducible-version-and-update-deliberately */}

Lesen Sie in **Settings → General** die installierte Version und verwenden Sie **Check now**, um die Verfügbarkeit der Updates zu überprüfen. Überprüfen Sie die aufgeführte Version, bevor Sie sie installieren, und beenden Sie zuerst die aktive Arbeit. Ein Build einer Entwicklungsquelle kann Updates unterschiedlich von einer verpackten Installation melden. Bewahren Sie eine Kopie wichtiger exportierter Ergebnisse vor einem Update auf; Benennen Sie die internen Datenverzeichnisse der Anwendung nicht um.

Aus 1.0 wird `open-science update` entfernt. Aktualisieren Sie die App über ihre Desktop-Steuerelemente oder das offizielle Installationsprogramm und aktualisieren Sie eine CLI-Installation über den Installer / Paketmanager, der sie besitzt. Wenn **Check now** noch kein veröffentlichtes Release anbietet, überprüfen Sie die offizielle Release-Seite; Das Löschen der Konfiguration oder das Zurücksetzen der App fördert keinen Update-Kanal.

<PlatformContent platform="macos">

Wenn **Installieren Sie Open-Science vor dem Aktualisieren** angezeigt wird, läuft die App von einem schreibgeschützten Speicherort aus. Wählen Sie **In „Programme“ installieren** oder verschieben Sie die App dort im Finder. Verwenden Sie nach der Installation **Neustart** oder beenden Sie diese Kopie und öffnen Sie die Kopie in Anwendungen erneut und suchen Sie dann erneut nach Updates. **Weiter verwenden** hält die aktuelle Kopie offen; Es macht diesen standort nicht aktualisierbar. Wenn die Installation fehlschlägt, folgen Sie dem angezeigten Fehler, bevor Sie erneut versuchen.

</PlatformContent>

<PlatformContent platform="windows">

Die Neuinstallation behält vorhandene Daten bei. Wenn Sie nach einem Datenproblem bewusst einen Neuanfang benötigen, siehe [Lokale Windows-Daten zurücksetzen](troubleshooting.md#windows-data-reset). Dieses separate Tool löscht Daten; Es ist nicht Teil eines gewöhnlichen Updates.

</PlatformContent>

## Fehlerbehebung Installation und Start {/* #first-checks-when-startup-fails */}

| Wo es scheitert | Erste Kontrollen |
| --- | --- |
| Desktop-Installationsprogramm oder App-Start | Überprüfen Sie die Paketquelle, die Betriebssystem- und CPU-Architektur und lesen Sie dann die Eingabeaufforderung des Betriebssystems. |
| Quelleninstallation | Bestätigung `node --version` und `npm --version`, und das `npm install` abgeschlossen. Wiederholen Sie eine unterbrochene Abhängigkeitsinstallation. |
| Ersteinrichtung | Lesen Sie den fehlgeschlagenen Umwelt-Check und lösen Sie die angegebene Anforderung, bevor Sie fortfahren. |
| Erster Agent Request | Bestätigen Sie einen Active/Ready Agent und führen Sie **Test connection** auf der Modellseite. |
| Provider oder lokale Browserverbindung | Überprüfen Sie den gemeldeten Port-, Proxy- oder Zertifikatsfehler; siehe [Fehlerbehebung](troubleshooting.md). |

## Produktname nach v0.31.0 {/* #product-name */}

Die aktuelle Schnittstelle und neue Pakete verwenden **Open-Science** konsequent. Das Upgrade bewahrt vorhandene Installationsnamen und -standorte, Forschungsdaten, Anmeldeinformationen und Einstellungen. Ein älterer Installationspfad, der `Open Science` enthält, ist an sich kein Upgrade-Fehler. Namen Sie die Datenordner nicht um oder verschieben Sie sie nicht so, dass sie dem neuen Anzeigenamen entsprechen.

## Upgrade auf 1.0 und Kompatibilität verstehen {/* #version-compatibility */}

1. Beenden Sie die aktive Recherche und sichern Sie das Konfigurationsverzeichnis sowie einen separat konfigurierten Datenspeicherort. Ein `.science` Export ist kein Backup des gesamten Profils.
2. Schließen Sie Desktop-/Backend-Instanzen mit der Installation und aktualisieren Sie dann über das offizielle Installationsprogramm. Bewahren Sie das ursprüngliche Profil, die Daten und den OS-Anmeldedatenspeicher auf.
3. Öffnen und überprüfen Sie die Version, Projekte, Sitzungen, Dateien, Modell und Laufzeiten, bevor Sie fortfahren. Ein binäres Downgrade führt nicht zum Zurücksetzen von Daten; Ältere Binärdateien lesen möglicherweise keine neueren gespeicherten Daten.

1.0 behält bestehende historische Upgrade- und Importpfade bei; die Versionsnummer erfordert kein Zurücksetzen des Profils. Die [1.x Kompatibilitätsrichtlinie](https://github.com/aipoch/open-science/blob/v1.3.0/docs/compatibility.md) umfasst dokumentierte CLI/SDK- und Task-Automatisierungsschnittstellen, Vorwärtsimporte von gültigen `.science`-Paketen und unterstützte Profil-Upgrades. Es garantiert keine identischen Modellantworten, Verfügbarkeit von Drittanbietern oder deterministische Reproduktion einer ganzen Forschungssitzung oder plattformübergreifende Übertragung von OS-geschützten Anmeldeinformationen. Sicherheitskorrekturen zielen auf die neueste stabile Version ab.

## Installieren Sie den CLI mit npm {/* #npm-cli */}

Verwenden Sie Node.js **22.13 oder höher** für das veröffentlichte CLI/Backend-Paket. Installieren und prüfen Sie in einem Terminal die aufgerufene Version:

```bash
npm install --global --include=optional @aipoch/open-science@1.4.3
open-science version --json
open-science help
```

Folgen Sie dann [Terminaleinrichtung](../reference/cli.md#terminal-setup), um ein Profil zu initialisieren, sein Backend zu starten und ein Modell zu konfigurieren. Die Installation allein meldet Sie nicht an oder installiert Python/R. Wenn ein Desktop- oder Homebrew-Launcher bereits den gleichen Befehlsnamen verwendet, prüfen Sie, welche ausführbare Datei Ihre Shell auswählt, bevor Sie fortfahren. Stoppen Sie jedes Backend einer Anlage, bevor Sie diese Anlage aktualisieren. behält sein Profil bei und aktualisiert es über seinen ursprünglichen Paketmanager.

## Folgen Sie einem Update bis zur Installation {/* #update-progress */}

Lesen Sie in **Settings → General** die installierte Version und wählen Sie **Check now**. Überprüfen Sie die angebotene Version und den Download- und Vorbereitungszustand des Update-Dialogs. Der Download-Abschluss ist kein Installationsabschluss; Überprüfen Sie die installierte Version nach dem Relaunch. Unter Windows zeigt das Installationsprogramm den Fortschritt automatischer Updates an. Öffnen Sie die App erst nach Abschluss erneut.

Bei unterstützten stabilen Paketinstallationen steuert **Automatically download updates** die Vorbereitung im Hintergrund und ist standardmäßig aktiviert. Sie können die Option ausschalten und weiterhin manuell prüfen und herunterladen. Automatische Downloads erfordern eine nachweislich uneingeschränkte Verbindung ohne volumenabhängige Abrechnung und ausreichend freien Speicherplatz. Kann der Netzwerkstatus nicht bestätigt werden, fehlt Speicherplatz oder ist das Verzeichnis nicht beschreibbar, verwenden Sie die manuelle Installation.

| Plattform | Zulässiges automatisches Verhalten | Wann Sie die manuelle Installation verwenden sollten |
| --- | --- | --- |
| macOS | Ein berechtigtes vorbereitetes Update kann installiert werden, wenn Sie die App beenden | Nur schreibgeschützte Volumes, App-Translokation, nicht beschreibbare Installationen oder nicht unterstützte Kanäle |
| Windows | Bereiten Sie ein Update für den nächsten Start vor, sobald der Arbeitsbereich fertig ist und der Desktop im Hintergrund im Leerlauf ist | Die Vorbereitung wird blockiert, der Kanal wird nicht unterstützt oder der Installateur wird stattdessen angeboten |
| Linux AppImage | Bereiten Sie das Next-Launch-Update im Hintergrund vor; den bestehenden AppImage-Pfad beibehalten | Der Update-Cache ist nicht beschreibbar, der Speicherplatz ist unzureichend oder das Paketformat wird nicht unterstützt |

Beenden Sie die aktive Arbeit und ermöglichen Sie, dass die Notebook-Bereinigung abgeschlossen wird, bevor Sie aufhören oder neu starten. Verwenden Sie **Restart to update** oder **Open installer** gemäß dem Dialog, und überprüfen Sie dann die Version und die Originalprojekte. Linux DEB und eigenständige CLI-Installationen folgen ihren eigenen [Installationskanal](#manual-update); Ein Web Workspace ist kein Desktop Auto-Updater.

Wenn die Vorbereitung fehlschlägt oder die automatische Installation nicht verfügbar ist, verwenden Sie **Installation instructions** und das offizielle Paket. Erzwingen Sie nicht, dass die App während der Bereinigung geschlossen wird.

## Installieren Sie ein Update manuell {/* #manual-update */}

Im Update-Dialog öffnen **Installation instructions**. Verwendung **Download from website** Wenn Sie kein Paket haben. Für einen bestätigten heruntergeladenen Installer wählen Sie **Show in Finder**, **Show in File Explorer** oder **Show in file manager**abhängig von der Plattform. Halten Sie diesen Ordner offen, während Sie die App beenden.

Speichern Sie Arbeit und warten Sie, bis die aktive Installation oder Bereinigung abgeschlossen ist, bevor Sie ein anderes Installationsprogramm starten. Öffnen Sie auf macOS das DMG oder öffnen Sie das Paket und ersetzen Sie Open-Science in Applications. Führen Sie unter Windows das Installationsprogramm mit dem vorhandenen Installationsordner aus. Installieren Sie unter Linux die passende DEB oder ersetzen Sie das AppImage und behalten Sie die ausführbare Berechtigung bei. Folgen Sie den Anweisungen für Ihr tatsächliches Paketformat.

Wenn das Installationsprogramm fehlt oder sich geändert hat, laden Sie es erneut herunter; das Offenlegen eines Pakets führt es nicht aus. Open Open-Science und Check **Settings → General**bestätigen Sie dann Ihre ursprünglichen Projekte und Daten. Beim Aktualisieren von Standalone-CLI-Dateien, zuerst [Überprüfen Sie, ob alle betroffenen Dienste gestoppt wurden](../reference/server.md#application-update-behavior).

## Überprüfen Sie Forschungsdaten nach einem Windows-Update {/* #windows-update-data */}

Das Windows-Installationsprogramm v1.0.6 speichert Forschungsdaten, die neben der Anwendung gespeichert sind, und behebt die Installation in tiefen Ordnerpfaden. Beenden Sie aktive Arbeit, halten Sie ein Backup wichtiger Projekte und verwenden Sie dann das offizielle Installationsprogramm für das Update. Nach Wiedereröffnung überprüfen **Settings → Storage**Öffnen Sie ein bestehendes Projekt und bestätigen Sie, dass seine Dateien verfügbar sind, bevor Sie eine Aufgabe wieder aufnehmen.

Der Konservierungs-Fix ist kein Backup oder eine Berechtigung, verwaltete Daten von Hand zu verschieben. Verwendung der [Lagerungskontrollen](storage.md) Wenn Sie Ihren Standort ändern.

## Blocker für die Aktualisierungsvorbereitung behandeln {/* #update-preparation */}

Beenden Sie die aktive Arbeit, bevor Sie ein Update installieren. Wenn die Vorbereitung einen Blockierungsprozess benennt, schließen Sie das betreffende Programm normal und versuchen Sie es erneut. Vermeiden Sie es, nicht verwandte Prozesse zum Aufhören zu zwingen. v1.0.8 korrigiert mehrere macOS- und Windows-Belegungsprüfungen; Der verbleibende Blocker des Dialogs braucht noch Aufmerksamkeit.

Wenn die automatische Installation nicht verfügbar ist, verwenden Sie den manuellen Installations-Hilfelink in **Settings → General**, laden Sie das passende offizielle Paket herunter und überprüfen Sie die Prüfsumme. Bestätigen Sie nach dem Relaunch die installierte Version und die Originalprojekte. Wenn die Wiederherstellung fehlschlägt, sammeln Sie das Diagnoseprotokoll von General; Es behält den zugrunde liegenden Fehler für die Fehlerbehebung.

### macOS Differential Downloads {/* #differential-updates */}

Ab v1.3.5 verwenden macOS-Updates signierte **Sparkle delta**-Pakete statt ZIP-Blockmaps. Der Patch muss zur installierten Version passen und die Prüfung bestehen. Fehlt ein Delta oder lässt es sich nicht vorbereiten, wird nicht stillschweigend das vollständige Paket heruntergeladen. Lesen Sie die Fehlermeldung, wiederholen Sie vorübergehend fehlgeschlagene Downloads oder nutzen Sie das [offizielle Installationsprogramm](#manual-update). Prüfen Sie nach dem Neustart Version und vorhandene Projekte. Die automatische Installation folgt weiterhin den [Plattform- und Kanalbedingungen](#update-progress).

## Update von v1.3.0, wenn die Installation blockiert ist {/* #update-from-130 */}

Wenn v1.3.0 sagt, dass ein anderer Prozess die Installation auch nach Abschluss der aktiven Arbeit verwendet, hat der Updater möglicherweise einen app-eigenen Hintergrundprozess mit einem externen Blocker verwechselt. Laden Sie das offizielle v1.3.1-Paket für Ihre Plattform herunter, beenden Sie Open-Science vollständig und beenden Sie den Hintergrunddienst und folgen Sie dann dem [manuelle Installationsschritte](#manual-update). Für ein CLI-verwaltetes Profil überprüfen Sie [Betriebszustand und Stillstand](../reference/server.md#lifecycle-commands), bevor Sie Dateien ersetzen.

Öffnen Sie die App erneut, bestätigen Sie v1.3.1 in **Settings → General** und überprüfen Sie Ihre ursprünglichen Projekte und Ihren Datenstandort. Profile und Forschungsdaten werden beibehalten. Dieser Fix gilt für Updates, die von v1.3.1 aus gestartet wurden; Ein neu heruntergeladenes Paket kann den Updater, der noch in v1.3.0 ausgeführt wird, nicht ändern.
## Windows Updates von v1.3.4 {/* #windows-134 */}

v1.3.4 erkennt den eingebauten Agent und Image-Helfer während der Update-Vorbereitung als App-eigene Prozesse. Wenn ein älterer Updater nach Abschluss der Arbeiten noch einen dieser Updater als Blocker meldet, verwenden Sie den [amtliches Handbuch](#manual-update), anstatt wiederholt das Beenden von Prozessen zu erzwingen. Bestätigen Sie die Version und die Originalprojekte nach dem Relaunch; Das neue Paket kann einen Updater, der noch in einer älteren Version läuft, nicht reparieren.

Stabile Windows Updates stellen kompakte Installer Deltas in v1.3.4 wieder her. v1.3.3 verwendet einen Full-Installer. Ein Full-Package-Download kann immer noch ein Fallback sein und an sich kein Fehler anzeigen.

## Speicherplatz für ein verifiziertes macOS-Update {/* #verified-update-cache */}

macOS rekonstruiert und überprüft ein Update in einem Installations-Scope-Cache, bevor die installierte App ersetzt wird. Halten Sie zusätzlichen freien Speicherplatz während der Vorbereitung verfügbar. Wenn die Vorbereitung fehlschlägt, bleibt die installierte App unberührt; beheben Sie das angezeigte Speicher-/Download-Problem und versuchen Sie es erneut. Die vorbereitete Kopie bleibt zwischengespeichert, bis eine spätere Aktualisierung sie ersetzt, so dass die Fertigstellung des Updates nicht sofort den gesamten Vorbereitungsraum freigibt. Löschen Sie keine Live-Installationsdateien, um diesen Speicherplatz wiederherzustellen.
