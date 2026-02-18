
export enum Language {
  ENGLISH = 'en',
  JAPANESE = 'ja',
  CHINESE = 'zh',
  KOREAN = 'ko'
}

export interface WordEntry {
  id: string;
  original: string;
  translation: string;
  sentence: string;
  sentenceTranslation: string;
  language: Language;
  createdAt: number;
}

export interface VocabSet {
  id: string;
  title: string;
  language: Language;
  words: WordEntry[];
  createdAt: number;
}

export enum ReviewMode {
  HIDDEN_ORIGINAL = 'HIDDEN_ORIGINAL', // Show Korean, Recall Foreign
  HIDDEN_TRANSLATION = 'HIDDEN_TRANSLATION' // Show Foreign, Recall Korean
}
