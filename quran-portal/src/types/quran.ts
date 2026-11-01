// Types mirror docs/QuranApiDoc.yaml
export interface Chapter {
  id: number
  book_name: string
  chapter_name: string
  chapter_number: number
  number_of_quote: number
  publication: string
}

export interface QuoteSimple {
  id: number
  content: string
}

export interface Translation {
  content: string
  language_code: string
}

export interface QuoteWithTranslation {
  quote_order: number
  content: string
  translation: string
}

export interface ApiResponse<T> {
  data: T
}

export interface TranslatedQuote {
  quote: QuoteSimple
  translation: Translation
}

export interface ChapterWithQuotes {
  chapter: Chapter
  quotes: QuoteWithTranslation[]
}

export interface ChaptersQuery {
  book_name?: string
  chapter_name?: string
  language_code?: string
  quote_from?: number
  quote_to?: number
}

export interface AyahSurah {
  id: number
  chapter_number: number
  name_ar: string
  name_en: string
  name_bs: string
  revelation_type: string
}

export interface AyahTranslation {
  language_code: string
  translator: string
  text: string
}

export interface Ayah {
  id: number
  ayah_number: number
  global_number: number
  arabic_text: string
  surah?: AyahSurah
  translations?: AyahTranslation[]
}
