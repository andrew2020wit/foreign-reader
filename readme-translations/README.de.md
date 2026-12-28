# Foreign Reader

[English](../README.md) | [Русский](README.ru.md) | [Українська](README.uk.md) | **Deutsch** | [Français](README.fr.md) | [Español](README.es.md)

> Dies ist eine Übersetzung. Maßgeblich ist das [englische Dokument](../README.md); bei Abweichungen gilt der englische Text.

Die beste Web-App zum Lesen von Büchern in einer Fremdsprache. Mit optionaler Übersetzung jedes Satzes und integriertem Wörterbuch.
Für den persönlichen Gebrauch ist sie kostenlos.

**[Foreign Reader öffnen](https://andrew2020wit.github.io/foreign-reader/)** | [Videoanleitung](https://andrew2020wit.github.io/foreign-reader/assets/guide/foreign-reader-guide.mp4) ([YouTube](https://www.youtube.com/watch?v=ZqPU60VUkP4)) | [Änderungsverlauf](../changelog.md)

![Ein Buch mit der Übersetzung eines Satzes und dem Wörterbuch](../imgs/book.jpg)

- Klicken Sie auf einen Satz, um seine Übersetzung zu sehen, und auf ein Wort, um es im Wörterbuch zu sehen.
- Eine Registrierung ist nicht nötig: Ihre Bücher, Lesezeichen und Einstellungen werden nur in Ihrem Browser gespeichert.
- Nach dem ersten Besuch funktioniert die App ohne Internet.
- Sie läuft auf Computern, Tablets und Smartphones und bleibt auch bei sehr großen Büchern schnell.

## Schnellstart

1. Öffnen Sie [Foreign Reader](https://andrew2020wit.github.io/foreign-reader/).
2. Beim ersten Start lädt die App ein englisches Wörterbuch herunter (etwa 4 MB) und bietet mehrere englische Bücher mit russischer
   Übersetzung an. Sie können beides abbrechen, dann bietet die App es beim nächsten Start erneut an.
3. Öffnen Sie ein Buch und klicken Sie auf einen beliebigen Satz.

All das und mehr zeigt die Videoanleitung (3 Minuten, ohne Ton, Untertitel auf Englisch):

<a href="https://andrew2020wit.github.io/foreign-reader/assets/guide/foreign-reader-guide.mp4"><img src="../imgs/video-guide.jpg" width="480" alt="Videoanleitung"></a>

Um sie als eigenständige App zu nutzen, wählen Sie im Menü Ihres Browsers „Installieren“ oder „Zum Startbildschirm hinzufügen“.

## Bücher

„Buch importieren“ auf der Startseite öffnet eine oder mehrere Dateien auf einmal:

| Format | Was Sie erhalten |
| --- | --- |
| `.txt` | Den Text. Die Zeichenkodierung wird automatisch erkannt |
| `.epub` | Den Text mit Bildern und das Inhaltsverzeichnis |
| `.fb2` | Den Text mit Anmerkungen und Bildern und die Kapitelüberschriften |
| `.book.json` | Ein Buch von Foreign Reader: Text, Bilder, Überschriften, Lesezeichen, Übersetzung und Leseposition |
| `.docx` | Eine Übersetzung für ein Buch, das Sie schon haben, siehe „So fügen Sie eine Übersetzung hinzu“ |
| `.zip`, `.gz`, `.tar` | Alle Bücher aus dem Archiv |

Die Bücher, die die App anbietet, liegen auch im Ordner [books](../books). Einige davon enthalten am Anfang unlesbaren Text:
Er stammt aus den ursprünglichen EPUB-Dateien.

Das Menü eines Buches auf der Startseite enthält:

- **Bearbeiten**: Titel, Sprachen des Buches und der Übersetzung, Überschriften, Lesezeichen und Übersetzung.
- **Exportieren**: speichert das Buch mit seinen Lesezeichen, seiner Übersetzung und der Leseposition in einer `.book.json`-Datei.
- **Löschen**: Vorher wird eine Kopie des Buches in eine Datei exportiert.

> **Bewahren Sie Kopien Ihrer Bücher auf.** Sie existieren nur in Ihrem Browser und verschwinden, wenn Sie die Daten der Website löschen.
> Exportieren Sie die Bücher, die Ihnen wichtig sind; mit denselben Dateien können Sie sie auf ein anderes Gerät übertragen.

### So fügen Sie eine Übersetzung hinzu

Ein Buch aus einer `.txt`-, `.epub`- oder `.fb2`-Datei hat zunächst keine Übersetzung. So fügen Sie sie hinzu:

1. Wählen Sie im Menü des Buches „Bearbeiten“, dann „Für die Übersetzung exportieren“. Sie erhalten ein Word-Dokument.
2. Übersetzen Sie das Dokument mit einem beliebigen Dienst, der die Formatierung beibehält, zum Beispiel im Google Übersetzer unter
   „Dokumente“. Das Symbol in der Kopfzeile des Editors öffnet ihn. Diesen Link können Sie unter „Einstellungen“, „Sonstiges“ ändern.
3. Wählen Sie „Übersetzung importieren“, wählen Sie das übersetzte Dokument aus und speichern Sie das Buch.

Sie können das übersetzte Dokument auch mit „Buch importieren“ auf der Startseite öffnen: Die App findet das Buch selbst und fügt die
Übersetzung hinzu, wenn es noch keine hat. „Übersetzung löschen“ im Editor entfernt die Übersetzung aus dem Buch.

## Lesen

- **Übersetzung**: Klicken Sie auf einen Satz. Die Übersetzungsschaltfläche in der Kopfzeile blendet die Übersetzung des ganzen Textes ein
  oder aus. Ein Satz ohne Übersetzung erhält ein Symbol, das seine Online-Übersetzung in einem neuen Tab öffnet. Den Dienst und die Sprachen
  können Sie unter „Einstellungen“, „Sonstiges“ ändern; dort lässt sich das Symbol auch ausschalten.
- **Wörterbuch**: Klicken Sie auf ein Wort. Auf einem schmalen Bildschirm doppelklicken Sie darauf.
- **Lesezeichen**: Der Stern setzt oder entfernt ein Lesezeichen am aktuellen Absatz, dem mit dem Rahmen.
- **Menü**: Lesezeichen, Überschriften, helles oder dunkles Design und ein Feld, um über die Nummer zu einem Absatz zu springen oder einen Text
  zu suchen.
- Die App merkt sich in jedem Buch, wo Sie aufgehört haben.
- Die Zahlen in der Kopfzeile sind der aktuelle Absatz, die nächste Überschrift und der letzte Absatz.

| Taste | Aktion |
| --- | --- |
| `n` | Nächster Absatz |
| `1` | Lesezeichen setzen oder entfernen |
| `0` oder `Esc` | Menü |
| `Home` (`Pos1`) | Startseite |
| `5` | Position synchronisieren, falls eingeschaltet |

## Wörterbuch

Das englische Wörterbuch enthält etwa 57.000 Wörter und Wendungen mit Definitionen, Lautschrift, Synonymen und Beispielen. Es wurde aus
Open English WordNet und Wiktionary erstellt: siehe [Quellen und Lizenz](../dictionary/english-dictionary-readme.md).

Die App findet die Grundform eines englischen Wortes selbst: *went* → *go*, *wolves* → *wolf*.

Über dem Eintrag stehen Links zum selben Wort in Online-Wörterbüchern. Sie können sie unter „Einstellungen“, „Wörterbuch“ ändern.

Das Wörterbuch hat auch eine eigene Seite: das Buchsymbol auf der Startseite. Dort können Sie bei der Suche `*` anstelle beliebiger
Buchstaben verwenden.

### Ein anderes Wörterbuch

Unter „Einstellungen“, „Wörterbuch“ können Sie ein eigenes Wörterbuch importieren, auch für eine andere Sprache. Es ist eine JSON-Datei in
[diesem Format](../dictionary/dictionary.interface.ts) oder ein Archiv mit solchen Dateien. Es ersetzt das vorhandene Wörterbuch.

Für eine andere Sprache als Englisch schalten Sie dort „Eingebaute Morphologie verwenden“ aus und importieren Sie
eigene Dateien mit Wortformen und Regeln. Beispiele finden Sie in [dictionary/morphology](../dictionary/morphology).

### Das Wörterbuch in anderen Programmen

Sie können ein Wort über einen Link öffnen, zum Beispiel aus einer Browser-Erweiterung:

- `https://andrew2020wit.github.io/foreign-reader/dictionary-viewer?term=framework`
- `https://andrew2020wit.github.io/foreign-reader/dictionary-viewer?hideInput=true&hideMenu=true&term=framework`, nur der Eintrag

Chrome-Erweiterungen, die das nutzen können:

- [One click side panel dictionary](https://chromewebstore.google.com/detail/one-click-side-panel-dict/bihbnoacpbepagocdgpghehbdeacdfjh)
  ([Quellcode](https://github.com/andrew2020wit/dictionary-sidebar-chrome-extension)): zeigt das Wort an, auf das Sie auf einer beliebigen Seite klicken.
- [Selection Search](https://chromewebstore.google.com/detail/selection-search/gipnlpdeieaidmmeaichnddnmjmcakoe), von einem anderen Autor: Schreiben Sie
  in den Einstellungen `%s` anstelle des Wortes.

## Einstellungen

- **Erscheinungsbild**: die Sprache der Oberfläche, heller, dunkler oder Systemmodus und ein Design für jeden davon. Es gibt ruhige Designs für langes Lesen.
- **Buchstile**: Textgrößen, Seitenbreite, Schriftart, Farben und ein Hintergrundbild aus Ihrer Datei, mit Vorschau.
  Sie gelten nur für die Seite eines Buches.
- **Wörterbuch**: Import eines Wörterbuchs, Wortformen, Links zu Online-Wörterbüchern.
- **Synchronisierung**: hält die Leseposition auf mehreren Geräten gleich. Dafür brauchen Sie einen
  [eigenen Server](../sync-service/sp-readme.md); standardmäßig ist sie ausgeschaltet.
- **Sonstiges**: die Online-Übersetzung von Sätzen, Links zu einem Übersetzer und einem Cloud-Speicher im Buch-Editor.

## Ihr eigener KI-Agent

Ein KI-Agent oder KI-Chat kann Bücher, Wörterbücher und andere Dateien für die App erstellen. Geben Sie ihm die Anleitung für Ihre Aufgabe
als Kontext: Hängen Sie die Datei an oder senden Sie einen Link darauf. Die Anleitungen sind auf Englisch.

| Anleitung | Was der Agent damit tun kann |
| --- | --- |
| [JSON-Buch](../public-ai-docs/json-book-format.md) | Ein Buch erstellen, bearbeiten oder eine Übersetzung hinzufügen |
| [Wörterbuch und Morphologie](../public-ai-docs/dictionary-and-morphology-format.md) | Ein Wörterbuch erstellen, ebenso Dateien mit Wortformen für eine andere Sprache als Englisch |
| [Synchronisierung der Position](../public-ai-docs/position-sync-api.md) | Ihren eigenen Synchronisierungsserver erstellen |

## Verwandte Projekte

Bücher:

- [AF JSON Book Creator](https://andrew2020wit.github.io/af-json-book-creator/)
  ([Quellcode](https://github.com/andrew2020wit/af-json-book-creator)): erstellt im Browser Bücher aus Textdateien, EPUB und Untertiteln.
- [epub-to-json-for-fr](https://github.com/andrew2020wit/epub-to-json-for-fr): konvertiert EPUB-Dateien und kann sie automatisch übersetzen.
- [srt-to-json-book](https://github.com/andrew2020wit/srt-to-json-book): konvertiert `.srt`-Untertitel.
- [Ein Prompt](../ai-promts/gemini-ai-promt-convert-mp3-to-json-book.txt) für einen KI-Chat, der aus einer Audiodatei ein Buch macht.

Das Format eines Buches ist in [book-interface](../book-interface) beschrieben.

Wörterbücher:

- [dsl-dictionary-parser](https://github.com/andrew2020wit/dsl-dictionary-parser): konvertiert das englisch-russische Lingvo-Wörterbuch (DSL).
- [cald-mdx-to-json](https://github.com/andrew2020wit/cald-mdx-to-json): konvertiert das Cambridge Advanced Learner's Dictionary, 4. Auflage (MDX).
- [json-dictionary-utils](https://github.com/andrew2020wit/json-dictionary-utils): fügt mehrere Wörterbücher zusammen und exportiert sie nach Anki.

Die Konverter sind für diese Wörterbücher gemacht und funktionieren mit anderen möglicherweise nicht.

## Lizenz

- Der Autor dieser Anwendung ist Andrii Faurash.
- Sie dürfen sie nur für persönliche, nicht kommerzielle Zwecke verwenden.
- Nehmen Sie sie (oder Teile davon) nicht in andere Anwendungen, Bibliotheken, Produkte oder Dienste auf.
- Geben Sie keine veränderten Kopien weiter.
- Sie dürfen sie gemäß dieser Lizenz kostenlos verwenden.
- Diese Anwendung wird „WIE BESEHEN“ bereitgestellt.
- Der Autor dieser Anwendung übernimmt keinerlei Garantien.

Copyright (c) 2023-2026 Andrii Faurash
