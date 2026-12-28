# Foreign Reader

[English](../README.md) | [Русский](README.ru.md) | [Українська](README.uk.md) | [Deutsch](README.de.md) | [Français](README.fr.md) | **Español**

> Este documento es una traducción. El documento principal es la [versión en inglés](../README.md); si hay diferencias, prevalece esta última.

La mejor aplicación web para leer libros en un idioma extranjero. Con traducción opcional de cada frase y un diccionario integrado.
Es gratuita para uso personal.

**[Abrir Foreign Reader](https://andrew2020wit.github.io/foreign-reader/)** | [Videoguía](https://andrew2020wit.github.io/foreign-reader/assets/guide/foreign-reader-guide.mp4) ([YouTube](https://www.youtube.com/watch?v=ZqPU60VUkP4)) | [Historial de cambios](../changelog.md)

![Un libro con la traducción de una frase y el diccionario](../imgs/book.jpg)

- Haga clic en una frase para ver su traducción, y en una palabra para verla en el diccionario.
- No hace falta registrarse: sus libros, marcadores y ajustes se guardan solo en su navegador.
- Después de la primera visita funciona sin Internet.
- Funciona en ordenadores, tabletas y teléfonos, y sigue siendo rápida con libros muy grandes.

## Inicio rápido

1. Abra [Foreign Reader](https://andrew2020wit.github.io/foreign-reader/).
2. En el primer inicio, la aplicación descarga un diccionario de inglés (unos 4 MB) y ofrece varios libros en inglés con traducción al ruso.
   Puede cancelar ambas cosas; en ese caso, la aplicación volverá a ofrecerlas en el próximo inicio.
3. Abra un libro y haga clic en cualquier frase.

La videoguía (3 minutos, sin sonido, subtítulos en inglés) muestra todo esto y más:

<a href="https://andrew2020wit.github.io/foreign-reader/assets/guide/foreign-reader-guide.mp4"><img src="../imgs/video-guide.jpg" width="480" alt="Videoguía"></a>

Para tenerla como una aplicación independiente, use «Instalar» o «Añadir a pantalla de inicio» en el menú de su navegador.

## Libros

«Importar libro», en la página de inicio, abre uno o varios archivos a la vez:

| Formato | Qué obtiene |
| --- | --- |
| `.txt` | El texto. La codificación se detecta automáticamente |
| `.epub` | El texto con las imágenes y el índice |
| `.fb2` | El texto con las notas y las imágenes, y los títulos de los capítulos |
| `.book.json` | Un libro de Foreign Reader: el texto, las imágenes, los encabezados, los marcadores, la traducción y la posición de lectura |
| `.docx` | Una traducción para un libro que ya tiene, véase «Cómo añadir una traducción» |
| `.zip`, `.gz`, `.tar` | Todos los libros del archivo comprimido |

Los libros que ofrece la aplicación también están en la carpeta [books](../books). Algunos tienen texto ilegible al principio:
procede de los archivos EPUB originales.

El menú de un libro en la página de inicio contiene:

- **Editar**: el título, los idiomas del libro y de la traducción, los encabezados, los marcadores y la traducción.
- **Exportar**: guarda el libro en un archivo `.book.json`, con sus marcadores, su traducción y la posición de lectura.
- **Eliminar**: antes se exporta una copia del libro a un archivo.

> **Guarde copias de sus libros.** Solo existen en su navegador y desaparecen si borra los datos del sitio. Exporte los libros
> que sean importantes para usted y use esos mismos archivos para pasarlos a otro dispositivo.

### Cómo añadir una traducción

Un libro de un archivo `.txt`, `.epub` o `.fb2` no tiene traducción al principio. Para añadirla:

1. En el menú del libro elija «Editar» y luego «Exportar para traducir». Obtendrá un documento de Word.
2. Traduzca el documento en cualquier servicio que conserve el formato, por ejemplo en el Traductor de Google, «Documentos». Lo abre el icono
   de la cabecera del editor. Puede cambiar este enlace en «Ajustes», «Otros».
3. Elija «Importar traducción», seleccione el documento traducido y guarde el libro.

También puede abrir el documento traducido con «Importar libro» en la página de inicio: la aplicación encuentra el libro y añade la
traducción, si todavía no tiene ninguna. «Eliminar traducción» en el editor quita la traducción del libro.

## Lectura

- **Traducción**: haga clic en una frase. El botón de traducción de la cabecera muestra u oculta la traducción de todo el texto.
  Una frase sin traducción recibe un icono que abre su traducción en línea en una pestaña nueva. Puede cambiar el servicio y los idiomas,
  o desactivar el icono, en «Ajustes», «Otros».
- **Diccionario**: haga clic en una palabra. En una pantalla estrecha, haga doble clic.
- **Marcadores**: la estrella añade o quita un marcador en el párrafo actual, el que está dentro del recuadro.
- **Menú**: marcadores, encabezados, tema claro u oscuro, y un campo para ir a un párrafo por su número o para buscar un texto.
- La aplicación recuerda dónde se detuvo en cada libro.
- Los números de la cabecera son el párrafo actual, el siguiente encabezado y el último párrafo.

| Tecla | Acción |
| --- | --- |
| `n` | Párrafo siguiente |
| `1` | Añadir o quitar un marcador |
| `0` o `Esc` | Menú |
| `Home` (`Inicio`) | Página de inicio |
| `5` | Sincronizar la posición, si la sincronización está activada |

## Diccionario

El diccionario de inglés tiene unas 57 000 palabras y expresiones con definiciones, transcripciones, sinónimos y ejemplos. Está hecho a partir de
Open English WordNet y Wiktionary: consulte [sus fuentes y su licencia](../dictionary/english-dictionary-readme.md).

La aplicación encuentra por sí misma la forma de diccionario de una palabra inglesa: *went* → *go*, *wolves* → *wolf*.

Encima del artículo hay enlaces a la misma palabra en diccionarios en línea. Puede cambiarlos en «Ajustes», «Diccionario».

El diccionario también tiene su propia página: el icono del libro en la página de inicio. Allí puede buscar con `*` en lugar de cualquier grupo
de letras.

### Otro diccionario

Puede importar su propio diccionario, también para otro idioma, en «Ajustes», «Diccionario». Es un archivo JSON en
[este formato](../dictionary/dictionary.interface.ts), o un archivo comprimido con archivos de ese tipo. Sustituye al diccionario actual.

Para un idioma distinto del inglés, desactive allí «Usar la morfología integrada» e importe sus propios archivos con
formas de palabras y reglas. Hay ejemplos en [dictionary/morphology](../dictionary/morphology).

### El diccionario en otros programas

Puede abrir una palabra mediante un enlace, por ejemplo desde una extensión del navegador:

- `https://andrew2020wit.github.io/foreign-reader/dictionary-viewer?term=framework`
- `https://andrew2020wit.github.io/foreign-reader/dictionary-viewer?hideInput=true&hideMenu=true&term=framework`, solo el artículo

Extensiones para Chrome que pueden usarlo:

- [One click side panel dictionary](https://chromewebstore.google.com/detail/one-click-side-panel-dict/bihbnoacpbepagocdgpghehbdeacdfjh)
  ([código fuente](https://github.com/andrew2020wit/dictionary-sidebar-chrome-extension)): muestra la palabra en la que hace clic en cualquier página.
- [Selection Search](https://chromewebstore.google.com/detail/selection-search/gipnlpdeieaidmmeaichnddnmjmcakoe), de otro autor: escriba
  `%s` en lugar de la palabra en sus ajustes.

## Ajustes

- **Apariencia**: el idioma de la interfaz, el modo claro, oscuro o del sistema, y un tema para cada uno de ellos. Hay temas suaves para lecturas largas.
- **Estilos del libro**: tamaños del texto, ancho de la página, fuente, colores y una imagen de fondo de su archivo, con vista previa.
  Se aplican solo a la página de un libro.
- **Diccionario**: importación de un diccionario, formas de palabras, enlaces a diccionarios en línea.
- **Sincronización**: mantiene la misma posición de lectura en varios dispositivos. Necesita
  [su propio servidor](../sync-service/sp-readme.md) y está desactivada de forma predeterminada.
- **Otros**: la traducción en línea de frases, enlaces a un traductor y a un almacenamiento en la nube en el editor de libros.

## Su propio agente de IA

Un agente o un chat de IA puede crear libros, diccionarios y otros archivos para la aplicación. Dele como contexto la guía para su tarea:
adjunte el archivo o envíe un enlace a él. Las guías están en inglés.

| Guía | Qué puede hacer el agente |
| --- | --- |
| [Libro en JSON](../public-ai-docs/json-book-format.md) | Crear un libro, editarlo o añadir una traducción |
| [Diccionario y morfología](../public-ai-docs/dictionary-and-morphology-format.md) | Crear un diccionario, y también archivos con formas de palabras para un idioma distinto del inglés |
| [Sincronización de la posición](../public-ai-docs/position-sync-api.md) | Crear su propio servidor de sincronización |

## Proyectos relacionados

Libros:

- [AF JSON Book Creator](https://andrew2020wit.github.io/af-json-book-creator/)
  ([código fuente](https://github.com/andrew2020wit/af-json-book-creator)): crea libros a partir de archivos de texto, EPUB y subtítulos en el navegador.
- [epub-to-json-for-fr](https://github.com/andrew2020wit/epub-to-json-for-fr): convierte archivos EPUB y puede traducirlos automáticamente.
- [srt-to-json-book](https://github.com/andrew2020wit/srt-to-json-book): convierte subtítulos `.srt`.
- [Un prompt](../ai-promts/gemini-ai-promt-convert-mp3-to-json-book.txt) para un chat de IA que crea un libro a partir de un archivo de audio.

El formato de un libro se describe en [book-interface](../book-interface).

Diccionarios:

- [dsl-dictionary-parser](https://github.com/andrew2020wit/dsl-dictionary-parser): convierte el diccionario inglés-ruso de Lingvo (DSL).
- [cald-mdx-to-json](https://github.com/andrew2020wit/cald-mdx-to-json): convierte el Cambridge Advanced Learner's Dictionary, 4.ª edición (MDX).
- [json-dictionary-utils](https://github.com/andrew2020wit/json-dictionary-utils): une varios diccionarios y los exporta a Anki.

Los conversores están hechos para estos diccionarios y es posible que no funcionen con otros.

## Licencia

- El autor de esta aplicación es Andrii Faurash.
- Puede usarla solo con fines personales y no comerciales.
- No la incluya (ni entera ni en parte) en ninguna otra aplicación, biblioteca, producto o servicio.
- No comparta copias modificadas.
- Puede usarla sin pagar, de acuerdo con esta licencia.
- Esta aplicación se ofrece «TAL CUAL».
- El autor de esta aplicación no ofrece ninguna garantía.

Copyright (c) 2023-2026 Andrii Faurash
