export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        brown: {
          900: 'var(--bg-primary, #0A0705)',  // Added fallback color
          800: 'var(--bg-secondary, #120A06)',
          700: 'var(--bg-tertiary, #1E1209)',
          600: 'var(--bg-quaternary, #2C1810)',
        },
        silver: {
          200: 'var(--text-primary, #D4D4D8)',
          300: 'var(--text-secondary, #C0C0C0)',
          400: 'var(--text-muted, #A8A8A8)',
          500: 'var(--text-muted-dark, #8A8A8A)',
          600: 'var(--text-muted-darker, #6B6B6B)',
        },
        gold: {
          600: 'var(--accent-primary, #C41E1E)',
          500: 'var(--accent-secondary, #E85D3A)',
        }
      },
      fontFamily: {
        sans: ['"Novecento Wide Normal"', '"Novecento Wide"', 'Helvetica', 'Arial', 'sans-serif'],
        display: ['"Playfair Display"', 'serif'],
        serif: ['"Lora"', 'Georgia', 'serif'],
        cheelaved: ['"The Cheelaved"', '"Playfair Display"', 'serif'],
        sinhala: ['"Noto Sans Sinhala"', '"Isi Alakamanda Sinhala"', '"Indeewari Sinhala"', 'sans-serif'],
      },
      letterSpacing: {
        widest: '.25em',
        superwide: '.4em',
      }
    },
  },
  plugins: [],
}