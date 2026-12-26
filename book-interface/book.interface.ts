export interface IBook {
  id: string;
  title: string;
  /** BCP 47 code of the language of the text, for example `en`. */
  language?: string;
  /** BCP 47 code of the language of the translation. */
  translationLanguage?: string;
  content: IBookParagraph[];
  translation?: Record<string, string>;
  markedItems: IBookParagraph['id'][];
  headers: IBookHeader[];
  images?: IBookImages[];
  /** Contents of the images that the book has several times, by the ids from `IBookImage.contentId`. */
  imageContents?: Record<string, string>;
  /** The paragraph where the user stopped reading. The beginning of the book when it is missing or wrong. */
  position?: IBookParagraph['id'];
}

export interface IBookParagraph {
  id: number;
  text: string[];
}

export type IBookHeader = {
  id: IBookParagraph['id'];
  text: string;
};

/** Images that stand together between two paragraphs. They are not a part of the text and have no paragraph id of their own. */
export interface IBookImages {
  /** The images are before this paragraph. `content.length` is the place after the last one. */
  id: IBookParagraph['id'];
  images: IBookImage[];
}

export interface IBookImage {
  /** Data URL: `data:image/png;base64,…`. It is missing when the image has `contentId`. */
  content?: string;
  /** The key of the content in `IBook.imageContents`: a repeated image is saved once. */
  contentId?: string;
  /** For screen readers and the tooltip. It is empty when the image has no description. */
  name: string;
  /** Own size of the image in pixels. An import measures the images without it. */
  width?: number;
  height?: number;
}

export interface IDBBookContent {
  id: IBook['id'];
  content: IBook['content'];
}

export interface IDBBookTranslation {
  id: IBook['id'];
  translation: IBook['translation'];
}

export interface IDBBookTitle {
  id: IBook['id'];
  title: IBook['title'];
  language?: IBook['language'];
  translationLanguage?: IBook['translationLanguage'];
  lastOpenedTime: number;
  currentContentItemId: number;
}

export interface IDBBookMarks {
  id: IBook['id'];
  markedItems: IBook['markedItems'];
}

export interface IDBBookHeaders {
  id: IBook['id'];
  headers: IBook['headers'];
}

export interface IDBBookImages {
  id: IBook['id'];
  images: IBookImages[];
  /** Not in the books imported before 7.29.0. */
  imageContents?: IBook['imageContents'];
}

export interface IDBTermsList {
  id: 1;
  terms: string[];
}
