---
title: "Ersteinrichtung"
last_update:
  date: '2026-12-17'
---


# Ersteinrichtung {/* #first-time-setup */}

Ab v1.4.0 gilt: **Begrüßung → Anbieter verbinden → Bestätigung**. Datenordner, Agent und Notebook können Sie bei Bedarf unter **Advanced options** oder später in den Einstellungen auswählen.

## Begrüßung und Verbindung {/* #welcome */}

1. Warten Sie bei **Welcome to Open-Science.** auf das Animationsende und wählen Sie **Next**.
2. Wählen Sie unter **Bring the AI you already use.** einen Anbieter. Für Codex: **Import existing Codex sign-in** oder **Sign in with Open-Science**. Zeigen Sie auf die Karte oder fokussieren Sie sie, um die Aktionen einzublenden. Warten Sie auf die Laufzeitvorbereitung.
3. Für eine API wählen Sie **Have an API key?** und tragen den Schlüssel im vorgesehenen Feld ein. Weitere Anbieter finden Sie unter **Advanced mode**. Keine Zugangsdaten in Screenshots aufnehmen.
4. Prüfen Sie nach erfolgreicher Verbindung den Anbieter auf **You’re ready to explore.**, dann **Start exploring**. Prüfen Sie das Hauptmodell vor der [ersten Anfrage](first-project.md).

Für ein regionales Abo wählen Sie die Karte **CodeBuddy** und folgen der Anleitung [CodeBuddy bei der Einrichtung verbinden](providers.md#codebuddy-welcome).

![Anbieter bei der Ersteinrichtung verbinden](/img/open-science/v1.4.0/onboarding-connect.webp)

Beheben Sie angezeigte Verbindungsfehler und versuchen Sie es erneut. Gespeicherte Anbieter oder aktive Agents belegen allein keine erfolgreiche Inferenz. [Anmeldung](providers.md).

## Erweiterte Optionen {/* #1-environment */}

**Advanced options** öffnet **Data location → Agent runtime → Model provider → Notebook runtime**. Die Umgebungsprüfung bleibt erforderlich, ist im normalen Ablauf aber keine eigene erste Seite mehr. Beheben Sie gemeldete Speicher-, Tresor- oder Laufzeitprobleme und prüfen Sie erneut. Das ersetzt keinen Modellverbindungstest.

## Datenspeicherort {/* #2-data-location */}

Wählen Sie mit **Browse…** einen dauerhaften übergeordneten Ordner und prüfen Sie den vollständigen verwalteten Pfad. Artefakte, Notebooks und Umgebungen liegen dort; Einstellungen und Verlauf bleiben im Konfigurationsordner. **Continue** behält den aktuellen Pfad. Änderungen verlangen **Restart to set up your data?**: **Restart** übernimmt sie und setzt die Einrichtung fort, **Keep default** verwirft sie. Interne Ordner nicht manuell verschieben. [Speicher](storage.md).

### Annehmen eines vorhandenen Datenordners {/* #adopt-an-existing-data-folder */}

Ein erkannter vorhandener Datenordner kann ohne Dateiverschiebung übernommen werden. Ziel vor dem Neustart prüfen, anschließend einige Dateien öffnen. Einstellungen, Gesprächsdatenbank und Zugangsdaten einer anderen Installation werden nicht importiert.

### Wiederherstellen, wenn der Standort nicht gespeichert werden kann {/* #recover-when-the-location-cannot-be-saved */}

Bei **EACCES: permission denied** den gemeldeten Pfad prüfen: Auch der Konfigurationsordner muss beschreibbar sein. Zugriff wiederherstellen und erneut versuchen oder **Use default location instead** wählen. Vor einer weiteren Verschiebung den wirksamen Pfad prüfen.

## Agentenlaufzeit {/* #3-agent-runtime */}

Der integrierte **Open-Science Agent** ist standardmäßig enthalten. **Active** und erforderliche Prüfungen kontrollieren, dann **Continue** wählen. **Re-detect** prüft nach einer Korrektur erneut. Codex, Claude Agent, OpenCode, CodeBuddy und Pi sind optionale externe Agents; Installation oder Erkennung abwarten. **Active** bestätigt keine Modellverbindung. [Agents](frameworks.md).

![Integrierter Agent in den erweiterten Optionen](/img/open-science/v1.4.0/onboarding-agent.webp)

## Modellanbieter {/* #4-model-provider */}

Unter **Model provider** Anbieter wählen, Pflichtfelder ausfüllen und **Test & continue** oder die angebotene Anmeldung verwenden. Eine vorhandene Verbindung kann **Continue** anbieten. Fehler vor dem Fortfahren beheben. **Codex subscription** funktioniert mit dem integrierten Agent und verlangt keinen Wechsel zum separaten Codex Agent.

## Notebook-Laufzeit {/* #5-notebook-runtime */}

Unter **Notebook runtime (optional)** Python/R einrichten oder verwaltetes Python erst beim ersten Notebook-Einsatz vorbereiten lassen. Laufende Installationen vor dem Verlassen abschließen oder abbrechen. **Finish** führt zur Bestätigung, **Start exploring** in den Arbeitsbereich. Benötigte [Laufzeiten](runtimes.md) vor der Codeausführung vorbereiten.

## Checkliste für die endgültige Einrichtung {/* #final-setup-checklist */}

Anbieter, Hauptmodell, bereiten Agent und Datenordner prüfen. Für Code auch die Notebook-Laufzeit prüfen. Eine kleine Anfrage senden und ihre tatsächliche Ausgabe ansehen; die Einrichtung allein validiert keinen Forschungsablauf.

## Ändern Sie das Setup später {/* #change-the-setup-later */}

Diese Auswahl später unter **Settings → Model**, **Agent**, **Runtimes** und **Storage** ändern; die Ersteinrichtung muss nicht wiederholt werden.

## Quelle: {/* #source-reference */}

[Einrichtung in v1.4.0](https://github.com/aipoch/open-science/blob/v1.4.0/src/renderer/src/pages/onboarding/OnboardingWizard.tsx).

## Modell nach Skip prüfen {/* #skip-provider */}

**Skip to access free Kilo models.** speichert kostenlosen Kilo-Gateway-Zugriff und beendet die Einrichtung ohne Inferenztest. Bei Fehlern erneut versuchen oder **Advanced options** öffnen. Vor der ersten Anfrage **Settings → Model → Main model** prüfen und die gewünschte Verbindung wählen, etwa Codex subscription. [Kilo Gateway](providers.md#kilo).
