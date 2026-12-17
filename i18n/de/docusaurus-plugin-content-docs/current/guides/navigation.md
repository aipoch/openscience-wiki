---
title: "Navigation und Suche"
last_update:
  date: '2026-12-17'
---

import Screenshot from '@site/src/components/Screenshot';

# Navigation und Suche {/* #navigation-and-search */}

Verwenden Sie Home, um die Untersuchung auszuwählen, die Sitzungsliste, um die Konversation auszuwählen, und Vorschauen, um die Quellen und Ergebnisse zu inspizieren. Dieses Kapitel folgt dem echten **GSE60450 - RNA-seq count quality**-Projekt.

## Start von zu Hause aus {/* #start-from-home */}

Verwenden Sie **Settings → Appearance**, um die Sprache oder das Thema der App zu ändern. Das [Einstellungen Center](../settings/overview.md) gruppiert Panels nach Zweck und bietet eine eigene Suche.

![Home mit den Genexpressions- und Literaturprojekten](/img/open-science/v0.27.0/01-home.webp)

| Eingang | Aktion | Kontrolle nach dem Öffnen |
| --- | --- | --- |
| Projektkarte | Öffnen Sie den Workspace dieses Projekts | Projektname über der Sitzungsliste |
| Jüngste Sitzung | Setzen Sie dieses Gespräch direkt fort | Sitzungstitel und Besitzprojekt; Ähnliche Titel können zu verschiedenen Projekten gehören |
| Neues Projekt | Geben Sie Name, Beschreibung und Agent Context ein | Siehe [Projekte](projects.md) für Feldumfang und Ordnerzugriff |
| Suchen | Offene globale Suche | Finden Sie Projekte, Nachrichten, Dateien und Literatur; Wiki-Suche ist getrennt |
| Bibliothek | Offene gemeinsame Referenzen | Projekt- und Sammlungsansichten sind Links zu derselben Bibliothek |
| Modelleinstellungen | Modellzugriff konfigurieren | Ein verbundenes Konto und ein erfolgreicher Forschungslauf sind getrennte Staaten |
| Einstellungen → Allgemein → Aussehen | Sprache ändern / Thema | Schnittstellensprache übersetzt keine Aufgabeninhalte |
| Nachrichten | Antragsmeldungen prüfen | Lesen Sie das tatsächliche Ereignis; Ein ungelesener Zähler ist kein Task-Failure-Count |

In einem Arbeitsbereich kehrt **All projects** zu Home zurück. Das Projektnamen-Menü enthält Projektaktionen; Das Menü neben einer Sitzung beeinflusst diese Sitzung. **New** unter Sessions startet ein weiteres Gespräch im aktuellen Projekt. Es erstellt kein anderes Projekt oder kopiert seine Quellordner.

## Halten Sie das Gespräch und die Beweise sichtbar {/* #keep-the-conversation-and-evidence-visible */}

Der Arbeitsbereich verfügt über eine Session Sidebar, eine Konversation und einen optionalen Vorschaubereich. **Files** öffnet die Dateibibliothek; **Library** öffnet Referenzen; **Open notebook** öffnet aufgezeichnete Ausführung. Wählen Sie eine Vorschau-Registerkarte, um die sichtbare Datei zu ändern. Das Öffnen eines anderen Ergebnisses kann einen Tab hinzufügen, während zuvor geöffnete Tabs verfügbar bleiben.

Ziehen Sie den **Resize left panel**- oder **Resize right panel**-Teiler, um Platz zuzuweisen. Kollabieren der Seitenleiste oder des Vorschaufelds beim Lesen von breiten Inhalten; Öffnen Sie es mit der entsprechenden Kantensteuerung wieder. Das sind Layout-Änderungen. Sie stornieren keine laufende Aufgabe, löschen eine Datei oder entfernen den Versionsverlauf. Vollbild-Datei-Browsing und Vollbild-Vorschau sind separate Kontrollen; Schließen Sie die korrekte Oberfläche, um zum vorherigen Layout zurückzukehren.

### Gespräche und Vorschauen in Tabs anordnen {/* #workspace-tabs */}

<p className="example-label"><strong>Praxisbeispiel</strong> Zwei Fragen für die Besprechung vergleichen</p>

1. Fragen Sie im Projekt nach dem Studiendesign. Besprechen Sie über **New** das Ergebnis und lassen Sie eine Rückfrage im Entwurf stehen. Bei nur einem Bereich öffnet **Files** den rechten.

   <Screenshot src="/img/open-science/v144/opened.webp" alt="Zwei Gesprächs-Tabs links und Files rechts" width={1440} height={1000} windowBounds={[12, 8, 1416, 346]} href="/docs/img/open-science/v144/opened.webp" linkLabel="Zwei Gesprächs-Tabs links und Files rechts" />

2. Ziehen Sie den zweiten Tab oben rechts neben **Files**. Prüfen Sie vor dem Senden den Entwurf rechts. Auch Vorschauen lassen sich verschieben. Speichern Sie Änderungen auf Nachfrage. Aktionen der Vorschau bleiben dem ursprünglichen Gespräch zugeordnet.

   <Screenshot src="/img/open-science/v144/compare.webp" alt="Studiendesign links, Ergebnisse und Entwurf rechts" width={1440} height={1000} windowBounds={[249, 8, 1182, 981]} href="/docs/img/open-science/v144/compare.webp" linkLabel="Studiendesign links, Ergebnisse und Entwurf rechts" />

Die Anordnung wird je Projekt gespeichert. Ein Bereich bleibt offen. Bei fokussiertem Tab wechseln Sie mit **← / →**, springen mit **Home / End** an den Rand und schließen den Tab mit **Delete**.

Beim erneuten Öffnen erscheinen die gespeicherten Vorschautabs. **⌘W / Ctrl+W** — Schließt am Desktop den fokussierten Gesprächstab. Im Web kann der Browser den Kurzbefehl abfangen.

## Wählen Sie den richtigen Suchumfang {/* #choose-the-right-search-scope */}

| Suchfläche | Durchsuchungen | Nützliches Beispiel |
| --- | --- | --- |
| App Global Search | Projekte, Sitzungen, Nachrichtentext, hochgeladene / generierte Dateinamen und Bibliotheksaufzeichnungen / -sammlungen; indexierte Inhalte von unterstützten Uploads | Eine Phrase aus einer Antwort, einem Dateinamen oder einem Papiertitel |
| Dateien → Projektdateien suchen | Namen innerhalb des ausgewählten Projekt-/Datei-Quellenfilters | `rnaseq` nach Auswahl Alle Artefakte |
| Bibliothek → Suchreferenzen | Bibliographische Felder, einschließlich Titel, Schöpfer und Identifikatoren | A PRISMA DOI |
| PDF Dokumentensuche | Durchsuchbarer Text im offenen PDF | Ein Satz auf den Seiten eines Papiers |
| Die Suche dieser Dokumentation | Wiki-Titel, Überschriften und Körpertext | `Inbox`, `SHA-256` oder `remote access` |

Globale Suche findet Nachrichtentext, hochgeladene Dateinamen und indizierte Upload-Inhalte. Generierte Dateien werden nach Namen durchsucht; nicht indexierte Inhalte nicht durchsucht werden. Es bedeutet nicht die Volltext-Indizierung jedes PDF, Bildes oder eines anderen Binärformats. Verwenden Sie die eigene Suche des Dokuments, wenn Sie in ein PDF schauen.

## Finden Sie eine Nachricht, Datei oder Papier {/* #find-a-result-by-name */}

1. Drücken Sie **&lt;0xE2>&lt;0x8C>&lt;0x98>K** auf macOS oder **Strg + K** auf Windows/Linux oder wählen Sie **Search**.
2. Geben Sie eine erkennbare Phrase, einen Titel oder einen Dateinamen ein. **All** Gruppen Ergebnisse nach Kategorie; Wählen Sie eine Kategorie, um die Liste einzugrenzen.
3. Öffnen Sie **Advanced filters** neben den Kategorien. Verwenden Sie **Search scope**, **Result order**, **Time range** und den ergebnisspezifischen Absender-, Dateiformat- oder Bibliothekstypfilter. Ein Filter gilt nur für den entsprechenden Ergebnistyp.
4. Wählen Sie ein Ergebnis aus, um den Detailbereich zu öffnen. Überprüfen Sie das Projekt / die Sitzung, die Text- oder Dateiversion, bevor Sie navigieren.
5. Öffnen Sie die passende Nachricht oder Datei aus dem Detailbereich. Verwenden sie für eine datei die quellnachrichtenaktion, wenn sie die konversation benötigen, die sie erzeugt oder angehängt hat. Die Ergebnisse der Bibliothek öffnen die entsprechende Referenz oder Sammlung.
6. Laden Sie bei Bedarf mehr innerhalb einer Ergebniskategorie. Schließen Sie den Detailbereich, um die Suche fortzusetzen, oder drücken Sie **Esc**, um die Suche zu verlassen.

Der Detailbereich wird aktualisiert, wenn Sie ein anderes Ergebnis auswählen. Eine kurze Anfangsliste ist nicht die vollständige Übereinstimmungszählung; Verwenden Sie die Load-more-Steuerung der Gruppe oder scrollen Sie innerhalb einer ausgewählten Kategorie weiter. Ohne Abfrage helfen Ihnen die letzten Sitzungen, Dateien und Literatur, zu den letzten Arbeiten zurückzukehren.

Die Zahl neben **Advanced filters** zeigt aktive Bedingungen an. Durch Zusammenfügen der Filterspalte werden diese Bedingungen weiterhin angewendet, während Sie die Ergebnisse inspizieren. Das Wiedereröffnen der Suche gibt die Kategorie in **All** zurück und bricht die Spalte zusammen; Überprüfen Sie die Filteranzahl und die Kontrollen, bevor Sie annehmen, dass Sie alles suchen.

## Wenn ein Ergebnis fehlt {/* #when-a-result-seems-missing */}

Deaktivieren Sie Kategorie und andere Filter, überprüfen Sie das Besitzprojekt und suchen Sie nach einer unverwechselbaren Phrase oder dem gespeicherten Dateinamen. Verwenden Sie Archiviert, wenn Sie nach archivierten Arbeiten suchen. Ein Pfad, der in einer fehlgeschlagenen Werkzeugantwort gedruckt wird, ist kein gespeichertes Artefakt. Neu geänderte oder neu geordnete Inhalte erfordern möglicherweise eine Aktualisierung der Suche. Wenn eine Datei geöffnet wird, aber nicht in der Vorschau angezeigt werden kann, folgen Sie [Dateien](files.md) und [Fehlerbehebung](troubleshooting.md).

## Wechselsitzungen aus dem Tray {/* #tray-navigation */}

Öffnen Sie das Menü des **Open-Science**-Symbols in der macOS-Menüleiste, dem Windows-Tray oder einem Linux-Desktop mit Tablett-Unterstützung. Verwenden Sie **Running sessions**, um aktive Arbeit zu finden, **Pinned sessions** für angeheftete Gespräche oder **Recent items** für aktuelle Inhalte. Längere Listen werden unter **Weitere Posten** fortgesetzt. Nachdem Sie einen Eintrag ausgewählt haben, überprüfen Sie den Projekt- und Konversationstitel, der geöffnet wird.

Verwenden Sie **Pin** neben einem Gesprächstitel, um es handlich zu halten. **Show / Hide** verändert die Sichtbarkeit des Fensters; **Quit** verlässt die App. Das Wechseln von Gesprächen stoppt eine Aufgabe nicht. Die Verfügbarkeit des Linux-Symbols hängt von der Unterstützung des Tabletts ab. Siehe [Aussehen und Mitteilungen](appearance.md) für das Verhalten und die Warnungen bei Fensterschließungen.

## Öffnen Sie das Resource Center {/* #resource-center */}

Verwendung **Resource center** zu Hause oder in der Projektleiste. Wählen **Skills**, **Connectors**, **Specialists** oder **Use Cases**. Diese Ressourcen haben jetzt ihren eigenen Arbeitsbereich anstelle von Panels in den Einstellungen; ältere Screenshots können den vorherigen Einstellungseintrag anzeigen.

1. Wählen Sie einen Ressourcentyp. Verwendung **Installed** für lokale Ressourcen und **Marketplace** für veröffentlichte Pakete, wo sie angeboten werden.
2. Suche nach Name und offen **Filters** um die Liste einzugrenzen. Löschen Sie die Such- oder Reset-Filter, wenn ein erwartetes Element verschwindet.
3. Offen **View details** um die Ressource zu untersuchen. Überprüfen Sie Quelle, Version, Anforderungen und Verfügbarkeit, bevor Sie sie installieren oder aktivieren.
4. Verwendung **Manage access** oder die Verfügbarkeitskontrollen der Ressource, um zu überprüfen, welche Agenten sie verwenden können. Installation, Agentenzugriff und Genehmigung für eine bestimmte Operation sind getrennte Entscheidungen.
5. Kehren Sie zum Projekt mit seiner intakten Konversation zurück. Durch Öffnen einer Fertigkeitsreferenz im Composer oder einer gesendeten Nachricht wird das Ressourcendetail im Projektbereich geöffnet.

![Skills, Connectors, Specialists und Use Cases im Resource Center](/img/open-science/v121/resource-center.webp)

Siehe [Geschickliche Installation](../skills/marketplace.md), [Verbindungsaufbau](connectors.md) und [Spezialisierte Rollen](../specialists/overview.md).
