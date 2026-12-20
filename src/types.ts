import type { Effects as Fx } from './content'

// Тема сайта: 'mono' (чёрно-белая) или 'gold' (шоколад + бронза). Цвета — в src/index.css
export type Theme = 'mono' | 'gold'

// Выбор эффекта посетителем перекрывает настройку из админки
export type FxPref = Pick<Fx, 'enabled' | 'type'> & { speed?: number }
export type FxView = Fx & { speed: number }
