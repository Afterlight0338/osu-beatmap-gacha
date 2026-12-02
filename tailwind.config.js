/** @type {import('tailwindcss').Config} */

// Colours come from the shared vivlos.dev tokens (https://vivlos.dev/assets/vivlos-base.css).
// A colour is a function so opacity modifiers (bg-slate-900/80) still work on CSS variables.
const c = (v) => ({ opacityValue }) =>
  opacityValue === undefined ? v : `color-mix(in srgb, ${v} calc(${opacityValue} * 100%), transparent)`;
const mix = (a, b, p) => `color-mix(in srgb, ${a} ${p}%, ${b})`;
const scale = (o) => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, c(v)]));

// osu!lazer OverlayColourProvider neutrals (hue 200)
const neutral = scale({
  50: 'var(--text-bright)',
  100: 'var(--text-main)',
  200: mix('var(--text-main)', 'var(--text-secondary)', 50),
  300: 'var(--text-secondary)',
  400: 'var(--text-dim)',
  500: mix('var(--text-dim)', 'var(--bg-canvas)', 75),
  600: mix('var(--text-dim)', 'var(--bg-canvas)', 55),
  700: mix('var(--text-dim)', 'var(--bg-canvas)', 35),
  800: 'var(--bg-surface-elevated)',
  900: 'var(--bg-surface)',
  950: 'var(--bg-canvas)',
});

// One osu!lazer OsuColour per Tailwind hue: light steps mix to white, dark steps to the canvas.
const hue = (base) => scale({
  50: mix(base, '#fff', 20),
  100: mix(base, '#fff', 35),
  200: mix(base, '#fff', 55),
  300: mix(base, '#fff', 75),
  400: base,
  500: base,
  600: mix(base, '#000', 82),
  700: mix(base, '#000', 65),
  800: mix(base, 'var(--bg-canvas)', 45),
  900: mix(base, 'var(--bg-canvas)', 28),
  950: mix(base, 'var(--bg-canvas)', 16),
});

const pink = hue('var(--osu-pink)');
const red = hue('var(--osu-red)');
const yellow = hue('var(--osu-yellow)');
const lime = hue('var(--osu-lime)');
const blue = hue('var(--osu-blue)');
const purple = hue('var(--osu-purple)');

export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      // vivlos.dev geometry: 2px / 4px corners, hairline borders
      borderRadius: {
        sm: 'var(--radius-xs)', DEFAULT: 'var(--radius-xs)', md: 'var(--radius-sm)',
        lg: 'var(--radius-sm)', xl: 'var(--radius-sm)', '2xl': 'var(--radius-sm)', '3xl': 'var(--radius-sm)',
      },
      borderColor: { DEFAULT: 'var(--border-hairline)' },
      colors: {
        slate: neutral, gray: neutral, zinc: neutral, neutral, stone: neutral,
        pink, fuchsia: pink,
        red, rose: red,
        orange: hue('var(--rank-c)'),
        amber: yellow, yellow,
        lime, green: lime, emerald: hue('var(--rank-a)'),
        teal: hue('var(--rank-s)'),
        cyan: blue, sky: blue, blue,
        indigo: purple, violet: purple, purple,
        osu: {
          pink: c('var(--osu-pink)'),
          'pink-dark': c(mix('var(--osu-pink)', '#000', 82)),
          'pink-light': c(mix('var(--osu-pink)', '#fff', 75)),
          accent: c('var(--accent)'),
          bg: c('var(--bg-canvas)'),
          'bg-card': c('var(--bg-surface)'),
          'bg-elevated': c('var(--bg-surface-elevated)'),
          'bg-secondary': c(mix('var(--bg-canvas)', 'var(--bg-surface)', 50)),
          border: c('var(--border-medium)'),
          hairline: c('var(--border-hairline)'),
        },
        // Rarity tiers (game information): osu!lazer OsuColour and rank colours
        rarity: {
          'common': '#8f9ca3',
          'uncommon': '#88da20',
          'uncommon-plus': '#66ccff',
          'rare': '#8c66ff',
          'epic': '#ff8e5d',
          'legendary': '#ff6666',
          'mythic': '#de31ae',
          'celestial': '#02b5c3',
          'divine': '#ff66aa',
          'ex': '#c5b3ff',
          'goat': '#ffcc22',
        },
      },
      fontFamily: {
        sans: ['var(--font-sans)'],
        display: ['var(--font-sans)'],
        mono: ['var(--font-mono)'],
      },
      animation: {
        'pulse-glow': 'pulseGlow 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'spin-slow': 'spin 12s linear infinite',
        'divine-rainbow': 'rainbowGlow 4s linear infinite',
        'card-reveal': 'cardReveal 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards',
      },
      keyframes: {
        pulseGlow: {
          '0%, 100%': { opacity: '0.6', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.05)' },
        },
        rainbowGlow: {
          '0%': { filter: 'hue-rotate(0deg)' },
          '100%': { filter: 'hue-rotate(360deg)' },
        },
        cardReveal: {
          '0%': { opacity: '0', transform: 'scale(0.8) translateY(30px) rotateY(15deg)' },
          '100%': { opacity: '1', transform: 'scale(1) translateY(0) rotateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
