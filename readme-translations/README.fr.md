# Foreign Reader

[English](../README.md) | [Русский](README.ru.md) | [Українська](README.uk.md) | [Deutsch](README.de.md) | **Français** | [Español](README.es.md)

> Ce document est une traduction. Le document de référence est la [version anglaise](../README.md) ; en cas de différence, c'est elle qui fait foi.

La meilleure application web pour lire des livres en langue étrangère. Avec une traduction facultative de chaque phrase et un dictionnaire
intégré. Elle est gratuite pour un usage personnel.

**[Ouvrir Foreign Reader](https://andrew2020wit.github.io/foreign-reader/)** | [Guide vidéo](https://andrew2020wit.github.io/foreign-reader/assets/guide/foreign-reader-guide.mp4) ([YouTube](https://www.youtube.com/watch?v=ZqPU60VUkP4)) | [Historique des versions](../changelog.md)

![Un livre avec la traduction d'une phrase et le dictionnaire](../imgs/book.jpg)

- Cliquez sur une phrase pour voir sa traduction, et sur un mot pour le voir dans le dictionnaire.
- Aucune inscription : vos livres, vos signets et vos réglages sont conservés uniquement dans votre navigateur.
- Après la première visite, l'application fonctionne sans Internet.
- Elle fonctionne sur ordinateur, tablette et téléphone, et reste rapide même avec de très gros livres.

## Démarrage rapide

1. Ouvrez [Foreign Reader](https://andrew2020wit.github.io/foreign-reader/).
2. Au premier démarrage, l'application télécharge un dictionnaire anglais (environ 4 Mo) et propose plusieurs livres anglais avec une traduction
   russe. Vous pouvez annuler les deux ; l'application les proposera alors de nouveau au prochain démarrage.
3. Ouvrez un livre et cliquez sur n'importe quelle phrase.

Le guide vidéo (3 minutes, sans son, légendes en anglais) montre tout cela et plus encore :

<a href="https://andrew2020wit.github.io/foreign-reader/assets/guide/foreign-reader-guide.mp4"><img src="../imgs/video-guide.jpg" width="480" alt="Guide vidéo"></a>

Pour l'utiliser comme une application à part, choisissez « Installer » ou « Ajouter à l'écran d'accueil » dans le menu de votre navigateur.

## Livres

« Importer un livre », sur la page d'accueil, ouvre un ou plusieurs fichiers à la fois :

| Format | Ce que vous obtenez |
| --- | --- |
| `.txt` | Le texte. L'encodage est détecté automatiquement |
| `.epub` | Le texte avec les images et la table des matières |
| `.fb2` | Le texte avec les notes et les images, et les titres des chapitres |
| `.book.json` | Un livre de Foreign Reader : le texte, les images, les titres, les signets, la traduction et la position de lecture |
| `.docx` | Une traduction pour un livre que vous avez déjà, voir « Comment ajouter une traduction » |
| `.zip`, `.gz`, `.tar` | Tous les livres de l'archive |

Les livres proposés par l'application se trouvent aussi dans le dossier [books](../books). Certains contiennent au début du texte illisible :
il provient des fichiers EPUB d'origine.

Le menu d'un livre sur la page d'accueil contient :

- **Modifier** : le titre du livre, les langues du livre et de la traduction, les titres des chapitres, les signets et la traduction.
- **Exporter** : enregistre le livre dans un fichier `.book.json`, avec ses signets, sa traduction et la position de lecture.
- **Supprimer** : une copie du livre est d'abord exportée dans un fichier.

> **Gardez des copies de vos livres.** Ils n'existent que dans votre navigateur et disparaissent si vous effacez les données du site. Exportez
> les livres qui comptent pour vous ; les mêmes fichiers permettent de les transférer sur un autre appareil.

### Comment ajouter une traduction

Un livre issu d'un fichier `.txt`, `.epub` ou `.fb2` n'a pas de traduction au départ. Pour l'ajouter :

1. Dans le menu du livre, choisissez « Modifier », puis « Exporter pour la traduction ». Vous obtenez un document Word.
2. Traduisez le document avec n'importe quel service qui conserve la mise en forme, par exemple Google Traduction, « Documents ». L'icône dans
   l'en-tête de l'éditeur l'ouvre. Vous pouvez changer ce lien dans « Réglages », « Autres ».
3. Choisissez « Importer la traduction », sélectionnez le document traduit et enregistrez le livre.

Vous pouvez aussi ouvrir le document traduit avec « Importer un livre » sur la page d'accueil : l'application trouve elle-même le livre et
ajoute la traduction, s'il n'en a pas encore. « Supprimer la traduction » dans l'éditeur retire la traduction du livre.

## Lecture

- **Traduction** : cliquez sur une phrase. Le bouton de traduction dans l'en-tête affiche ou masque la traduction de tout le texte.
  Une phrase sans traduction reçoit une icône qui ouvre sa traduction en ligne dans un nouvel onglet. Vous pouvez changer le service et les
  langues, ou désactiver l'icône, dans « Réglages », « Autres ».
- **Dictionnaire** : cliquez sur un mot. Sur un écran étroit, double-cliquez dessus.
- **Signets** : l'étoile ajoute ou retire un signet sur le paragraphe actuel, celui qui est encadré.
- **Menu** : les signets, les titres, le thème clair ou sombre, et un champ pour aller à un paragraphe par son numéro ou pour chercher un texte.
- L'application retient où vous vous êtes arrêté dans chaque livre.
- Les nombres dans l'en-tête sont le paragraphe actuel, le prochain titre et le dernier paragraphe.

| Touche | Action |
| --- | --- |
| `n` | Paragraphe suivant |
| `1` | Ajouter ou retirer un signet |
| `0` ou `Esc` (`Échap`) | Menu |
| `Home` (`Début`) | Page d'accueil |
| `5` | Synchroniser la position, si la synchronisation est activée |

## Dictionnaire

Le dictionnaire anglais compte environ 57 000 mots et expressions, avec définitions, transcriptions, synonymes et exemples. Il est constitué à
partir d'Open English WordNet et de Wiktionary : voir [ses sources et sa licence](../dictionary/english-dictionary-readme.md).

L'application trouve elle-même la forme de base d'un mot anglais : *went* → *go*, *wolves* → *wolf*.

Au-dessus de l'article se trouvent des liens vers le même mot dans des dictionnaires en ligne. Vous pouvez les changer dans « Réglages », « Dictionnaire ».

Le dictionnaire a aussi sa propre page : l'icône de livre sur la page d'accueil. Vous pouvez y chercher avec `*` à la place de n'importe quelles
lettres.

### Un autre dictionnaire

Vous pouvez importer votre propre dictionnaire, y compris pour une autre langue, dans « Réglages », « Dictionnaire ». C'est un fichier JSON dans
[ce format](../dictionary/dictionary.interface.ts), ou une archive contenant de tels fichiers. Il remplace le dictionnaire actuel.

Pour une langue autre que l'anglais, désactivez-y « Utiliser la morphologie intégrée » et importez vos propres fichiers
de formes de mots et de règles. Des exemples se trouvent dans [dictionary/morphology](../dictionary/morphology).

### Le dictionnaire dans d'autres programmes

Vous pouvez ouvrir un mot par un lien, par exemple depuis une extension de navigateur :

- `https://andrew2020wit.github.io/foreign-reader/dictionary-viewer?term=framework`
- `https://andrew2020wit.github.io/foreign-reader/dictionary-viewer?hideInput=true&hideMenu=true&term=framework`, l'article seul

Extensions pour Chrome qui peuvent l'utiliser :

- [One click side panel dictionary](https://chromewebstore.google.com/detail/one-click-side-panel-dict/bihbnoacpbepagocdgpghehbdeacdfjh)
  ([code source](https://github.com/andrew2020wit/dictionary-sidebar-chrome-extension)) : affiche le mot sur lequel vous cliquez dans n'importe quelle page.
- [Selection Search](https://chromewebstore.google.com/detail/selection-search/gipnlpdeieaidmmeaichnddnmjmcakoe), d'un autre auteur : écrivez
  `%s` à la place du mot dans ses réglages.

## Réglages

- **Apparence** : la langue de l'interface, le mode clair, sombre ou système, et un thème pour chacun d'eux. Il existe des thèmes reposants pour les longues lectures.
- **Styles du livre** : tailles du texte, largeur de la page, police, couleurs et une image de fond tirée de votre fichier, avec un
  aperçu. Ils s'appliquent uniquement à la page d'un livre.
- **Dictionnaire** : importation d'un dictionnaire, formes de mots, liens vers des dictionnaires en ligne.
- **Synchronisation** : garde la même position de lecture sur plusieurs appareils. Elle nécessite
  [votre propre serveur](../sync-service/sp-readme.md) et elle est désactivée par défaut.
- **Autres** : la traduction en ligne des phrases, les liens vers un traducteur et un espace de stockage en ligne dans l'éditeur de livres.

## Votre propre agent IA

Un agent ou un chat d'IA peut créer des livres, des dictionnaires et d'autres fichiers pour l'application. Donnez-lui comme contexte le guide
qui correspond à votre tâche : joignez le fichier ou envoyez un lien vers celui-ci. Les guides sont en anglais.

| Guide | Ce que l'agent peut faire |
| --- | --- |
| [Livre JSON](../public-ai-docs/json-book-format.md) | Créer un livre, le modifier ou y ajouter une traduction |
| [Dictionnaire et morphologie](../public-ai-docs/dictionary-and-morphology-format.md) | Créer un dictionnaire, ainsi que des fichiers de formes de mots pour une autre langue que l'anglais |
| [Synchronisation de la position](../public-ai-docs/position-sync-api.md) | Créer votre propre serveur de synchronisation |

## Projets associés

Livres :

- [AF JSON Book Creator](https://andrew2020wit.github.io/af-json-book-creator/)
  ([code source](https://github.com/andrew2020wit/af-json-book-creator)) : crée des livres à partir de fichiers texte, d'EPUB et de sous-titres dans le navigateur.
- [epub-to-json-for-fr](https://github.com/andrew2020wit/epub-to-json-for-fr) : convertit les fichiers EPUB et peut les traduire automatiquement.
- [srt-to-json-book](https://github.com/andrew2020wit/srt-to-json-book) : convertit les sous-titres `.srt`.
- [Un prompt](../ai-promts/gemini-ai-promt-convert-mp3-to-json-book.txt) pour un chat d'IA, qui crée un livre à partir d'un fichier audio.

Le format d'un livre est décrit dans [book-interface](../book-interface).

Dictionnaires :

- [dsl-dictionary-parser](https://github.com/andrew2020wit/dsl-dictionary-parser) : convertit le dictionnaire anglais-russe Lingvo (DSL).
- [cald-mdx-to-json](https://github.com/andrew2020wit/cald-mdx-to-json) : convertit le Cambridge Advanced Learner's Dictionary, 4e édition (MDX).
- [json-dictionary-utils](https://github.com/andrew2020wit/json-dictionary-utils) : réunit plusieurs dictionnaires et les exporte vers Anki.

Les convertisseurs sont conçus pour ces dictionnaires et peuvent ne pas fonctionner avec d'autres.

## Licence

- L'auteur de cette application est Andrii Faurash.
- Vous ne pouvez l'utiliser qu'à des fins personnelles et non commerciales.
- Ne l'intégrez pas (ni en tout, ni en partie) dans une autre application, une bibliothèque, un produit ou un service.
- Ne partagez pas de copies modifiées.
- Vous pouvez l'utiliser gratuitement conformément à cette licence.
- Cette application est fournie « EN L'ÉTAT ».
- L'auteur de cette application ne donne aucune garantie.

Copyright (c) 2023-2026 Andrii Faurash
