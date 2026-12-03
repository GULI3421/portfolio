import { useState, useEffect } from 'react'
import { type Lang, translations, type Translations } from './i18n'

/* ─── Theme ──────────────────────────────────────────────────────── */
export type Theme = 'light' | 'dark'

export function useTheme(): [Theme, () => void] {
  const [theme, setTheme] = useState<Theme>(() => {
    const saved = localStorage.getItem('theme') as Theme | null
    return saved ?? 'light'
  })

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('theme', theme)
  }, [theme])

  const toggle = () => setTheme(t => (t === 'light' ? 'dark' : 'light'))
  return [theme, toggle]
}

/* ─── Language ───────────────────────────────────────────────────── */
export function useLang(): [Lang, (l: Lang) => void, Translations] {
  const [lang, setLangState] = useState<Lang>(() => {
    const saved = localStorage.getItem('lang') as Lang | null
    return saved ?? 'ru'
  })

  const setLang = (l: Lang) => {
    setLangState(l)
    localStorage.setItem('lang', l)
    document.documentElement.lang = l
  }

  // Sync html lang on mount
  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  return [lang, setLang, translations[lang]]
}
