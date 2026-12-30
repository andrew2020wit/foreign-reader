- 2026.12.30 7.30.2 home page: the button "Import book" is less prominent.
- 2026.12.28 7.30.1 a translated document can be opened on the home page, a translation can be deleted.
    - Home page: "Import book" opens translated Word documents (`.docx`) too, also from an archive. The app finds the book by itself and adds
      the translation, if the book has none yet. A book and its translation can be chosen together.
    - Home page: a message tells when the book is not in the library, when it already has a translation, and when some lines are not translated.
    - Book editor: the new button "Delete translation". The translation and the bookmarks are deleted at once after the confirmation, without "Save".
    - Import of a translation: the exported document that is not translated yet is refused.
- 2026.12.26 7.29.4 better splitting into sentences, more words found in the dictionary, smaller books with repeated images.
    - Import: a sentence ends after a closing quote of any language: «Иди!», „Geh!“, »Geh!«, « Va ! ». A quote or an apostrophe inside a
      sentence does not split it. The books that you already have stay as they are.
    - Import of EPUB: headers and covers are found when the paths in the file are in another case or with backslashes, and when one of its two tables
      of contents is empty.
    - Import: Japanese, Korean and old Mac text files are read correctly.
    - Import of a translation: any Word document works, and an empty paragraph does not lose the translation of a line.
    - Dictionary: words and phrases are found with any apostrophe, hyphen, accent, space or line break in them.
    - Search in a book: the same for apostrophes, hyphens and accents, don't finds don’t.
    - An image that a book has several times is saved only once, also in the exported file. The format of a book has a new optional section
      `imageContents`, see `book-interface`.
    - Fixes: bookmarks changed in two tabs, the position is saved again after an error, opened translations do not get into another book, the
      dictionary is not called empty while it is loading.
- 2026.12.26 7.28.6 a book opens exactly where you stopped, more reliable import and search.
    - Reading: a book opens at the same place on the screen, not only at the same paragraph, also after a change of the window width.
    - Reading: the app asks the browser not to delete your books. Firefox shows a question about it.
    - Reading: the end of a book is not hidden behind the toolbar of a phone browser, `Esc` closes the dictionary popup.
    - Search in a book: it finds phrases that are in two sentences, and tells when there is no such text after the current paragraph.
    - Import of EPUB: chapters are not lost any more. If the file itself does not have some of them, a message names them. To get the lost
      chapters of a book that you already have, import its file again.
    - Import: soft hyphens inside words are removed, and an ellipsis does not leave a line with only a punctuation mark.
    - Import: clear messages for protected (DRM), damaged and password-protected files, and for books, dictionaries and morphology rules with
      wrong fields.
    - Dictionary: better order of suggestions, Back and Forward of the browser show the previous words, a click on the same word in a book
      opens it again, copied words with soft hyphens are found.
    - Links to online dictionaries: wrong lines are shown in the settings, and all the links can be removed.
    - Position sync: the address of the server must start with `http://` or `https://`, a slash at its end does not matter.
    - Fixes: books with a dot in the id open without the Internet, notifications are not too bright in dark themes, a message when the list of
      books cannot be read.
- 2026.12.26 7.27.0 more information in books and dictionaries, safer import and export.
    - Books: the export keeps the reading position, and the import opens the book there.
    - Books: a book has the languages of its text and translation, for example for screen readers. They come from EPUB and FB2, and you can
      choose them in the book editor.
    - Books: a JSON book with wrong numbers of paragraphs is not imported, a message names the first wrong one.
    - The format of a book has new optional fields `language`, `translationLanguage` and `position`, see `book-interface`.
    - Dictionary: a click on a synonym or an antonym opens it, phrases too (run away).
    - Dictionary: the name, license, date and number of words of the installed dictionary are in Settings, Dictionary.
    - Dictionary: an article shows the original spelling of the word (Polish - polish). To get the spelling, the name and the license for a
      dictionary that you already have, import it again.
    - Fixes: the text does not move while you scroll in some browsers, words with underscores around them, the hotkey `n` with Caps Lock,
      links to online dictionaries with several places for the word, the icon of the installed app on Android.
- 2026.12.26 7.22.1 a new video guide, see the README.
- 2026.12.26 guides for AI agents, see `public-ai-docs`: your agent can create and translate books, make dictionaries and files with word forms,
  or write your own position sync server.
- 2026.12.26 7.22.0 images in books.
    - Import of images and covers from EPUB and FB2. To get the images of a book that you already have, import its file again.
    - The format of a book has a new optional section `images`, see `book-interface`.
- 2026.12.26 7.21.0 the interface in six languages: English, Russian, Ukrainian, German, French and Spanish.
    - The app takes the language of the browser at first, you can choose another one in Settings, Appearance.
- 2026.12.26 7.20.0 a big update: new design, easier import of books, an English dictionary out of the box.
    - Books: import of EPUB, FB2, text files in any encoding and archives, several files at once.
    - Books: the app offers several English books with a Russian translation at the first start.
    - Book editor: change the title, headers and bookmarks of a book, add a translation with the help of a Word document.
    - Reading: a sentence without a translation has an icon that opens its online translation.
    - Dictionary: a new English dictionary with about 57,000 words and phrases, the app offers to download it at the first start.
    - Dictionary: the app finds the dictionary form of English words itself (went - go, wolves - wolf).
    - Dictionary: a double click on a synonym or an antonym opens it.
    - Appearance: light and dark themes, calm themes for long reading, a new font for books.
    - Settings: divided into tabs, book styles have a preview, the background image is chosen from your files.
    - Safer data: a failed import keeps your old books and dictionary, a book is deleted only after its copy is saved to a file.
    - Many fixes: the reading position, bookmarks, hotkeys in any keyboard layout, word selection, dictionary search, work without the Internet.
- 2026.09.04 5.1.2 fix: restoreCurrentPositionAfterWindowResizing
- 2026.08.31 5.1.0 settings: sync toggler
- 2026.08.22 v5 technical rework, betta version
- 2026.05.02 removed SpeechEngine, removed the translation menu, use utils instead.
                Add support for a local sync book position server.
                Angular has been updated, some code refactoring.
- 2026.02.26 some improvements for a desktop view
- 2026.02.26 v3: new feature: external online dictionary, see settings. 
- 2026.02.26 v3: fix: restore the current book position after window resizing
- 2026.02.26 v3: remove srt import, favorite words, examples, some settings,
- 2026.02.26 v3: update angular v19 => v20
- 2025.11.04 the empty paragraph is changed, mobile css fix.
- 2025.02.23 confirm for book delete, auto save before delete, css fix for home - mobile
- 2024.12.20 autofocus for popup menu input.
- 2024.12.20 fix progress bar
- 2024.12.20 Updated to angular-18
- 2024.12.07 Foreign Reader Synchronization Server (concept)
- 2024.12.03 mobile css fix
- 2024.11.10 hideMenu options for dictionary viewer
- 2024.11.09 added Google Analytics
- 2024.11.04 anki connect rework
- 2024.10.05 Updated to angular-17
- 2024.09.24 Open a srt-file (subtitles) as a plain text (to-do: remove html tags)
- 2024.08.30 Convert srt-files (subtitles) to json-book (Foreign Reader)
- 2024.08.20 Convert epub-files to json files for Foreign Reader
- 2024.08.18 ExternalId
- 2024.08.11 Anki connect - add tags to anki items.
- 2024.07.27 SpeechEngine
- 2024.04.10 Favorite Phrases - united with examples, other improvement.
- 2024.04.07 Favorite Phrases
- 2024.03.27 Show all translation
- 2024.03.24 TranslateOne - 'h' hotkey
- 2024.03.17 export-import translation improvement
- 2024.03.16 pwa fix
- 2024.03.13 import examples without timestamp
- 2024.03.09 examples: hot keys (for first example) and custom styles
- 2024.02.29 background-image
- 2024.02.25 GoToPrevMark: k - key. 
- 2024.02.24 Mobile: pop-up dictionary
- 2024.02.21 Book format is changed.
- 2024.02.21 New translation system: export-import translation (offline-translation).
- 2024.02.21 online-translation functionality is removed because of "to many request"-errors.
- 2024.02.21 default translation port - 3007
- 2024.02.17 Foreign Reader is created.
