import { useCallback, useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { quranApi } from '@/services/quran-api'
import type { Ayah } from '@/types/quran'

export function RandomAyah() {
  const [ayah, setAyah] = useState<Ayah | null>(null)
  const [error, setError] = useState(false)
  const [reloadKey, setReloadKey] = useState(0)

  useEffect(() => {
    let cancelled = false
    quranApi
      .getRandomAyah('bs')
      .then((res) => {
        if (!cancelled) {
          setAyah(res.data)
          setError(false)
        }
      })
      .catch(() => {
        if (!cancelled) setError(true)
      })
    return () => {
      cancelled = true
    }
  }, [reloadKey])

  const reload = useCallback(() => {
    setAyah(null)
    setReloadKey((key) => key + 1)
  }, [])

  const translation = ayah?.translations?.[0]

  return (
    <div className="flex max-w-2xl flex-col gap-4 rounded-xl border bg-card p-6 text-card-foreground">
      {error ? (
        <p className="text-sm text-destructive">Could not load an ayah.</p>
      ) : ayah ? (
        <>
          <p dir="rtl" lang="ar" className="text-3xl leading-loose">
            {ayah.arabic_text}
          </p>
          {translation && <p>{translation.text}</p>}
          {ayah.surah && (
            <p className="text-sm text-muted-foreground">
              {ayah.surah.name_en} ({ayah.surah.chapter_number}:{ayah.ayah_number})
            </p>
          )}
        </>
      ) : (
        <p className="text-sm text-muted-foreground">Loading…</p>
      )}
      <div>
        <Button variant="outline" onClick={reload}>
          Another ayah
        </Button>
      </div>
    </div>
  )
}
