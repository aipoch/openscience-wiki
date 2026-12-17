---
title: "Anbieter und lokales Modell-Setup"
last_update:
  date: '2026-12-17'
---

import Screenshot from '@site/src/components/Screenshot';

import ToolOperationGroup from '@site/src/components/ToolOperationGroup';

# Anbieter und lokales Modell-Setup {/* #provider-and-local-model-setup */}

## Wählen Sie eine Zugangsmethode {/* #choose-an-access-method */}

![Cloud- und lokale Modellanbieter in Open-Science v1.3.5](/img/open-science/v1.3.5/provider-picker.webp)

Wählen Sie unter **Settings → Model → Add provider** ein Abonnement, eine offizielle API, ein Cloud-Gateway, eine lokale Voreinstellung oder **Custom Gateway**. Die Auswahl hängt vom aktiven Agent ab. Verwenden Sie die passende Voreinstellung und prüfen Sie die Protokollkompatibilität vor dem Speichern.

| Wahlmöglichkeit | Was Sie brauchen | Prüfung vor Fortführung |
| --- | --- | --- |
| Codex-Abonnement | Eine kompatible Codex-Anmeldung | Inspektion der `Codex authentication` Auswahl; Importieren bestehender Zugriffskopien Authentifizierung in Open-Science |
| Offizielle API | Zugriff auf den Anbieter und das gewählte Modell | Prüfen Sie Anbieter, Region und einen gegebenenfalls erforderlichen API-Schlüssel; Kilo unterstützt auch anonymen Zugriff |
| Benutzerdefiniertes Gateway | Ein kompatibler Endpunkt, genaue Modell-ID und bei Bedarf ein API-Schlüssel | Bestätigen Sie das API-Format und die unterstützten Modellfunktionen mit dem Gateway-Operator |

Wählen Sie **Import existing Codex sign-in**, um eine funktionierende lokale Anmeldung in Open-Science zu kopieren. Der Import kann eine kompatible nicht geheime Loopback-Route umfassen; andere globale Konfiguration, Skills und Sitzungen bleiben getrennt. Behalten Sie unter **Advanced settings → Transport** **Auto (recommended)** bei, es sei denn, Ihre Verbindung erfordert einen anderen Transport.

## Wählen Sie eine Provider-Region oder ein kostenloses Katalogmodell {/* #provider-regions */}

Wählen Sie für **SenseNova** **China** oder **Global** im Anbieterformular, bevor Sie ein Modell auswählen. Verwenden Sie den API-Schlüssel für diese Region, überprüfen Sie die resultierende Modellliste, wählen Sie **Save** aus und warten Sie auf die Verbindungsvalidierung, bevor die Änderung festgelegt wird. Das Wechseln von Regionen kann sowohl das Endpunkt- als auch das verfügbare Modell ändern; ein Schlüssel- oder Modellname aus der anderen Region funktioniert möglicherweise nicht.

Für Gateways wie **OpenRouter** oder **OpenCode Zen** wählen Sie ein kostenloses Modell nur dann aus, wenn genau dieser Eintrag für das aktive Framework angeboten wird. Verwenden sie das konto und die für den dienst erforderlichen anmeldeinformationen. Ein kostenloser Katalogeintrag beseitigt keine Nutzungsbeschränkungen oder stellt Unterstützung für jedes Tool oder jede Bildeingabe her. Füge `:free` nicht an eine beliebige Modell-ID an. Senden sie eine kleine anfrage und überprüfen sie das zurückgegebene modell und ergebnis, bevor sie die verbindung für die forschung verwenden.

## Verbinden Sie ein bestehendes Codex-Abonnement {/* #connect-an-existing-codex-subscription-verified-procedure */}

1. Öffnen Sie **Settings → Model → Add provider**.
2. Setzen Sie **Provider type** auf **Codex subscription**.
3. Wählen Sie in **Codex authentication** **Import existing Codex sign-in**. Dies erfordert eine verwendbare Anmeldung auf diesem Computer. Es kopiert die Authentifizierung in das Anwendungsprofil; Es importiert nicht Ihre anderen Codex-Sitzungen oder Skills.
4. Wählen Sie **Save**. Warten Sie, während die Anbieterzeile **Testing…** anzeigt; Eine gespeicherte Zeile allein ist nicht der Erfolgscheck.
5. Bestätigen Sie **Connection verified** und **Authentifizierung importiert in Open-Science** in der Anbieterzeile. Die freigegebene Schnittstelle kann den Produktnamen ohne Bindestrich anzeigen.
6. Wählen Sie in **Main model** ein verfügbares Abonnementmodell aus. Wählen Sie beispielsweise einen verfügbaren **gpt-5.6-sol**-Eintrag aus, wenn Ihr Konto ihn anbietet. Überprüfen Sie den Modellnamen und den Anbieter zusammen, insbesondere wenn mehrere Anbieter ähnlich benannte Modelle anbieten.
7. Öffnen Sie ein Projekt und senden Sie eine begrenzte Anfrage. Ein Verbindungstest überprüft die Authentifizierung, während eine tatsächliche Antwort den Anforderungspfad überprüft. Bestätigen Sie die Antwort und jede Tool-Permission-Anfrage erscheint in dieser Sitzung.

![Codex-Abonnement verifiziert und Hauptmodell ausgewählt](/img/open-science/walkthrough-2026-09-08/70-codex-subscription-connected.webp)

| Anbieterleitungskontrolle | Verwenden Sie es, wenn | Erfolgskontrolle |
| --- | --- | --- |
| **Check Codex login** | Möglicherweise ist die gespeicherte Verbindung abgelaufen. | Die ausstehende Überprüfung wird in den angezeigten verifizierten oder fehlgeschlagenen Zustand überführt. |
| **Re-import Codex login** | Sie haben die externe Anmeldung aktualisiert und möchten die Anwendungskopie aktualisieren. | Die Authentifizierung wird importiert und erneut überprüft. |
| **Edit** | Sie müssen die Authentifizierungs- oder Transporteinstellungen überprüfen. | Wählen Sie Speichern und warten Sie auf eine erfolgreiche Validierung, bevor die Bearbeitung vorgenommen wird. |
| **Delete** | Ein ungenutzter Anbieter sollte entfernt werden. | Die Verfügbarkeit hängt davon ab, ob der Anbieter noch benötigt wird; Eine aktive Abhängigkeit kann eine Löschung verhindern. |

Wenn Import meldet, dass ein dateigestütztes Codex-Login fehlt, melden Sie sich über den unterstützten Codex-Flow an und wiederholen Sie **Re-import Codex login**. Ein Login, das nur in einem externen Anmeldedatenspeicher gespeichert wird, ist nicht unbedingt eine importierbare Datei.

Interpretieren Sie **Testing…** nicht als Fehler oder **Connection verified** als Beweis dafür, dass jedes aufgelistete Modell und Tool ausgeführt werden kann. Wenn der Import fehlschlägt, füllen Sie den unterstützten Codex-Anmeldefluss aus und wiederholen Sie ihn erneut; Fügen Sie die Authentifizierung JSON nicht in eine Aufforderung oder Dokumentation ein.


Die Agent Runtime führt die Arbeit aus; Der Modellanbieter liefert das Modell. Die Installation von Codex verbindet nicht automatisch einen Anbieter. Beim erstmaligen Setup folgt diese Seite der Agent Runtime. Öffnen Sie nach der Einrichtung **Settings → Model**, um den Providerzugriff zu verwalten.

## Aktualisieren oder Entfernen eines API-Anmelders {/* #update-or-remove-an-api-credential */}

Nachdem Sie einen Schlüssel am Dienst geändert haben, suchen Sie den Anbieter in **Settings → Model**, wählen Sie **Edit**, geben Sie den Ersatz in **API key** ein und wählen Sie **Save** aus. Wenn Sie dieses Feld leer lassen, bleibt der vorhandene Schlüssel erhalten; Sie klärt es nicht. Die Verbindung wird getestet, bevor der Edit festgelegt wird. Wenn die Authentifizierung fehlschlägt, überprüfen Sie den Endpunkt, das Konto, zu dem der Schlüssel gehört, und seine Gültigkeit, bevor Sie es erneut versuchen.

Nach **Connection verified**, füllen Sie eine kleine Anfrage mit diesem Anbieter. Entfernen Sie einen nicht verwendeten Anbieter mit **Delete** und überprüfen Sie seinen Namen in der Bestätigung. Durch das Entfernen der Anwendungskonfiguration wird der Schlüssel im Dienst nicht widerrufen.

## Custom Gateway: jedes sichtbare Feld {/* #custom-gateway-every-visible-field */}

![Erforderliche Feldfehler im benutzerdefinierten Gateway-Formular](/img/open-science/walkthrough-2026-09-08/08-model-required-fields.webp)

Beginnen Sie mit der Auswahl von `Custom Gateway`. Durch Ändern des Anbietertyps kann der Anzeigename aus der vorherigen Auswahl beibehalten werden, also überprüfen Sie den Namen, anstatt anzunehmen, dass er zurückgesetzt wurde.

| Feld oder Steuerung | Input und Verhalten |
| --- | --- |
| `Provider type` | Wählen Sie die Anbieterfamilie aus und ändern Sie die sichtbare Form |
| `Name` / `Provider name` | Optionaler Anzeigename wie z.B. `Research gateway`; keine Modellkennung |
| `Base URL` | Erforderliche Basisadresse des Gateways. HTTPS bevorzugen. Validiertes entferntes HTTP ist mit Klartextwarnung möglich; Speichern teilt den Zugriff mit Agent/Notebook. Tatsächliche Betreiberadresse verwenden. |
| `API format` | Wählen Sie Chat-Komplettionen, Nachrichten oder Antworten aus; die angezeigte Route hilft, das entsprechende Protokoll zu identifizieren |
| `API key` | Erforderlich für Remote-Gateways; optional für ein lokales Loopback-Gateway, das keine Authentifizierung benötigt. Geben Sie einen echten Anmeldenachweis ein, wenn Ihr lokaler Server einen benötigt |
| Auge/ `Show API key` | die Sichtbarkeit der aktuellen Schlüsseleingabe umschaltet; Halten Sie es verborgen, bevor Sie den Bildschirm erfassen oder teilen |
| `Model` | Erforderliche genaue Modellkennung, die vom Endpunkt akzeptiert wird; Screenshots `demo-model` ist nur ein Platzhalter |
| `Context window` | optionale Kontextgrenze des Modells; Blank fordert den Provider Default |
| Kontextvorgaben | `32K`, `64K`, `128K`, `200K`, `256K`, `1M`; Auswahl `128K` Füllungen `128000` |
| `Advanced settings` | Erweitert oder zusammenbricht Fähigkeit und Token-Limit-Felder |
| `More information` (`i`) | Öffnet kontextuelle Hilfe neben dem zugehörigen Label |
| `Back` | Rückkehr zur Agent Runtime; Der Assistent besitzt den Formularentwurf, damit er überleben kann, zurück zu navigieren |
| `Test & continue` | Validiert erforderliche Felder und testet dann den Anbieter, bevor er gültige Einstellungen festlegt; Vorauszahlungen nach erfolgreicher anwendbarer Validierung |

Die drei API-Formate, die im Menü angezeigt werden, sind:

- **Chat-Ergänzungen** — `/v1/chat/completions`.
- **Messages** — `/v1/messages`.
- **Antworten** — `/v1/responses`.

Dies sind Protokollauswahlen, keine Anweisungen zum Anfügen jeder aufgelisteten Route an die Basis-URL. Ein Gateway kann ein Format unterstützen, ohne die anderen zu unterstützen.

<ToolOperationGroup>
<summary>Fortgeschrittene Felder und bedingte Kontrollen</summary>

Bei entferntem HTTP Hinweis prüfen, Verbindung validieren und Anbieter speichern. Bei fehlender Freigabe erneut prüfen und speichern. [Zugriff und Widerruf](network.md#model-destinations).

### Fortgeschrittene Felder und bedingte Kontrollen {/* #advanced-fields-and-conditional-controls */}

| Feld oder Steuerung | Wie man es einstellt |
| --- | --- |
| `Image input` | Nur aktivieren, wenn sowohl Gateway als auch ausgewähltes Modell Bildinhalte akzeptieren |
| `Thinking mode` | Aktivieren Sie nur, wenn das Gateway / Modell Denk- oder Aufwandskontrollen akzeptiert |
| `Supported effort levels` | Erscheint mit dem Denken aktiviert; Wählen Sie die tatsächlich unterstützten Ebenen aus, anstatt sie aus einem Modellnamen abzuleiten |
| `Reasoning request format` | Erscheint für Chat-Ergänzungen mit aktiviertem Denken; Wählen Sie aus, wie das Gateway Aufwandsparameter erwartet |
| `Maximum input tokens` | Fakultativer separater Input-Grenzwert; blank verwendet den Provider Default. Voreinstellungen: 32K, 64K, 128K, 200K, 256K, 1M |
| `Maximum output tokens` | Fakultative getrennte Output-Grenze. Voreinstellungen: 4K, 8K, 16K, 32K, 64K, 128K |

Aktivieren Sie **Thinking mode**, um unterstützte Aufwandsstufen zu konfigurieren. Wählen Sie für **Chat-Ergänzungen** auch das von Ihrem Endpunkt unterstützte Format für die Begründungsanforderung aus. Diese Deklarationen müssen den API-Fähigkeiten des Anbieters entsprechen.


</ToolOperationGroup>

### Testen Sie die Gateway-Konfiguration {/* #reproduce-the-form-walkthrough */}

1. Wählen Sie Custom Gateway und erweitern Sie die erweiterten Einstellungen.
2. Geben Sie die Basis-URL und die genaue Modell-ID ein, die vom Gateway-Betreiber bereitgestellt wird, sowie bei Bedarf einen API-Schlüssel. Fehlende erforderliche Felder erzeugen Inline-Fehler und halten Sie auf dieser Seite.
3. Geben Sie einen erkennbaren Anzeigenamen ein. Geben Sie für eine echte Verbindung den tatsächlichen Endpunkt und das von Ihrem Provider bereitgestellte Modell ein; Demonstrationsplatzhalter können einen Anschlusstest nicht bestehen.
4. Wählen Sie eine Kontextvoreinstellung und bestätigen Sie den numerischen Wert.
5. Aktivieren Sie den Denkmodus nur, wenn er unterstützt wird, und prüfen Sie dann die neu sichtbaren Aufwandsfelder. Das Ändern des API-Formats kann die verfügbaren Felder ändern.
6. Wenn ein Schlüssel erforderlich ist, geben Sie ihn privat ein und halten Sie ihn verborgen. Wählen Sie `Test & continue` aus, wenn Sie für eine Provider-Anfrage bereit sind.
7. Warten Sie auf das Ergebnis. `Testing connection…` zeigt anstehende Validierung an; Wiederholte Klicks sind deaktiviert. Subskriptionsflüsse verwenden stattdessen `Sign in & continue`, `Waiting for sign-in…` und `Cancel sign-in`, wo zutreffend.

## Verbinden eines lokalen Modell-Endpunkts {/* #connect-a-local-model-endpoint */}

<p className="example-label"><strong>Beispiel</strong> Verbinden Sie ein lokales Qwen-Modell über Ollama</p>

Ein lokaler Modellserver läuft unabhängig von Open-Science. Nutzen Sie für neue Verbindungen die passende [lokale Voreinstellung](#gateway-local-presets). Das folgende Beispiel behält die **Custom Gateway**-Verbindung mit Ollama und OpenCode bei. Ein Python-Notebook-Interpreter installiert keinen Modellserver.

### Starten Sie den Server und laden Sie das Modell {/* #start-the-server-and-download-the-model */}

Installieren Sie [Ollama](https://ollama.com/download) und starten Sie dann einen lokalen Testserver in einem Terminal:

```sh
OLLAMA_HOST=127.0.0.1:11435 OLLAMA_CONTEXT_LENGTH=32768 ollama serve
```

Halten Sie das Terminal offen. Laden Sie das Modell in einem anderen Terminal auf diesen Server herunter:

```sh
OLLAMA_HOST=127.0.0.1:11435 ollama pull qwen3:0.6b
```

Warten Sie, bis der Download abgeschlossen ist. Wenn der Server läuft, aber das angeforderte Modell nicht vorhanden ist, kann Open-Science **Test failed: the configured model was not found.** melden Abschluss des Downloads, bestätigen Sie die genaue Modell-ID und wählen Sie erneut **Test connection** aus.

### Geben Sie die Anbietereinstellungen ein {/* #enter-the-provider-settings */}

Öffnen Sie **Settings → Model → Add provider** und geben Sie ein:

| Feld | Dieses lokale Verbindungsbeispiel |
| --- | --- |
| Anbietertyp | Benutzerdefiniertes Gateway |
| Name | Lokale Qwen Demo |
| Basis-URL | `http://127.0.0.1:11435` |
| API-Format | Chat-Erledigungen ()`/v1/chat/completions`) |
| API-Schlüssel | Lassen Sie diesen nicht authentifizierten Loopback-Endpunkt leer; Verwenden Sie den eigentlichen Berechtigungsnachweis für ein authentifiziertes Gateway |
| Modell | `qwen3:0.6b` |
| Kontextfenster | `32768`, passend zum laufenden Server |
| Erweiterte Einstellungen → Maximale Output-Token | `4096` |
| Bildeingabe / Denkmodus | Aus für diese Verbindung Check |

![Lokale Modelladresse, API-Format und genaue Modell-ID](/img/open-science/non-workflow-completion/08-local-provider-form.webp)

Das Formular ergänzt `/v1`. Ein lokaler Loopback-Server (`localhost`, `127.0.0.1`, `[::1]`) ohne Authentifizierung darf ohne API-Schlüssel bleiben. Entfernte Gateways benötigen einen Schlüssel. HTTPS bevorzugen; gespeichertes entferntes HTTP hat [gemeinsame Netzwerkfreigaben](network.md#model-destinations). Passendes API-Format wählen.

Legen Sie ein Output-Budget fest, das Raum für Input- und Konversationshistorie lässt. OpenCode reserviert ein Ausgabebudget, wenn dieses Feld leer ist; Eine große Reserve kann eine wiederholte Verdichtung in einem kleinen Kontextfenster verursachen. Das deklarierte Kontextfenster muss auch mit der Zuweisung des Modellservers übereinstimmen. Das Ändern des Formulars allein ändert nicht die Laufzeitkonfiguration von Ollama.

### Wählen Sie einen kompatiblen Agenten aus und überprüfen Sie eine Antwort {/* #select-a-compatible-agent-and-check-a-reply */}

Installieren Sie in **Settings → Agent** **OpenCode → App-managed download**, wenn es fehlt, wählen Sie dann seine Karte aus und bestätigen Sie **Switch**. Kehren Sie zu **Model** zurück und wählen Sie das lokale Modell aus. Starten Sie eine neue Konversation mit einer kurzen Verbindungsanforderung, bevor Sie sie für die Forschung verwenden. Überprüfen Sie, ob die Anfrage tatsächlich abgeschlossen ist; Ein gesicherter Anbieter oder ein erfolgreicher Verbindungstest allein führt nicht zu zuverlässigen wissenschaftlichen Überlegungen, Werkzeugnutzung oder Bildunterstützung.

Die Verbindungsüberprüfung wurde mit **Lokales Modell verbunden.** mit dem konfigurierten lokalen Endpunkt und OpenCode abgeschlossen. Es überprüft eine Textanfrage, keine biomedizinische Analyse.

![Prüfung der lokalen Modellverbindung abgeschlossen](/img/open-science/non-workflow-completion/09-local-model-reply.webp)

Halten Sie den Server am Laufen, während Sie das Modell verwenden. Für einen Agenten auf einem anderen Host bezieht sich `localhost` auf diesen Host. Ein Browser, der einen Endpunkt erreicht, beweist nicht, dass der Agent ihn erreichen kann.

### Überprüfen Sie einen tatsächlichen Tool Call {/* #check-an-actual-tool-call */}

<p className="example-label"><strong>Beispiel</strong> Überprüfen Sie den Notebook-Toolaufruf eines lokalen Modells</p>

Verwenden Sie nach der Bestätigung einer Verbindung eine kleine Aufgabe mit einem bekannten Ergebnis, um den Werkzeugpfad zu testen. Bitten Sie den Agenten, dies durch Python Notebook auszuführen, anstatt mentale Arithmetik zurückzugeben:

```python
print(8664 + 18515)
print((8664 + 18515) == 27179)
```

Dies sind die Null-Zählung der ersten GSE60450-Probe und die erkannten Genzahlen. Überprüfen Sie den vorgeschlagenen Code im Berechtigungsfeld, genehmigen Sie ihn, öffnen Sie dann **Notebook** und überprüfen Sie **27179 / True**.

![Notebook-Code und tatsächliche Ausgabe von einem lokalen Modell-Toolaufruf](/img/open-science/priority-completion/21-local-model-python-result.webp)

Lokales `qwen2.5:7b` hat diesen Aufruf über das Codex-Framework und einen lokalen Chat Completions-Endpunkt abgeschlossen. Sein ursprünglicher Vorschlag verwies auf ein nicht verfügbares Hilfsmodul; die Überprüfung erfolgreich war, nachdem dieser Vorschlag abgelehnt und der oben genannte abhängigkeitsfreie Code angegeben wurde. Dies verifiziert eine begrenzte Werkzeugoperation, keine zuverlässige Planung einer vollständigen RNA-seq-Analyse oder eines gleichwertigen Verhaltens unter einem anderen Agent-Framework.

## Wenn das Setup nicht vorankommt {/* #if-setup-does-not-advance */}

| Symptom | Nächste Prüfung |
| --- | --- |
| Erforderliche Feldmeldungen | Füllen Sie die benannten Felder aus; Ein Anzeigename allein ist nicht ausreichend |
| Sicherer Schlüsselspeicher nicht verfügbar | Entsperren oder autorisieren Sie das Betriebssystem-Zeichen-Tresor; Schlüssel können nicht gespeichert werden, bis sie verfügbar sind |
| Verbindungs-/Authentifizierungsfehler | Überprüfen Sie die Berechtigungsnachweise, Endpunkt, Format und Zugriff auf das spezifische Modell |
| Anbieter änderte sich während des Tests | Überprüfen Sie den aktuellen Anbieter und testen Sie erneut; ein verdrängtes Ergebnis darf die Einrichtung nicht abschließen |
| Sign-in abgesagt | Starten Sie erneut, wenn Sie bereit sind; Abbruch ist keine erfolgreiche Verbindung |
| Installierte Laufzeit, aber kein nutzbarer Anbieter | Modellanbindung fertigstellen; Runtime-Installation und Provider-Autorisierung sind getrennt |

### HTTP Fehlersuche {/* #http-error-lookup */}

Verwenden Sie für 400, 401, 403, 404, 429 oder 5xx Antworten den [HTTP Fehlerbehebungstabelle](troubleshooting.md#http-errors-400-403-429-and-5xx). Behalten Sie den antwortenden Dienst und seine detaillierte Nachricht mit dem Statuscode.

Quelle: [AnbieterForm.tsx](https://github.com/aipoch/open-science/blob/v0.26.0/src/renderer/src/pages/settings/ProviderForm.tsx), [ProviderStep.tsx](https://github.com/aipoch/open-science/blob/v0.26.0/src/renderer/src/pages/onboarding/ProviderStep.tsx).

## Speichern Sie einen Providerwechsel in v0.31.0 und höher {/* #validated-provider-save */}

Anbieter-Edits werden getestet, bevor sie festgelegt werden. Wählen Sie **Save**, warten Sie auf das Verbindungsergebnis und bestätigen Sie den Erfolg, bevor Sie das Formular schließen. Ein fehlgeschlagener Test ersetzt keine funktionierende gespeicherte Konfiguration. Wenn eine zuvor gespeicherte Verbindung während einer Anforderung abgelehnt wird, wird ihre Verfügbarkeit aktualisiert; Prüfen Sie den Nachweis und den Endpunkt und testen Sie dann erneut. **Conversation models**, **Classification models** und **Local capabilities** haben unterschiedliche Zwecke; siehe [Modelleinstellungen](models.md#classification-models).

## StepFun und Regionsauswahl {/* #stepfun-regions */}

Wählen Sie **StepFun** oder **Step Plan**, bestätigen Sie die erforderliche Region und Anmeldeinformationen und prüfen Sie dann den Modellkatalog. v1.4.1 bietet standardmäßig neue Optionen für das freigegebene **Step 5**-Modell mit 1M-Kontext, 64K maximaler Ausgabe, Bildeingabe und fünf Überlegungen. **Step-5 Preview** bleibt eine separate Auswahl. Der tatsächliche Zugriff und die nutzbaren Funktionen hängen vom Konto, Endpunkt und aktiven Agent ab.

Speichern und überprüfen sie die verbindung, bevor sie sie in einer konversation auswählen. Bestehende Provider-Konfigurationen behalten ihren vorherigen Endpunkt bei; Die Aktualisierung der App ändert nicht ihre Region oder das Main-Modell.

## Aktualisierte Anbieterkataloge {/* #provider-catalog-updates */}

Der v0.33.0-Katalog fügt **Xiaomi MiMo v2.6**-Modelle und **xAI Grok 4.7** hinzu und aktualisiert **OpenCode Zen** und **Go**. Neue MiMo-Konfigurationen standardmäßig auf `mimo-v2.6-pro`; bestehende v2.5-Optionen bleiben verfügbar. Grok 4.7 wird zum neuen Standard von xAI, während frühere Modell-IDs aufgeführt bleiben.

Wählen Sie das genaue Modell aus, das für Ihren aktiven Agenten angeboten wird, überprüfen Sie die Eingabe- und Argumentationsoptionen und führen Sie eine kleine Anfrage aus. Ein Katalogstandard ändert das Modell nicht in jeder bestehenden Sitzung oder garantiert, dass Ihr Konto Zugriff hat. Codex kann Main bleiben, während Sie ein [Klassifikationsdienst](models.md#classification-models) separat konfigurieren.

## Neue Katalogauswahl {/* #catalog-models */}

Mit OpenAI-API-Schlüssel oder beiden Codex-Abo-Anmeldungen ist **GPT-6.3 Astra** verfügbar. Das Kontextfenster umfasst 1.050.000 Token, die Ausgabe maximal 128.000. Wählen Sie den Denkaufwand aus **low / medium / high / xhigh / max**. Das OpenAI-Standardmodell bleibt gleich.

Die v0.33.1-Anbieterkataloge fügen **GPT-6** und **Claude Opus 5.5** hinzu. Öffnen Sie die Modellliste des Anbieters und wählen Sie einen Eintrag aus, der vom aktiven Framework und Ihrem Konto unterstützt wird. Die Katalogpräsenz gewährt keinen Zugriff auf das gespeicherte Main-Modell oder wechselt es. Validieren Sie den Anbieter und senden Sie eine kleine Anfrage, bevor Sie ein geändertes Modell für die Forschung verwenden.

**MiniMax M3.1 Flash** ist das veröffentlichte multimodale Modell mit einem 1M-Token-Kontext, das in beiden MiniMax-Regionen verfügbar ist. Wählen Sie die Region aus, die Ihren Schlüssel ausgegeben hat, wählen Sie das Modell aus und testen Sie die gespeicherte Konfiguration. v1.0.2 behebt die eingebaute Verbindung über den Codex. **Claude Sonnet 5.5** bleibt im Anbieterkatalog. Die Auswahl eines Katalogeintrags ersetzt nicht automatisch das gespeicherte Hauptmodell.

v0.34.1 fügt **gpt-6.1-sol** dem Codex-Modellkatalog hinzu. Wählen Sie es explizit in der Modellauswahl aus und senden Sie dann eine kleine Anforderung, um den Kontozugriff zu bestätigen. Die Aktualisierung der App ersetzt nicht automatisch das gespeicherte Main-Modell.

v0.35.0 erweitert den **OpenCode Zen**-Katalog und fügt Jev-Klassifizierungsunterstützung hinzu. Überprüfen Sie den rollenspezifischen Picker: Ein für eine Klassifizierungsaufgabe verfügbares Modell ist nicht automatisch das Main-Modell. Behalten Sie Ihren konfigurierten Main-Anbieter bei, es sei denn, Sie ändern ihn absichtlich; Der Klassifizierungsaufbau ist in [Modelle](models.md#classification-models) abgedeckt.

### MiniMax M4 {/* #minimax-m4 */}

Neue Verbindungen verwenden standardmäßig **MiniMax M4**. Prüfen Sie Region und gespeichertes Modell. M4 bietet eine Million Token Kontext, Bildeingabe und fünf Denkstufen. Der integrierte Agent akzeptiert mit M4 auch Videos.

## Requesty hinzufügen {/* #requesty */}

1. Öffnen Sie **Settings → Model → Add provider**.
2. Wählen Sie in **Provider type** **Requesty** unter **Official API**. Dieser eingebaute Eintrag liefert seinen Endpunkt; Eine Custom Gateway URL ist nicht erforderlich.
3. Überprüfen Sie **Name** und geben Sie Ihren Requesty-Schlüssel in **API key** ein. **API-Schlüssel abrufen** öffnet die Schlüsselverwaltungsseite von Requesty. Halten Sie den Schlüssel verborgen.
4. Überprüfen Sie **Supported models**, wählen Sie dann **Test connection** oder **Save** aus und warten Sie auf die Validierung. Ein fehlender Schlüssel lässt diese Steuerelemente nicht verfügbar.
5. Nachdem der Anbieter erfolgreich gespeichert ist, wählen Sie ein angebotenes Modell im vorgesehenen Modellwähler aus und senden eine kleine Anfrage. Überprüfen Sie die tatsächliche Antwort, bevor Sie mit der Forschung beginnen.

![Requesty im offiziellen Anbieterformular ausgewählt, zeigt den erforderlichen API-Schlüssel und unterstützte Modelle](/img/open-science/v0351/requesty-form.webp)

Requesty verwendet `https://router.requesty.ai`; der aktive Agent bestimmt, welche kompatiblen Protokolle und Modelle angeboten werden. Zugriff und Kontingent hängen vom Requesty-Konto ab. Das Hinzufügen dieses Anbieters ersetzt nicht automatisch das gespeicherte Main-Modell. v0.35.1 aktualisiert auch den OpenRouter-Katalog; Verwenden sie den aktuellen picker, anstatt eine modell-id von einem alten screenshot zu kopieren.

## Wiederherstellen einer Modellverbindung {/* #credential-recovery */}

Verwenden Sie die Wiederherstellungsaktion, die an eine abgelaufene oder ungültige Anmeldeinformationen angehängt ist, aktualisieren Sie den korrekten Anbietereintrag und testen Sie ihn dann, bevor Sie zur gleichen Sitzung zurückkehren. Der Composer wird nur blockiert, während die Wiederherstellung Ihre Aktion erfordert. Bewahren Sie den Entwurf auf und prüfen Sie, ob die vorherige Runde noch läuft, bevor Sie erneut senden. Bei Codex-Abonnementmodellen spiegelt die Kontextnutzung die gemeldete Kapazität des ausgewählten Modells wider; sie kann von einer älteren angezeigten Schätzung abweichen.

## Wählen Sie Kimi K3.1 Pro {/* #kimi-k31 */}

v1.0.3 adds Kimi K3.1 Pro models to the provider catalog. Open the intended provider's model picker and select an available entry, then test the connection. Model availability still depends on the active Agent framework, endpoint and account; a catalog entry alone does not establish access.

## Verwenden Sie ein Codex-Abonnement mit dem eingebauten Agent {/* #builtin-codex-subscription */}

In v1.2.1, **Open-Science Agent** unterstützt sowohl ein importiertes Codex-Login als auch ein über Open-Science für Main und Subagent angemeldetes Konto. Die getrennte **Codex** Laufzeit bleibt verfügbar; die Änderung der Laufzeit ist optional.

1. In **Settings → Model → Conversation models**, hinzufügen oder öffnen **Codex subscription** und füllen Sie den angebotenen Anmelde- oder Existing-Login-Check aus. Wenn kein Login gefunden wird, melden Sie sich über die Wiederherstellungsaktion dieses Anbieters an.
2. Nach Abschluss aktiver Aufgaben wählen Sie das vorgesehene Framework unter **Settings → Agent**. Diese Einstellung gilt für alle Projekte.
3. Wählen Sie den Codex-Anbieter und das Modell für Main. für **Subagent**, Verwendung **Same as main model** oder eine kompatible feste Wahl, wenn nötig.
4. Senden Sie eine kurze Anfrage und überprüfen Sie die tatsächliche Antwort, bevor Sie mit der Recherche beginnen. Importierte Anmeldeerkennung, gespeicherte Konfiguration und erfolgreiche Ausführung sind separate Zustände.

Der Anthropische Katalog enthält auch **Claude Fable 5.2** mit einem 1M Kontextfenster. Katalogeinträge gewähren keinen Kontozugriff oder ersetzen Main automatisch.


## Verbinden eines regionalen CodeBuddy-Abonnements {/* #codebuddy-subscription */}

Verwenden Sie die CodeBuddy-Laufzeit, wenn Sie ein CodeBuddy-Abonnement auswählen. Wählen Sie in **Settings → Model** das passende **CodeBuddy (China)**- oder **CodeBuddy (International)**-Konto aus. Die regionale Auswahl muss mit dem Abonnement übereinstimmen, das Sie verwenden möchten.

Wählen Sie den unterstützten vorhandenen Login-Verbindung oder Browser-Anmeldefluss durch das Formular angezeigt. Melden Sie sich für eine vorhandene Anmeldung bei der ausgewählten Site in CodeBuddy CLI an und verwenden Sie dann **Connect**. Ein WorkBuddy-Profil allein ist nicht die erforderliche CodeBuddy CLI Anmeldung. Für die Browser-Anmeldung beenden Sie den Kontofluss und kehren zu Open-Science zurück.

Warten Sie auf die Verbindungsüberprüfung und die entdeckten Modelle des Kontos. Wählen Sie ein verfügbares Modell aus und senden Sie eine kurze Anfrage vor einer längeren Aufgabe. Wenn die Website oder die Anmeldung falsch ist, korrigieren Sie diese Kontoverbindung und aktualisieren Sie sie; eine gespeicherte Anbieterzeile beweist nicht, dass ein Modell zugänglich ist.

### CodeBuddy bei der Einrichtung verbinden {/* #codebuddy-welcome */}

Wählen Sie auf der Karte **CodeBuddy** die Website Ihres Kontos (**CodeBuddy (China)** / **CodeBuddy (International)**). Fehlt die CLI, installiert Open-Science die verwaltete Laufzeit aus der konfigurierten npm-Registry. Melden Sie sich über die CodeBuddy-CLI an. Agent, Abo und Standardmodell werden zusammen eingerichtet. Das Abo gilt nur für CodeBuddy.

## Team-Konto verbinden {/* #lab-account */}

Lab heißt jetzt **Team**. Geben Sie nach dem Update einmal die Serveradresse erneut ein und melden Sie sich an. Fälle und Skills bleiben auf dem bisherigen Server.

Öffnen Sie auf dem Rechner mit Open-Science die Desktop-App oder die [lokale Web-App](../reference/server.md#local-web-tools). Geben Sie unter **Settings → Team → Connection** die **Server address** Ihrer Organisation ein. Wählen Sie **Test connection**, **Save** und **Sign in with browser**. Lassen Sie die Ausgangsseite offen und kehren Sie nach der Autorisierung dorthin zurück. Über eine entfernte Websitzung ist diese Anmeldung nicht möglich.

<Screenshot src="/img/open-science/v143/team.webp" alt="Team-Serveradresse und Verbindungstest in der lokalen Web-App" width={1440} height={1000} windowBounds={[240, 156, 960, 323]} href="/docs/img/open-science/v143/team.webp" linkLabel="Team-Serveradresse und Verbindungstest in der lokalen Web-App" />

Überprüfen Sie das Konto, **Modelle** und **Verwendung** zugewiesen. Wählen Sie in den Modellsteuerelementen ein verfügbares Team-Modell aus und senden Sie eine kleine Anfrage. **Refresh models** aktualisiert die zugewiesene Liste; eine leere Liste bedeutet, dass dieses Konto keine zugewiesenen Team-Modelle hat, nicht dass Ihre anderen Anbieter verschwunden sind.

Anfragen an Team-Modelle laufen über Ihren Team-Server. Siehe [Team-Beispiele teilen](research-packages.md#organization-cases).

[Literatur im Team teilen](library.md#team-literature) · [Zeitschriftendaten und Zitierstile im Team](journal-datasets.md#team-styles)

## Erfrischen Sie die Modelle eines Anbieters {/* #refresh-models */}

In **Settings → Model** fügen oder bearbeiten Sie einen offiziellen Anbieter. Wählen Sie unter **Supported models** **Refresh model list**, wenn Sie angeboten werden. Geben Sie zuerst den erforderlichen API-Schlüssel, die Region und alle Katalogparameter ein. Überprüfen Sie die zurückgegebene Liste, speichern Sie die vorgesehene Provider-Konfiguration, wählen Sie dann ein verfügbares Main-Modell aus und senden Sie eine kleine Anfrage.

Ein fehlgeschlagener Refresh behält die vorherige Liste. Lesen Sie den spezifischen Fehler: Der Katalogzugriff erfordert möglicherweise eine andere Berechtigung, einen gültigen Regionalschlüssel, einen vollständigen Arbeitsbereichsparameter oder eine spätere Wiederholung nach einem Tariflimit. Die Katalogerkennung bestätigt nicht, dass jedes aufgelistete Modell Anfragen beantworten kann. Wenn der Anbieter keine Online-Aktualisierung unterstützt, verwenden Sie die gebündelte Liste oder einen korrekt konfigurierten benutzerdefinierten Endpunkt.

![Erfrischen Sie die Modelle eines Anbieters](/img/open-science/v1.3.1/provider-model-refresh.webp)

## Verbinden Sie Kilo Gateway mit oder ohne Schlüssel {/* #kilo */}

1. Öffnen Sie **Settings → Model → Add provider** und wählen Sie **Kilo Gateway**.
2. Geben Sie Ihren API key ein, um Ihr Kilo-Konto zu verwenden. Für anonymen Zugriff lassen Sie das Feld leer und wählen **Refresh model list**. Die Anfrage kontaktiert Kilo ohne Konto-Zugangsdaten und zeigt die für diese Verbindung verfügbaren Modelle. Verfügbarkeit und Nutzungslimits können sich ändern.
3. Prüfen Sie **Supported models** und wählen Sie **Save**. Prüfen Sie **Main model** und wählen Sie den gewünschten Anbieter und das Modell.
4. Senden Sie vor der Forschung eine kurze Anfrage und prüfen Sie deren Abschluss. Die Katalogaktualisierung testet keine Inferenz und garantiert weder Werkzeuge noch Bildeingaben oder unbegrenzte kostenlose Nutzung.

Unter **Model provider** fügt **Skip** Kilo Gateway ohne API key hinzu und wechselt zu Notebook runtime. Danach kann **Main model** `kilo-auto/free` anzeigen. Öffnen Sie vor der ersten Nachricht **Settings → Model**, prüfen Sie Anbieter und Modell und wählen Sie die gewünschte Verbindung, etwa Codex subscription. Skip testet keine Inferenz. Ein Upgrade erhält vorhandene Zugangsdaten und die Main-Auswahl.

An Kilo-Modelle gesendete Fragen und Gesprächsmaterialien gehen an den Kilo-Dienst. Auch eine Kataloganfrage ohne Schlüssel nutzt das Netzwerk. Bei einem Fehler bleibt die vorherige Liste erhalten. Prüfen Sie den Fehler und versuchen Sie es erneut; erfinden Sie keine Modell-ID.

![Kilo Gateway: API key optional and refreshed model catalog](/img/open-science/v1.3.3/kilo-catalog.webp)
## CodeBuddy Argumentationsoptionen aktualisieren {/* #codebuddy-reasoning */}

CodeBuddy entdeckt die unterstützten Argumentationsbemühungen jedes Modells während der Anmeldung und der Aktualisierung des Modellkatalogs. Öffnen Sie den angeschlossenen Provider in **Settings → Model**, verwenden Sie **Refresh model list** und wählen Sie dann das gewünschte Modell aus. Sein effort picker bietet nur die für dieses modell gemeldeten niveaus an. Ändern von Modellen können die verfügbaren Optionen ändern. Wenn die erwarteten Optionen fehlen, überprüfen Sie die Verbindung und aktualisieren Sie, anstatt anzunehmen, dass jedes Modell die gleiche Ebene unterstützt.

Der offizielle Zhipu-Katalog enthält auch **GLM-5.4** in v1.3.4. Aktualisieren Sie den Katalog dieses Anbieters und überprüfen Sie das für Ihr Konto verfügbare Modell. Ein gelistetes Modell benötigt noch kompatiblen Zugriff und eine erfolgreiche Anfrage.

## Cloud-Gateways und lokale Voreinstellungen {/* #gateway-local-presets */}

1. Öffnen Sie **Settings → Model → Add provider**, suchen Sie den Dienst und wählen Sie ihn aus. Abonnements erscheinen zuerst; ihre Verfügbarkeit hängt vom aktiven Agent ab.
2. Tragen Sie bei Cloud-Verbindungen die Felder der Tabelle ein. Halten Sie Zugangsdaten verborgen und prüfen Sie das Ziel vor dem Speichern.
3. Starten Sie den lokalen Modellserver separat. Wählen Sie **Ollama**, **LM Studio**, **llama.cpp**, **vLLM** oder **Magpie** und prüfen Sie **Base URL**. Eine Voreinstellung installiert keine Software und lädt kein Modell herunter.
4. Verwenden Sie gegebenenfalls **Refresh model list**. Prüfen Sie Modell-ID, Anzeigename, Kontextfenster und Reasoning-Einstellungen. Die Erkennung zeigt die vom Endpunkt gemeldeten Modelle und garantiert keine Kompatibilität mit dem Agent.
5. Wählen Sie **Save**, warten Sie auf die Verbindungsprüfung und weisen Sie das Modell der gewünschten Rolle zu. Testen Sie vor der Forschung eine kleine Anfrage. Ein funktionierendes Codex-Hauptmodell muss beim Hinzufügen eines Dienstes nicht ersetzt werden.

| Dienst | Zu prüfende Felder |
| --- | --- |
| Cloudflare AI Gateway | **Connection mode**, **Account ID**, **Gateway ID** und passendes Token. REST erfordert Workers AI Read; Anthropic Messages erfordert AI Gateway Run sowie gespeicherte Zugangsdaten oder Unified Billing |
| AWS Bedrock | **Region**, **API format**, Bedrock-API-Zugangsdaten und eine in dieser Region verfügbare Modell- oder Inferenzprofil-ID. Das Formular verwendet kein AWS-Zugriffsschlüssel/Geheimschlüssel-Paar |
| Microsoft Foundry | **Azure resource name or endpoint**, passendes API-Format, Ressourcenzugangsdaten und ID des bereitgestellten Modells |
| Vectrust | **Endpoint**, **API format**, Zugangsdaten und ein mit der Route kompatibles Modell |
| Lokale Voreinstellungen | Tatsächliche Serveradresse, verfügbare Modell-IDs und erforderliche Authentifizierung. Loopback bezeichnet den Rechner mit dem Open-Science-Backend |

Cloud-Gateways erhalten die über sie geleiteten Modellanfragen. Auch lokale Voreinstellungen senden an die konfigurierte Adresse; ein Server auf einem anderen Rechner ist keine Ausführung auf Ihrem Gerät. Lesen Sie bei Nichtverfügbarkeit den angegebenen Grund und beheben Sie ihn vor dem nächsten Versuch.

Überprüfen Sie für **Magpie** die von seinem Modellkatalog zurückgegebenen Funktionen: Kontextgröße, maximale Ausgabe, Argumentationsaufwand und Bildeingabe können je nach Modell unterschiedlich sein. Schließen Sie diese Funktionen nicht aus dem voreingestellten Namen ab. Speichern Sie die tatsächliche Verbindung und überprüfen Sie das ausgewählte Modell, bevor Sie Arbeit senden.
