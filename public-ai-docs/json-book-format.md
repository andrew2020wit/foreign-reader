# JSON book format (`.book.json`)

A guide for AI agents that create or edit books for [Foreign Reader](https://andrew2020wit.github.io/foreign-reader/), a web
application for reading books in a foreign language with a translation of every sentence.

- TypeScript types: [book.interface.ts](../book-interface/book.interface.ts) (use `IBook` and the types in it, the `IDB…` types are
  internal) and [book-json.interface.ts](../book-interface/book-json.interface.ts).
- Real books: [books](../books), one `.book.json` file in each archive.

## Example

A complete book that can be imported:

```json
{
  "jsonContentDescription": "ForeignReaderBook",
  "book": {
    "id": "the-fox-en-uk",
    "title": "The Fox",
    "language": "en",
    "translationLanguage": "uk",
    "content": [
      { "id": 0, "text": ["Chapter 1"] },
      { "id": 1, "text": ["The fox was hungry.", "It went to the river."] },
      { "id": 2, "text": ["“Good morning!” said the fish."] }
    ],
    "translation": {
      "0-0": "Розділ 1",
      "1-0": "Лисиця була голодна.",
      "1-1": "Вона пішла до річки.",
      "2-0": "«Доброго ранку!» — сказала риба."
    },
    "headers": [{ "id": 0, "text": "Chapter 1" }],
    "markedItems": [],
    "images": [
      {
        "id": 2,
        "images": [
          {
            "content": "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==",
            "name": "A fish in the river",
            "width": 1,
            "height": 1
          }
        ]
      }
    ]
  }
}
```

## File

- JSON in UTF-8. The name must end with `.json`, the usual one is `<title>.book.json`.
- One file has one book.
- Files can be put in an archive: `.zip`, `.gz` (one file), `.tar`, `.tar.gz` or `.tgz`. All books from it are imported. An archive inside an
  archive is not opened.
- The user opens the file with "Import book" on the home page of the app.

## Fields

Top level:

| Field | Required | Description |
| --- | --- | --- |
| `jsonContentDescription` | Recommended | Always `"ForeignReaderBook"` |
| `book` | Yes | The book |

`book`:

| Field | Required | Description |
| --- | --- | --- |
| `id` | Recommended | String, unique for each book. See [Book id](#book-id) |
| `title` | Yes | Not empty string |
| `language` | Recommended | Language of the text. See [Languages](#languages) |
| `translationLanguage` | Recommended if there is a translation | Language of the translation |
| `content` | Yes | Array of paragraphs, at least one |
| `translation` | No | Object: sentence key → translated sentence |
| `headers` | Write `[]` if none | Table of contents |
| `markedItems` | Write `[]` if none | Bookmarks of the user: array of paragraph ids |
| `images` | No | Images between paragraphs |
| `imageContents` | No | Contents of repeated images. See [Repeated images](#repeated-images) |
| `position` | No | Paragraph where the user stopped reading. Leave it out in a new book |

A book with a wrong type in `title`, `headers`, `markedItems` or `translation` is refused, and the message names the field and the place of the wrong
value: `headers[2]`, `translation["1-0"]`. In older files the last three can be missing or `null`: the app takes them as empty.

Other fields, for example `description` in older files, are ignored and are lost when the app exports the book.

### Languages

`language` and `translationLanguage` are BCP 47 codes: `"en"`, `"uk"`, `"pt-BR"`. Not names: `"English"` is wrong.

- The app marks the text and the translation with them, so that browsers and screen readers know the language. Nothing else depends on them now.
- Leave a field out if you do not know the language. A wrong code is dropped without a message, the book is imported.
- The user can change both in "Edit" in the menu of the book.

### `content`

Array of paragraphs `{ "id": number, "text": string[] }` in the reading order.

- **The `id` of a paragraph must be equal to its index in `content`**: 0, 1, 2 and so on, without gaps. The reading position,
  bookmarks, headers, images and translation all rely on it. A file with other ids is refused, and the message names the first wrong one.
- `text` is an array of sentences. A sentence is the unit of translation: the reader clicks it and sees the translation of all of it.
- `text` is required in every paragraph, a file without it is refused. It can be an empty array: the paragraph is then shown as an empty line.
- The text is plain. HTML and Markdown are not interpreted: the reader would see the tags.
- The app puts a space between sentences, so write them without spaces at the ends.
- `\n` inside a sentence is shown as a line break. Use it only if the break matters, as in a poem.

### `translation`

The key is `"<paragraph id>-<index of the sentence in text>"`, both from zero: `"1-0"` is the first sentence of the paragraph 1.

- One sentence has one translation. Do not join the translations of two sentences under one key.
- Leave out the key of a sentence that has no translation. The book can have no translation at all: the app shows a link to an online
  translator in place of a missing sentence.
- A key without a sentence is not shown anywhere.
- Every value must be a string. A file with `null` or a number under a key is refused.

### `headers`

Array of `{ "id": number, "text": string }`, where `id` is the paragraph where the chapter starts.

- Both fields are required in every header. A file with a header without one of them or with an `id` like `"0"` is refused.
- Sort them by `id`: the app sorts them itself when it opens a book, but other programs may not. One paragraph can have only one header.
- The text of the header is shown above its paragraph and in the menu. It is not a part of `content`: it cannot be clicked and has no
  translation. So keep the title of the chapter as a usual paragraph too, and point the header to it, as in the example.

### `markedItems`

Paragraph ids as numbers (a file with other values is refused), sorted, without repetitions: the app corrects this itself when it opens a book. These are bookmarks that the user makes while
reading. Write `[]` in a new book and keep them when you edit an existing one.

### `images`

Array of `{ "id": number, "images": [...] }`. The images stand **before** the paragraph `id`. To put images after the last paragraph, use
`content.length` as the `id`.

| Field of an image | Required | Description |
| --- | --- | --- |
| `content` | Yes, or `contentId` | Data URL: `data:image/png;base64,…`. Any image format that browsers show |
| `contentId` | No | Key of the content in `imageContents`, instead of `content` |
| `name` | Yes | Description for screen readers and the tooltip, `""` if there is none |
| `width`, `height` | No | Own size in pixels. The app measures the image if they are missing, so leave them out if you do not know them |

- Links like `https://…` are refused: a book must work offline.
- A wrong image is skipped without a message, the rest of the book is imported.
- An image is not a paragraph and takes no number in `content`.

#### Repeated images

An image that the book has several times, for example an ornament in every chapter, can be written once, in the object `imageContents` of `book`:

```json
{
  "imageContents": { "1": "data:image/png;base64,…" },
  "images": [
    { "id": 12, "images": [{ "contentId": "1", "name": "" }] },
    { "id": 57, "images": [{ "contentId": "1", "name": "" }] }
  ]
}
```

- The keys are any strings, and `contentId` is a string too. An image with a `contentId` that is not in `imageContents` is skipped.
- Keep `content` in the images that the book has once: the app before version 7.29.0 does not know `imageContents` and skips the images with
  `contentId`.
- The app writes repeated images this way at the export, also when the imported file has them in full. The keys can change.
- It is not required: a book with a full `content` in every image is correct.

### `position`

The reading position: the `id` of the paragraph where the user stopped, for example `"position": 120`. The app writes it at the export and opens the book there after
the import.

- Leave it out in a new book: then the book opens at the beginning. The app does the same when it exports a book that is not started.
- Keep it when you edit an existing book.
- It must be an integer from 0 to `content.length - 1`. With a wrong value the book is imported without a message and opens at the beginning.

## Book id

- Any not empty string, unique for each book. The app itself uses the current time in milliseconds: `"1731143343145"`. Letters, digits and hyphens are
  safe too. Do not use `/`, `?`, `#` or `%`: the id is a part of the page address.
- **An import of a book with an id that is already in the library replaces that book**, its reading position too: the new one is
  [`position`](#position) from the file, or the beginning if the file does not have it.
- When you edit a book, keep its id. When you make a separate copy, for example with another language of translation, give it a new one.
- Without an `id` the app creates a new one at each import, so a repeated import adds a second copy.

## How to split a text

- One paragraph of the source is one item of `content`. Skip empty lines.
- Split a paragraph into sentences at `.`, `!`, `?` and `…`. A long sentence can also be split at `;` or `:`.
- Do not split after abbreviations and initials: `Mr. Smith`, `e.g. this`, `J. R. R. Tolkien`.
- Keep the closing quotation mark or bracket with its sentence.
- Do not split after a quotation mark or an apostrophe inside a sentence: `He said “yes” and left.`, `My parents’ house is big.`
- Keep the original text as it is: do not correct, shorten or leave out anything unless the user asks for it.

## How to create a book

1. Split the text into paragraphs and sentences, and number the paragraphs from zero.
2. Make `headers` from the titles of chapters.
3. Translate sentence by sentence, with the context of the whole paragraph in mind. Take the keys from the final `content`: a later change of
   the split breaks them.
4. Write the file with a JSON library, not by joining strings: quotation marks and line breaks must be escaped.
5. Check it with [the script below](#check-a-book).

Do not write a long book in one answer. Translate it in parts, save each part as an object with the same keys and join the parts with a script.

## How to edit a book

Ask the user for a fresh file: "Export" in the menu of the book on the home page. It has the current bookmarks, translation and reading position. A book can be tens of
megabytes, so read and change it with a script, not as a whole.

| Change | What else must be changed |
| --- | --- |
| Correct a sentence or its translation | Nothing |
| Add or change translations | Nothing |
| Split, join, add or delete a **sentence** | The keys of all the following sentences of the same paragraph |
| Add, delete, split, join or move a **paragraph** | The `id` of all the following paragraphs, all their keys in `translation`, the ids in `headers`, `markedItems` and `images`, and `position` |

For the last row it is safer to do all in one script: first attach the translation, header, bookmark, images and the mark of the position to each paragraph, then
change the list, and then number everything again. If the paragraph of the position is deleted, use the next one that is left, or the last one.

An import sets the reading position from the file, also when the user has read further since the export. So ask the user not to read the book until the new
file is imported.

If only a translation is needed, the user can do it without JSON: "Edit" in the menu of the book, then "Export for translation" and "Import translation".
"Import book" on the home page takes the translated document too, if the book has no translation yet. This way keeps the position.

## Check a book

Save as `check-book.mjs` and run `node check-book.mjs my.book.json`:

```js
import { readFileSync } from 'node:fs';

const { jsonContentDescription, book } = JSON.parse(readFileSync(process.argv[2], 'utf8'));
const problems = [];
const check = (isCorrect, message) => isCorrect || problems.push(message);

check(jsonContentDescription === 'ForeignReaderBook', 'jsonContentDescription is not "ForeignReaderBook"');
check(typeof book.id === 'string' && book.id.trim(), 'id must be a not empty string');
check(typeof book.title === 'string' && book.title.trim(), 'title must be a not empty string');
for (const name of ['language', 'translationLanguage']) {
  const isCode = /^[a-z]{2,3}(-[a-z\d]{2,8})*$/i.test(book[name] ?? 'en');

  check(isCode, `${name} must be a code like "en" or "pt-BR"`);
}

check(book.content.length > 0, 'content is empty');

const sentenceKeys = new Set();

book.content.forEach(({ id, text }, index) => {
  check(id === index, `content[${index}]: id is ${id}`);
  check(Array.isArray(text), `content[${index}]: text is not an array`);

  for (const [sentenceIndex, sentence] of (Array.isArray(text) ? text : []).entries()) {
    check(typeof sentence === 'string' && sentence.trim(), `content[${index}].text[${sentenceIndex}] is empty`);
    sentenceKeys.add(`${index}-${sentenceIndex}`);
  }
});

const translation = book.translation ?? {};
const isParagraph = (id) => Number.isInteger(id) && id >= 0 && id < book.content.length;
const isSorted = (ids) => ids.every((id, index) => index === 0 || ids[index - 1] < id);
const getArray = (name) => {
  check(Array.isArray(book[name] ?? []), `${name} is not an array`);

  return Array.isArray(book[name]) ? book[name] : [];
};
const headers = getArray('headers');
const headerIds = headers.map((header) => header?.id);
const markedItems = getArray('markedItems');

check(typeof translation === 'object' && !Array.isArray(translation), 'translation is not an object');
check(
  headers.every((header) => typeof header?.text === 'string'),
  'headers: text is not a string',
);

for (const [key, text] of Object.entries(translation)) {
  check(sentenceKeys.has(key), `translation["${key}"]: there is no such sentence`);
  check(typeof text === 'string', `translation["${key}"] is not a string`);
}

check(headerIds.every(isParagraph), 'headers: there is no paragraph with such an id');
check(isSorted(headerIds), 'headers are not sorted or have the same id twice');
check(markedItems.every(isParagraph), 'markedItems: there is no paragraph with such an id');
check(isSorted(markedItems), 'markedItems are not sorted or have the same id twice');
check(book.position === undefined || isParagraph(book.position), 'position: there is no paragraph with such an id');

for (const { id, images } of book.images ?? []) {
  check(isParagraph(id) || id === book.content.length, `images: wrong place ${id}`);
  check(
    images.every(({ content, contentId }) => /^data:image\//i.test(content ?? book.imageContents?.[contentId])),
    `images before ${id}: content or the one from imageContents is not a data URL of an image`,
  );
}

const translatedCount = [...sentenceKeys].filter((key) => String(translation[key] ?? '').trim()).length;

console.log(`Paragraphs: ${book.content.length}, sentences: ${sentenceKeys.size}, translated: ${translatedCount}`);
console.log(problems.length ? problems.slice(0, 50).join('\n') : 'No problems');
process.exitCode = problems.length ? 1 : 0;
```
