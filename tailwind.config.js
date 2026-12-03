/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        chilli: {
          DEFAULT: '#B3261E',
          dark: '#8E1C15',
          light: '#C93830',
        },
        turmeric: {
          DEFAULT: '#E9A21B',
          dark: '#C9870D',
          light: '#F4BA47',
        },
        cardamom: {
          DEFAULT: '#2F5D3A',
          dark: '#23472C',
          light: '#3D754B',
        },
        cream: {
          DEFAULT: '#FBF3E4',
          soft: '#FDF8EF',
        },
        sand: {
          DEFAULT: '#F1E2C6',
          dark: '#E5D0AA',
        },
        soil: {
          DEFAULT: '#2A1A12',
          light: '#3E281D',
          muted: '#5C4133',
        },
      },
      fontFamily: {
        serif: ['"Fraunces"', 'Georgia', 'serif'],
        devanagari: ['"Tiro Devanagari Hindi"', 'serif'],
        sans: ['"DM Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
      },
      boxShadow: {
        warm: '0 12px 32px -12px rgba(42, 26, 18, 0.16)',
        'warm-lg': '0 24px 48px -16px rgba(42, 26, 18, 0.24)',
        sticker: '0 4px 0 0 #2A1A12',
      },
    },
  },
  plugins: [],
};
