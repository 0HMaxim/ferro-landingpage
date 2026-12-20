import { useState } from 'react'
import type { Effects as Fx } from '../content'
import type { FxPref, FxView } from '../types'

// Выбор эффекта посетителем перекрывает настройку из админки
const FX_KEY = 'ferro-fx'

export function useFx(base: Fx): [FxView, (p: FxPref) => void] {
  const [pref, setPref] = useState<FxPref | null>(() => {
    try {
      const s = localStorage.getItem(FX_KEY)
      return s ? JSON.parse(s) : null
    } catch { return null }
  })
  const set = (p: FxPref) => {
    setPref(p)
    try { localStorage.setItem(FX_KEY, JSON.stringify(p)) } catch { /* Speicher gesperrt */ }
  }
  return [{ ...base, ...pref, speed: pref?.speed ?? 1 }, set]
}
