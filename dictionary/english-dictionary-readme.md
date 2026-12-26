# English dictionary

`english-dictionary.zip` is an explanatory English dictionary for [Foreign Reader](https://andrew2020wit.github.io/foreign-reader/),
made only from free and open sources.

It has about 57,000 words and phrases with definitions, transcriptions, synonyms, antonyms and examples.

## How to use

Foreign Reader offers to install this dictionary itself: open its home page while there is no dictionary.

To install it by hand, for example in place of another dictionary, download `english-dictionary.zip` and import it in Settings, Dictionary.

The file `english-dictionary.json` in the archive has the format `JSONDictionary`, see [dictionary.interface.ts](dictionary.interface.ts).

## Sources

| Source | What is taken from it | Licence |
| --- | --- | --- |
| [Open English WordNet 2026](https://en-word.net/) ([GitHub](https://github.com/globalwordnet/english-wordnet)), derived from [Princeton WordNet](https://wordnet.princeton.edu/) | Most definitions, synonyms, antonyms and examples. Some transcriptions | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) and the WordNet licence, see below |
| [English Wiktionary](https://en.wiktionary.org/), dump of 2026-10-01, extracted by [Wiktextract](https://github.com/tatuylonen/wiktextract) and published on [kaikki.org](https://kaikki.org/dictionary/English/) | Most transcriptions. Definitions of the words that WordNet does not have: `the`, `with`, `because`, `myself`, `should`, `whilst`, `hath` and others | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) and [GFDL](https://www.gnu.org/licenses/fdl-1.3.html) |

The authors of a Wiktionary article are in the history of its page: `https://en.wiktionary.org/wiki/<word>`.

Quotations from books and newspapers, which Wiktionary has in its articles, are not included: they may be not free.
Only short usage examples are taken from it.

## What was changed

- Words were selected by how common they are. The number of Wiktionary articles that use a word in their examples and
  quotations shows it. Very rare words, most scientific names, trademarks and obsolete senses are left out.
  Old words that are common in books, like `thou` or `ere`, are kept and marked as archaic.
- The number of definitions, synonyms and examples of a word is limited.
- Marks like `(informal)` or `(archaic)` were made from the labels of the sources.
- One notation is used for transcriptions. The British one is preferred, the American one is used if there is no British one.
- Transcriptions of some derived words are made from their base words: `sadness` from `sad`.
- A few entries were written for this dictionary: abbreviations (`Mr`, `etc`) and parts of contractions (`didn`, `ll`), because
  a click on `didn't` in the reader looks up `didn`.

## Licence

The dictionary is distributed under
[Creative Commons Attribution-ShareAlike 4.0 International](https://creativecommons.org/licenses/by-sa/4.0/).
You may use, change and share it, also commercially, if you name the sources above, say what was changed and
keep the same licence for the changed dictionary.

The dictionary is provided as is, without warranties. The authors of the sources do not endorse it.

### Notice of WordNet

> Open English Wordnet 2026 Copyright 2026 by the Open English Wordnet team.
>
> Permission to use, copy, modify and distribute this software and database and its documentation for any purpose and
> without fee or royalty is hereby granted, provided that you agree to comply with the following copyright notice and
> statements, including the disclaimer, and that the same appear on ALL copies of the software, database and
> documentation, including modifications that you make for internal use or for distribution.
>
> WordNet 3.1 Copyright 2011 by Princeton University. All rights reserved.
>
> THIS SOFTWARE AND DATABASE IS PROVIDED "AS IS" AND PRINCETON UNIVERSITY MAKES NO REPRESENTATIONS OR WARRANTIES, EXPRESS
> OR IMPLIED. BY WAY OF EXAMPLE, BUT NOT LIMITATION, PRINCETON UNIVERSITY MAKES NO REPRESENTATIONS OR WARRANTIES OF
> MERCHANT-ABILITY OR FITNESS FOR ANY PARTICULAR PURPOSE OR THAT THE USE OF THE LICENSED SOFTWARE, DATABASE OR
> DOCUMENTATION WILL NOT INFRINGE ANY THIRD PARTY PATENTS, COPYRIGHTS, TRADEMARKS OR OTHER RIGHTS.
>
> The name of Princeton University or Princeton may not be used in advertising or publicity pertaining to distribution of
> the software and/or database. Title to copyright in this software, database and any associated documentation shall at
> all times remain with Princeton University and LICENSEE agrees to preserve same.

### Citation of Open English WordNet

John P. McCrae, Alexandre Rademaker, Francis Bond, Ewa Rudnicka and Christiane Fellbaum (2019).
[English WordNet 2019 – An Open-Source WordNet for English](https://aclanthology.org/2019.gwc-1.31/). Proceedings of the
10th Global WordNet Conference, Wrocław.
