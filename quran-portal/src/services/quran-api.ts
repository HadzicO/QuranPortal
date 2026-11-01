import type {
  ApiResponse,
  Ayah,
  ChapterWithQuotes,
  ChaptersQuery,
  QuoteSimple,
  TranslatedQuote,
} from '@/types/quran'
import { http } from './http'

export const quranApi = {
  getRandomAyah: (language?: string) =>
    http<ApiResponse<Ayah>>(
      `/random${language ? `?${new URLSearchParams({ language })}` : ''}`,
    ),

  getRandomQuote: () => http<ApiResponse<QuoteSimple>>('/quotes'),

  getQuote: (id: number, languageCode: string) =>
    http<ApiResponse<TranslatedQuote>>(
      `/quotes/${id}?${new URLSearchParams({ languageCode })}`,
    ),

  getChapter: ({ quote_from, quote_to, ...body }: ChaptersQuery) => {
    const params = new URLSearchParams()
    if (quote_from !== undefined) params.set('quote_from', String(quote_from))
    if (quote_to !== undefined) params.set('quote_to', String(quote_to))
    const query = params.size ? `?${params}` : ''

    return http<ApiResponse<ChapterWithQuotes>>(`/chapters${query}`, {
      method: 'POST',
      body: JSON.stringify(body),
    })
  },
}
