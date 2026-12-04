---
title: "Übersetzen eines vollständigen PDF"
last_update:
  date: '2026-12-03'
---

# Übersetzen eines vollständigen PDF {/* #translate-a-full-pdf */}

Lesen Sie ein Papier in einer anderen Sprache, während Sie das Original zum Vergleich beibehalten. **Full-text translation** bereitet den Dokumenttext vor, speichert übersetzte Absätze im Laufe der Arbeit und speichert gespeicherte Übersetzungen mit dem verwalteten PDF. Es ersetzt nicht das ursprüngliche PDF oder überprüft die Ergebnisse des Papiers.

## Nur die markierte Passage übersetzen {/* #translate-selection */}

1. Markieren Sie einen kurzen PDF-Abschnitt und wählen Sie **Translate selection**. Schon das Öffnen startet eine Anfrage mit dem aktuellen Modell und der Zielsprache.
2. Lesen Sie das Ergebnis im eingeblendeten Fenster. Jede Änderung von **Target language** oder **Model** sendet eine neue Anfrage. Verfügbare Agent- und API-Modelle werden getrennt aufgeführt.
3. Vergleichen Sie Begriffe, Verneinungen, Zahlen und Einheiten mit der Quelle. Bei **Translation failed** prüfen Sie die Verbindung und wählen **Retry**. Schließen Sie das Fenster nach dem Lesen.

Der markierte Text wird an das gewählte Modell gesendet. Es entsteht keine gespeicherte vollständige Übersetzung und kein exportiertes übersetztes PDF. Dafür verwenden Sie den folgenden Volltextablauf. In v1.3.5 kann ein einseitiges Literatur-PDF aus einem Bild eine OCR-Textebene bereitstellen. Prüfen Sie den erkannten Text vor der Übersetzung am Originalbild.

## Bereiten Sie das Papier und das Modell vor {/* #prepare-translation */}

1. Erhalten Sie den vollständigen PDF und öffnen Sie ihn aus [Bibliothek](library.md), Lesen, Posteingang, einem hochgeladenen Anhang oder einer gespeicherten Datei. Eine Referenz mit nur Metadaten oder einem Abstract ist kein Volltext-PDF.
2. Vergrößern Sie bei Bedarf die Vorschau und wählen Sie dann **Full-text translation** in der PDF-Symbolleiste.
3. Wählen Sie **Prepare full text**. Warten Sie auf **Full text prepared**, bevor Sie mit der Übersetzung beginnen. Überprüfen Sie die Originalseiten, wenn Text fehlt oder der PDF gescannt wird; Die Zubereitung garantiert nicht, dass jedes Figurenetikett oder jede Tabelle extrahiert wurde.
4. Wählen Sie **Target language**, dann **Translation method** und **Model**. Verwenden Sie ein Modell, das vom Picker angeboten wird.

| Methode | Was zu konfigurieren |
| --- | --- |
| **Agent** | ein verfügbares Agentenmodell oder **Main model** Wenn unterstützt. In v0.37.1 können Codex-Abonnementmodelle diesen PDF-Übersetzungsvorgang nicht ausführen. Wählen Sie ein kompatibles Übersetzungsmodell aus, ohne das Main-Modell der Konversation zu ersetzen. |
| **Direct API** | Ein konfiguriertes, verfügbares API-Modell. Die Abonnementanmeldung kann nicht als Direct API-Anmeldeinformationen verwendet werden. Siehe [Provider Setup](providers.md). |
| **Local model**, wenn angeboten | Installieren Sie das Modell über die angezeigten Bedienelemente und warten Sie, bis es fertig ist. Lokale Übersetzung läuft einen Absatz nach dem anderen. |

Für Agent und Direct API werden der Dokumenttext und das Glossar an das ausgewählte Modell gesendet. Überprüfen Sie den gewählten Dienst, bevor Sie eingeschränktes Material übersetzen. Der Screenshot zeigt die Vorbereitungs- und Modellkontrollen; Das ausgewählte Codex-Abonnement macht **Translate document** nicht verfügbar.

![Volltext vorbereitet, mit Übersetzungssprache, Methoden- und Modellsteuerung](/img/open-science/v0360/translation-settings.webp)

Das abgebildete Papier ist Lang et al., [Nicht defektstabilisierter thermisch stabilisierter Einatomkatalysator](https://doi.org/10.1038/s41467-018-08136-3), lizenziert unter [CC VON 4.0](https://creativecommons.org/licenses/by/4.0/).

## Übersetzen und Resume {/* #translate-resume */}

1. Öffnen Sie **Translation glossary**, wenn ein technischer Begriff eine konsistente Formulierung benötigt. Fügen Sie ein **Source term** und sein **Preferred translation** mit **Add term** hinzu. Überprüfen Sie diese Bedingungen, bevor Sie beginnen.
2. Lassen Sie **Advanced → Concurrent translations** für einen ersten Durchlauf standardmäßig. Mehr gleichzeitige Anfragen können auf Anbietergrenzen stoßen.
3. Wählen Sie **Translate document**. Sehen Sie sich die Anzahl der übersetzten Paragraphen an; Eine teilweise Zählung ist kein abgeschlossenes Dokument.
4. Um zu unterbrechen, wählen Sie **Cancel**. Abgeschlossene Absätze werden beibehalten. Verwenden Sie **Continue translation**, um die gespeicherte Arbeit wieder aufzunehmen, oder **Retry**, wenn ein Fehler diese Aktion anbietet. Lesen Sie den Fehler eines Absatzes, bevor Sie **Skip and continue** verwenden, was eine Lücke zur Überprüfung lässt.
5. Öffnen Sie das gleiche verwaltete PDF und wählen Sie seine Edition in **Saved translations** aus. Überprüfen Sie **Saved translation parameters**, um die Sprache und das Modell zu bestätigen. Um sie zu ändern, wählen Sie **New translation**, anstatt verschiedene Einstellungen in einem Wiederholungsversuch zu mischen.

Verifizierte Kopien derselben PDF teilen gespeicherte Editionen in Literatur, Lesen, Posteingang und Arbeitsbereich. Das Abgleichen eines Dateinamens oder DOI allein stellt keinen identischen Inhalt her. Diese lokale Freigabe synchronisiert keine Übersetzungen mit einem anderen Computer.

## Vergleichen und Exportieren {/* #compare-export */}

Verwenden Sie **Original**, **Translation** und **Compare**, um die Quelle und die übersetzten Seiten zu überprüfen, wenn verfügbar. Prüfen Sie technische Begriffe, Negationen, Mengen, Einheiten und Zahlenreferenzen mit dem Original. Überprüfen Sie **Translation issues** und alle Passagen, die den Originaltext beibehalten; Eine übersetzte Absatzzahl garantiert nicht, dass jede Passage auf die gerenderte Seite passt.

Wählen Sie **Export translated PDF**, speichern Sie eine separate Kopie und öffnen Sie sie dann in einem PDF-Reader erneut. Überprüfen Sie die Seitenzahl und mehrere textlastige und figurlastige Seiten. Unübersetzte Inhalte bleiben in ihrer Originalsprache; Einige Passagen behalten den Originaltext im PDF, während ihre Übersetzungen in der Seitenleiste lesbar bleiben. Halten Sie das Original für Zitate und wissenschaftliche Interpretation zur Verfügung.

| Wenn Sie sehen | Nächster Schritt |
| --- | --- |
| **Bereiten Sie vor dem Übersetzen den Volltext vor.** | Abschluss der Vorbereitung und Prüfung, ob geeignete Absätze gefunden wurden. |
| **Dieses Abonnementmodell unterstützt keine PDF-Übersetzung. Wählen Sie ein anderes Modell.** | Wählen Sie ein unterstütztes Übersetzungsmodell; Eine Änderung der Zielsprache wird die Modellkompatibilität nicht beeinträchtigen. |
| Anbieter-Ratenlimit oder vorübergehende Nichtverfügbarkeit | Warten Sie, dann versuchen Sie es mit den gleichen gespeicherten Einstellungen. Vermeiden Sie es, doppelte Editionen für die gleiche Unterbrechung zu starten. |
| Fortschritt konnte nicht gerettet werden | Öffnen Sie den PDF erneut, um das zuletzt gespeicherte Ergebnis zu laden, bevor Sie fortfahren. |

Verwenden Sie [PDF Anmerkungen und Dokumentnotizen](pdf-notes.md), um Lesefragen aufzuzeichnen. Übersetzung und Annotation sind getrennte Werkzeuge.

## Layout wiederholen, ohne erneut zu übersetzen {/* #layout-recovery */}

Wenn übersetzter Text gespeichert wird, das PDF-Layout jedoch fehlschlägt, verwenden Sie vor dem Start von **New translation** die angebotene Layoutwiederholung und exportieren Sie erneut. Die Layoutwiederherstellung kann gespeicherte Übersetzungen ohne eine weitere Modellanforderung wiederverwenden; das Erstellen einer neuen Ausgabe oder das Übersetzen von fehlendem Text können weiterhin Anforderungen stellen.

Vergleichen Sie Lesereihenfolge, Tabellen, Bildunterschriften und Code mit dem Original. In v1.4.1 wird ein nicht platzierbarer Link, Lesezeichen oder Zielort als Klickziel weggelassen, anstatt eine ganze übersetzte Seite durch die Originalprosa zu ersetzen. Überprüfen Sie sowohl den übersetzten Text als auch die Navigation in der exportierten Datei. Ein fehlender Link bedeutet nicht, dass die umgebende Übersetzung fehlt.

## Überprüfen Sie das wissenschaftliche Layout {/* #scientific-layout */}

Bevor Sie eine exportierte Übersetzung verwenden, vergleichen Sie eine Multi-Panel-Figur und eine Tabelle mit dem Original. Bewahren Sie Legenden mit ihren Panels auf, überprüfen Sie gruppierte Header und Zeilenbeschriftungen und überprüfen Sie Formeln, Superscripts, Symbole und Einheiten. v0.37.1 verbessert diese Quellbeziehungen und akzeptiert gültige eingebettete Glyphennamenunterschiede während der Regeneration, aber das Original bleibt der Beweis für ein Zitat oder eine wissenschaftliche Behauptung. Wenn ein älterer Export Inhalte verloren hat, aktualisieren Sie die App und exportieren Sie erneut aus der gespeicherten Übersetzung. das Original behalten und die neue Datei vergleichen.

In v1.0.0 bereitet **New translation** frischen Quelltext vor, bevor die neue Ausgabe gestartet wird. Verwenden Sie es, wenn Sie absichtlich neue Extraktions- oder andere Übersetzungseinstellungen benötigen; Eine gewöhnliche Wiederholung behält die Einstellungen der vorhandenen Edition bei. Warten Sie auf die Quellvorbereitung und überprüfen Sie die Reihenfolge, Formeln und gruppierten Inhalt, bevor Sie exportieren. Das Starten einer neuen Edition kann neue Modellanforderungen stellen.

## Wählen Sie ein Content-First Layout {/* #content-first */}

Vor Beginn **New translation**, expandieren **Advanced** und ermöglichen **Content first** Wenn Sie ein einspaltiges Leselayout bevorzugen. Es ist standardmäßig deaktiviert und mit dieser Übersetzungsedition gespeichert; seine Einstellungen sind beim Übersetzen gesperrt. Um das Layout zu ändern, erstellen Sie eine neue Edition, anstatt Retry als Einstellungsänderung zu behandeln.

In diesem Layout werden übersetzte Texttexte und Bildunterschriften wiedergegeben, während Originalbilder, Tabellen, Formeln und Bibliographie beibehalten werden. Vergleichen Sie das Source-to-Output-Seiten-Mapping, öffnen Sie dann das exportierte PDF erneut und prüfen Sie Zahlen und Bildunterschriften. Ausgabeseitenzahlen können vom Original abweichen: zitieren und überprüfen Sie Ansprüche gegen das Quell-PDF.

### Wenn eine Seite nicht dargestellt werden kann {/* #partial-page-recovery */}

Fixed-Layout-Übersetzung in v1.2.0 hält erfolgreich gerenderte Seiten, wenn eine andere Seite ausfällt. Überprüfung **Translation issues**Identifizieren Sie die betroffene Seite und vergleichen Sie sie mit dem Original. Halten Sie unübersetzten Text als solchen sichtbar; beschreiben Sie ein teilweise gerendertes PDF nicht als vollständige Übersetzung. Versuchen Sie die betroffene Arbeit erneut, wenn der Leser sie anbietet, öffnen Sie dann die exportierte Datei erneut und überprüfen Sie diese Seite erneut. Eine gesunde Seite, die beibehalten wird, überprüft nicht ihre Terminologie oder wissenschaftliche Interpretation.

## Alte Fixed-Layout-Exporte erneut prüfen {/* #native-boundaries */}

v1.3.2 und v1.3.3 verbessern die native Textrekonstruktion um Zeilenumbrüche, Spaltengrenzen, Beschriftungen und Inline-Formeln. Sie halten auch übersetzten Text davon ab, native Notation, Formularbeschriftungen und angrenzende Grafiken zu verdrängen. Für einen älteren problematischen Export behalten Sie das ursprüngliche PDF und die gespeicherte Übersetzung bei, aktualisieren die App, exportieren und vergleichen die betroffenen Seiten erneut. Wenn die extrahierte Quelle selbst unvollständig ist, verwenden Sie **New translation** für die frische Zubereitung; Dies kann neue Modellanforderungen stellen.

Überprüfen Sie die Lesereihenfolge über Spalten, Abbildungs-/Beschriftungspaare, mathematische Symbole und anklickbare Referenzen. Ein repariertes Layout bestätigt nicht die Übersetzung oder den zugrunde liegenden wissenschaftlichen Anspruch.

v1.3.5 verbessert wissenschaftliche Textsegmentierung und Rückschreiben ins ursprüngliche Layout und trennt Vorschauprüfung und Generierung. Prüfen Sie zuvor betroffene Spalten, Beschriftungen und Formeln im exportierten PDF erneut. Auch eine abgeschlossene Übersetzung muss mit dem Original verglichen werden.
