/** @type {import('tailwindcss').Config} */
// Цвета берутся из CSS-переменных в src/index.css (темы mono / gold).
// Имена остались прежними (gold = акцент, bronze = линии/рамки), чтобы не менять классы в коде.
const v = (n) => `rgb(var(--c-${n}) / <alpha-value>)`

export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: { extend: {
      colors: {
        bg: v('bg'), bg2: v('bg2'), card: v('card'), deep: v('deep'), ink: v('ink'),
        bronze: v('line'), gold: v('gold'), cream: v('cream'), muted: v('muted'),
        ph1: v('ph1'), ph2: v('ph2'), ph3: v('ph3'),
      },
      fontFamily: { serif: ['"Cormorant Garamond"', 'Georgia', 'serif'], sans: ['Jost', 'Arial', 'sans-serif'] },
    } },
  plugins: [],
}