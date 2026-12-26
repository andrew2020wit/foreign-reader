# Dictionary and morphology formats

A guide for AI agents that make dictionaries and morphology files for
[Foreign Reader](https://andrew2020wit.github.io/foreign-reader/), a web application for reading books in a foreign language.

> **For English you do not need morphology files.** Morphology for English is already built into the app and is on by default: *went* → *go*,
> *wolves* → *wolf*, *stopped* → *stop*. Make your own morphology files only for another language, or if the user wants to replace the
> built-in one.

There are three kinds of files, all of them are JSON in UTF-8:

| File | `formatDescriptor` | Main field | Purpose |
| --- | --- | --- | --- |
| [Dictionary](#dictionary) | `JSONDictionary` | `terms` | Words and their articles |
| [Morphology](#morphology-irregular-forms) | `JSONMorphologyDictionary` | `rules` | Irregular forms: one word form → one base form |
| [Morphology rules](#morphology-rules-regular-forms) | `JSONMorphologyReplaceRulesDictionary` | `morphologyReplaceRules` | Regular forms: replacement of endings |

The app recognizes a file by its main field. The other top level fields are for people and programs, the app does not check them.

TypeScript types: [dictionary.interface.ts](../dictionary/dictionary.interface.ts) and
[morphology-replace-rule.interface.ts](../dictionary/morphology/utils/morphology-replace-rule.interface.ts).

## How the app finds a word

1. The word is trimmed and changed to lower case. Letters with accents are written as one character (Unicode NFC), so `é` from any book is the same.
   Typographic hyphens (U+2010, U+2011) become the plain `-`, and any number of spaces and line breaks becomes one space.
2. If the dictionary has exactly this term, its article is shown. The apostrophes `'`, `’` and `ʼ` are equal here, in the irregular forms and in the
   rules: *don’t* from a book finds the term *don't*. A term with the same apostrophe as in the book goes first.
3. The app also looks for base forms: first in the irregular forms, then by the rules, in their order. Only the forms that the dictionary has as terms
   count.
4. If there is no exact term, the article of the first base form is shown. All other base forms are listed under "See also".

What follows from this:

- **A base form must be a term of the dictionary**, otherwise the morphology for it does nothing.
- Only one step is made. The result of an irregular form or of a rule is not processed again.
- The dictionary is useful without morphology too, but then only exact forms are found.

A click on a word takes the characters between separators: spaces, punctuation, quotation marks, apostrophes, hyphens, dashes, brackets and
slashes. So a click on *didn't* looks up *didn* or *t*. If such parts are common in the language, add them as terms: *didn*, French *l* and *qu*.
Terms with spaces, hyphens and apostrophes are allowed: the user finds them when a text is selected, or in the search.

## Dictionary

The app can download a ready English dictionary itself, see [english-dictionary-readme.md](../dictionary/english-dictionary-readme.md).

### Example

```json
{
  "formatDescriptor": "JSONDictionary",
  "dictionaryName": "My Spanish-English Dictionary",
  "dictionaryTermLanguage": "es",
  "dictionaryLicense": "CC BY-SA 4.0",
  "updateDate": "2026-12-26",
  "terms": [
    {
      "term": "hablar",
      "articles": [
        {
          "partOfSpeech": "verb",
          "transcription": "/aˈblaɾ/",
          "etymology": "from Latin fabulari",
          "definitions": [
            {
              "definition": "to speak, to talk",
              "synonym": "conversar | charlar",
              "antonym": "callar",
              "examples": [{ "original": "Hablamos de la vida.", "translation": "We talk about life." }]
            },
            { "lexicalUnit": "hablar por los codos", "definition": "to talk too much" }
          ]
        }
      ]
    },
    { "term": "ir", "articles": [{ "partOfSpeech": "verb", "definitions": [{ "definition": "to go" }] }] },
    { "term": "lápiz", "articles": [{ "partOfSpeech": "noun", "definitions": [{ "definition": "pencil" }] }] }
  ]
}
```

### Fields

Top level: `terms` is required and must not be empty. The other fields are recommended:

| Field | Description |
| --- | --- |
| `dictionaryName` | Shown in Settings, Dictionary |
| `dictionaryLicense` | Shown there too, as plain text. Links that start with `http://` or `https://` can be clicked, so give the address of the sources here |
| `updateDate` | Shown there too. Write it as `2026-12-26` or `2026-12-26T10:00:00Z`: then it is shown in the language of the interface, any other text is shown as it is |
| `formatDescriptor`, `dictionaryTermLanguage` | The app does not use them |

When several dictionaries are imported from one archive, the settings show the fields of each of them.

Term:

| Field | Required | Description |
| --- | --- | --- |
| `term` | Yes | The word or phrase in its dictionary form, not empty |
| `articles` | Yes | Array of articles, usually one for each part of speech |

Article:

| Field | Required | Description |
| --- | --- | --- |
| `partOfSpeech` | Yes, can be `""` | `noun`, `verb` and so on. The app makes filters from it, so use one name for one part of speech |
| `definitions` | Yes | Array of definitions, the most common first |
| `transcription` | No | Shown as it is, so include the slashes or brackets: `/aˈblaɾ/` |
| `etymology` | No | |
| `audioUrls` | No | Array of links to the pronunciation. The app does not use it now |
| `dictionaryName` | No | Shown next to the article. Useful when several dictionaries are joined |

Definition:

| Field | Required | Description |
| --- | --- | --- |
| `definition` | Yes | An explanation or a translation |
| `lexicalUnit` | No | A phrase or idiom that this definition is about. Shown as a title above it |
| `synonym`, `antonym` | No | One string. Separate several words with <code>&nbsp;&#124;&nbsp;</code>, as in the example: each one that is a term of the dictionary, phrases too, is then a button that opens its article |
| `examples` | No | Array of `{ "original": string, "translation"?: string }`. They are hidden until a click on the definition. The type also has `audioUrl` and `externalId`: the app does not use them now |
| `showDetails` | No | `true` shows the examples at once |
| `level` | No | Level of the word, for example `B1`. The app does not show it now |

The import checks the types of the fields that it cannot show otherwise: `term`, `partOfSpeech`, `synonym` and `antonym` are strings,
`articles`, `definitions` and `examples` are arrays of objects. When one of them has another type, for example `"synonym": ["walk"]`, the file is
not imported, and a message names the term. A missing field or `null` does not stop the import.

### Rules

- All texts are plain: HTML and Markdown are not interpreted.
- Write each term as it is spelled: `Haus`, `Polish`. The app saves it in Unicode NFC. The search ignores the case, and the article shows the spelling from the file. The search
  suggestions and "See also" are in lower case.
- Terms that differ only in case or in spaces at the ends (`Polish` and `polish`) are joined into one with the articles
  of both, in the order of the file.
- Accents are not removed: `lápiz` and `lapiz` are different terms. Write them in the Unicode form NFC, as most books do.
- The apostrophe can be any: `'`, `’` or `ʼ`. Do not add the same term with another one. Typographic hyphens are saved as the plain `-`.
- Do not add regular forms as separate terms, that is the work of the morphology.
- Write big dictionaries with a script, not by hand. Read them with a script too: the English one takes 19 MB.
- Check the licence of the source before the dictionary is shared.

## Morphology: irregular forms

**Already built in for English.** For another language, list here the forms that cannot be described by a rule.

```json
{
  "formatDescriptor": "JSONMorphologyDictionary",
  "language": "es",
  "source": "made by hand",
  "updateDate": "2026-12-26",
  "rules": [
    { "i": "voy", "o": "ir" },
    { "i": "fuimos", "o": "ir" }
  ]
}
```

| Field | Required | Description |
| --- | --- | --- |
| `i` | Yes | Input: the form in a text |
| `o` | Yes | Output: the base form, a term of the dictionary |

- Both are not empty strings. They are saved in lower case and in Unicode NFC.
- One form has one base form. If `i` is repeated, only the last item works.
- A list of all forms of all words works too. This is the way for a language where rules are not enough, but the file is read into memory as a whole, so
  leave out the forms that the rules find.

A sample for English: [morphology.json](../dictionary/morphology/morphology.json).

## Morphology rules: regular forms

**Already built in for English.** For another language, describe here how to get the base form from a regular one.

```json
{
  "formatDescriptor": "JSONMorphologyReplaceRulesDictionary",
  "language": "es",
  "updateDate": "2026-12-26",
  "morphologyReplaceRules": [
    { "ruleId": "PluralCES", "index": -3, "pattern": "ces", "replace": "z" },
    { "ruleId": "PluralS", "index": -1, "pattern": "s", "replace": "" },
    { "ruleId": "PluralES", "index": -2, "pattern": "es", "replace": "" },
    { "ruleId": "VerbAMOS", "index": -4, "pattern": "amos", "replace": "ar" },
    { "ruleId": "VerbANDO", "index": -4, "pattern": "ando", "replace": "ar" }
  ]
}
```

| Field | Required | Description |
| --- | --- | --- |
| `ruleId` | Recommended | A name of the rule for people. The app does not use it, any string is allowed |
| `index` | Yes | Where the pattern starts. A negative number counts from the end of the word |
| `pattern` | Yes | The letters that must be there. Plain text, not a regular expression |
| `replace` | Yes | What to put in place of `pattern`, `""` to delete it |

When a rule has no whole number in `index` or no text in `pattern` or `replace`, the file is not imported.

A rule works if the word has exactly `pattern` at the place `index`. Then `pattern` is replaced and the rest of the word stays.

- For an ending, `index` is minus the length of `pattern`: `"ces"` → `-3`. *lápices* → *lápiz*.
- For a beginning, `index` is `0`: `{ "index": 0, "pattern": "un", "replace": "" }` gives *happy* from *unhappy*.
- Write `pattern` and `replace` in lower case: the word is already in lower case and in Unicode NFC, and the rules are not changed at the import.
- One rule is enough for all apostrophes: `"'s"` works for *dog’s* too.
- Nothing can be added after the last letter with an empty `pattern`. Replace the ending instead: `"o"` → `"or"`.
- A rule can be wide: a result that is not in the dictionary is dropped. But a result that is there by chance is shown.
- **The order matters**: the first result that the dictionary has is shown, the others go to "See also". Put special and long endings before the short ones.
- One rule makes one replacement. For a form with two endings write one rule with both of them.

A sample for English: [morphology-replace-rules.json](../dictionary/morphology/morphology-replace-rules.json).

## How to import

All of it is in the app in Settings, Dictionary. Each import replaces the data of the same kind that was imported before.

- **Dictionary**: "Import dictionary". It works at once.
- **Morphology**: open "Morphology", turn off "Use built-in morphology", then use "Import morphology" and "Import morphology rules". Either of the
  two files can be left out. Reload the page after the import.

While the built-in morphology is on, the imported files are not used, and while it is off, the built-in one is not used: they are never joined. So your own
files for English must have everything that is needed.

The app has one dictionary and one set of morphology files at a time. To use several languages, put them all in one file of each kind.

A file can be in an archive: `.zip`, `.gz` (one file), `.tar`, `.tar.gz` or `.tgz`. All files of the same kind from one archive are joined, sorted by path,
and files of another kind are skipped. So several dictionaries can be imported together. If one of the files is not valid JSON, nothing is saved.

## Check the files

Save as `check-dictionary.mjs` and run it with the dictionary first. The morphology files are optional, in any order:
`node check-dictionary.mjs dictionary.json morphology.json morphology-rules.json`.

```js
import { readFileSync } from 'node:fs';

const [dictionary, ...morphologyFiles] = process.argv.slice(2).map((path) => JSON.parse(readFileSync(path, 'utf8')));
const problems = [];
const check = (isCorrect, message) => isCorrect || problems.push(message);
const isText = (value) => typeof value === 'string' && value.trim() !== '';
const normalize = (text) => String(text).normalize('NFC').trim().toLowerCase();

const terms = new Set(dictionary.terms.map(({ term }) => normalize(term)));

check(terms.size > 0, 'terms is empty');

dictionary.terms.forEach(({ term, articles }, index) => {
  const name = `terms[${index}] "${term}"`;

  check(isText(term), `${name}: term must be a not empty string`);
  check(Array.isArray(articles) && articles.length > 0, `${name}: no articles`);

  for (const { partOfSpeech, definitions } of Array.isArray(articles) ? articles : []) {
    check(typeof partOfSpeech === 'string', `${name}: partOfSpeech is not a string`);
    check(Array.isArray(definitions) && definitions.length > 0, `${name}: no definitions`);

    for (const { definition, examples = [] } of Array.isArray(definitions) ? definitions : []) {
      check(isText(definition), `${name}: definition must be a not empty string`);
      check(
        examples.every(({ original }) => isText(original)),
        `${name}: an example without original`,
      );
    }
  }
});

for (const { rules, morphologyReplaceRules } of morphologyFiles) {
  check(rules || morphologyReplaceRules, 'a morphology file has neither rules nor morphologyReplaceRules');

  const forms = new Set();

  (rules ?? []).forEach(({ i, o }, index) => {
    check(isText(i) && isText(o), `rules[${index}]: i and o must be not empty strings`);
    check(terms.has(normalize(o)), `rules[${index}]: the dictionary has no term "${o}"`);
    check(!forms.has(normalize(i)), `rules[${index}]: "${i}" is repeated, only the last one works`);
    forms.add(normalize(i));
  });

  (morphologyReplaceRules ?? []).forEach(({ index, pattern, replace }, ruleIndex) => {
    const name = `morphologyReplaceRules[${ruleIndex}]`;

    check(Number.isInteger(index), `${name}: index is not an integer`);
    check(isText(pattern) && pattern === pattern.toLowerCase(), `${name}: pattern must be in lower case and not empty`);
    check(typeof replace === 'string' && replace === replace.toLowerCase(), `${name}: replace must be in lower case`);
    check(index >= 0 || -index >= pattern?.length, `${name}: pattern is longer than the end of the word from index`);
  });
}

console.log(`Terms: ${terms.size}`);
console.log(problems.length ? problems.slice(0, 50).join('\n') : 'No problems');
process.exitCode = problems.length ? 1 : 0;
```
