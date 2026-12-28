# Foreign Reader

**English** | [Русский](readme-translations/README.ru.md) | [Українська](readme-translations/README.uk.md) | [Deutsch](readme-translations/README.de.md) | [Français](readme-translations/README.fr.md) | [Español](readme-translations/README.es.md)

The best web application for reading books in a foreign language. With an optional translation of every sentence and a built-in dictionary.
It is free for personal use.

**[Open Foreign Reader](https://andrew2020wit.github.io/foreign-reader/)** | [Video guide](https://andrew2020wit.github.io/foreign-reader/assets/guide/foreign-reader-guide.mp4) ([YouTube](https://www.youtube.com/watch?v=ZqPU60VUkP4)) | [Changelog](changelog.md)

![A book with the translation of a sentence and the dictionary](imgs/book.jpg)

- Click a sentence to see its translation, and a word to see it in the dictionary.
- There is nothing to register: your books, bookmarks and settings are kept only in your browser.
- After the first visit it works without the Internet.
- It works on computers, tablets and phones, and stays fast with very big books.

## Quick start

1. Open [Foreign Reader](https://andrew2020wit.github.io/foreign-reader/).
2. At the first start the app downloads an English dictionary (about 4 MB) and offers several English books with a Russian translation.
   You can cancel both, then the app offers them again at the next start.
3. Open a book and click any sentence.

The video guide (3 minutes, no sound) shows all of this and more:

<a href="https://andrew2020wit.github.io/foreign-reader/assets/guide/foreign-reader-guide.mp4"><img src="imgs/video-guide.jpg" width="480" alt="Video guide"></a>

To have it as a separate application, use "Install" or "Add to Home screen" in the menu of your browser.

## Books

"Import book" on the home page opens one or several files at once:

| Format | What you get |
| --- | --- |
| `.txt` | The text. The encoding is detected automatically |
| `.epub` | The text with images and the table of contents |
| `.fb2` | The text with notes and images, and the titles of chapters |
| `.book.json` | A book of Foreign Reader: the text, images, headers, bookmarks, translation and reading position |
| `.docx` | A translation for a book that you already have, see "How to add a translation" |
| `.zip`, `.gz`, `.tar` | All books from the archive |

The books that the app offers are also in the folder [books](books). Some of them have unreadable text at the beginning:
it comes from the original EPUB files.

The menu of a book on the home page has:

- **Edit**: the title, the languages of the book and of its translation, headers, bookmarks and translation.
- **Export**: saves the book to a `.book.json` file, with its bookmarks, translation and reading position.
- **Delete**: a copy of the book is exported to a file first.

> **Keep copies of your books.** They exist only in your browser and disappear if you clear the data of the site. Export the books
> that are important to you, and use the same files to move them to another device.

### How to add a translation

A book from a `.txt`, `.epub` or `.fb2` file has no translation at first. To add it:

1. In the menu of the book choose "Edit", then "Export for translation". You get a Word document.
2. Translate the document in any service that keeps the format, for example in Google Translate, "Documents". The icon in the header of the
   editor opens it. You can change this link in Settings, Other.
3. Choose "Import translation", select the translated document and save the book.

You can also open the translated document with "Import book" on the home page: the app finds the book by itself and adds the translation, if
the book has none yet. "Delete translation" in the editor removes the translation from the book.

## Reading

- **Translation**: click a sentence. The translation button in the header shows or hides the translation of the whole text.
  A sentence without a translation gets an icon that opens its online translation in a new tab. You can change the service and the languages,
  or turn the icon off, in Settings, Other.
- **Dictionary**: click a word. On a narrow screen, double-click it.
- **Bookmarks**: the star adds or removes a bookmark on the current paragraph, the one in the frame.
- **Menu**: bookmarks, headers, light or dark theme, and a field to go to a paragraph by its number or to find a text.
- The app remembers where you stopped in each book.
- The numbers in the header are the current paragraph, the next header and the last paragraph.

| Key | Action |
| --- | --- |
| `n` | Next paragraph |
| `1` | Add or remove a bookmark |
| `0` or `Esc` | Menu |
| `Home` | Home page |
| `5` | Sync the position, if it is turned on |

## Dictionary

The English dictionary has about 57,000 words and phrases with definitions, transcriptions, synonyms and examples. It is made from Open English
WordNet and Wiktionary: see [its sources and licence](dictionary/english-dictionary-readme.md).

The app finds the dictionary form of an English word itself: *went* → *go*, *wolves* → *wolf*.

Above the article there are links to the same word in online dictionaries. You can change them in Settings, Dictionary.

The dictionary also has its own page: the book icon on the home page. There you can search with `*` in place of any letters.

### Another dictionary

You can import your own dictionary, also for another language, in Settings, Dictionary. It is a JSON file in
[this format](dictionary/dictionary.interface.ts), or an archive with such files. It replaces the present dictionary.

For a language other than English, turn off "Use built-in morphology" there and import your own files with word forms and rules. Examples are in
[dictionary/morphology](dictionary/morphology).

### The dictionary in other programs

You can open a word by a link, for example from a browser extension:

- `https://andrew2020wit.github.io/foreign-reader/dictionary-viewer?term=framework`
- `https://andrew2020wit.github.io/foreign-reader/dictionary-viewer?hideInput=true&hideMenu=true&term=framework`, only the article

Extensions for Chrome that can use it:

- [One click side panel dictionary](https://chromewebstore.google.com/detail/one-click-side-panel-dict/bihbnoacpbepagocdgpghehbdeacdfjh)
  ([source](https://github.com/andrew2020wit/dictionary-sidebar-chrome-extension)): shows the word that you click on any page.
- [Selection Search](https://chromewebstore.google.com/detail/selection-search/gipnlpdeieaidmmeaichnddnmjmcakoe), by another author: write
  `%s` in place of the word in its settings.

## Settings

- **Appearance**: the language of the interface, light, dark or system mode, and a theme for each of them. There are calm themes for long reading.
- **Book styles**: text sizes, page width, font, colors and a background image from your file, with a preview. They apply only to the page of
  a book.
- **Dictionary**: import of a dictionary, word forms, links to online dictionaries.
- **Sync**: keeps the reading position the same on several devices. It needs [your own server](sync-service/sp-readme.md) and is off by default.
- **Other**: the online translation of sentences, links to a translator and a cloud drive in the book editor.

## Your own AI agent

An AI agent or chat can make books, dictionaries and other files for the app. Give it the guide for your task as context: attach the file
or send a link to it.

| Guide | What the agent can do with it |
| --- | --- |
| [JSON book](public-ai-docs/json-book-format.md) | Create a book, edit it or add a translation |
| [Dictionary and morphology](public-ai-docs/dictionary-and-morphology-format.md) | Make a dictionary, and files with word forms for a language other than English |
| [Position sync](public-ai-docs/position-sync-api.md) | Create your own sync server |

## Related projects

Books:

- [AF JSON Book Creator](https://andrew2020wit.github.io/af-json-book-creator/)
  ([source](https://github.com/andrew2020wit/af-json-book-creator)): makes books from text files, EPUB and subtitles in the browser.
- [epub-to-json-for-fr](https://github.com/andrew2020wit/epub-to-json-for-fr): converts EPUB files and can translate them automatically.
- [srt-to-json-book](https://github.com/andrew2020wit/srt-to-json-book): converts `.srt` subtitles.
- [A prompt](ai-promts/gemini-ai-promt-convert-mp3-to-json-book.txt) for an AI chat that makes a book from an audio file.

The format of a book is described in [book-interface](book-interface).

Dictionaries:

- [dsl-dictionary-parser](https://github.com/andrew2020wit/dsl-dictionary-parser): converts the Lingvo en-ru dictionary (DSL).
- [cald-mdx-to-json](https://github.com/andrew2020wit/cald-mdx-to-json): converts Cambridge Advanced Learner's Dictionary, 4th edition (MDX).
- [json-dictionary-utils](https://github.com/andrew2020wit/json-dictionary-utils): joins several dictionaries and exports them to Anki.

The converters are made for these dictionaries and may not work with others.

## Licence

- The author of this application is Andrii Faurash.
- You can use it only for personal non-commercial purposes.
- Don't include it (or part of it) in any other application/library/product/service.
- Don't share modified copies.
- You can use it without paying accordingly to this Licence.
- This application is provided "AS IS".
- The author of this application doesn't provide any guarantees.

Copyright (c) 2023-2026 Andrii Faurash
