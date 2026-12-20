import { useEffect, useState } from 'react'
import type { Theme } from '../types'

const THEME_KEY = 'ferro-theme'
const DEFAULT_THEME: Theme = 'gold' // тема по умолчанию для новых посетителей

export function useTheme(): [Theme, () => void] {
  const [theme, setTheme] = useState<Theme>(() => {
    try {
      const t = localStorage.getItem(THEME_KEY)
      return t === 'gold' || t === 'mono' ? t : DEFAULT_THEME
    } catch { return DEFAULT_THEME }
  })
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try { localStorage.setItem(THEME_KEY, theme) } catch { /* Speicher gesperrt */ }
  }, [theme])
  return [theme, () => setTheme((t) => (t === 'mono' ? 'gold' : 'mono'))]
}
