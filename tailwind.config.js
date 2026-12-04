/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: {
          DEFAULT: '#FAF7EF',
          soft: '#FCFBF7',
          warm: '#F3EDE0',
        },
        forest: {
          DEFAULT: '#203D2B',
          deep: '#172E21',
          light: '#2B513A',
        },
        gold: {
          DEFAULT: '#C49B50',
          light: '#D8B776',
          dark: '#9C7836',
        },
        terracotta: {
          DEFAULT: '#A8442C',
          dark: '#883420',
        },
        turmeric: {
          DEFAULT: '#D7A128',
          light: '#E7B94C',
        },
        soil: {
          DEFAULT: '#73543A',
          dark: '#4F3926',
        },
        sage: {
          DEFAULT: '#7D8051',
          soft: '#E7E9DC',
        },
        heart: '#C81E1E',
        ink: {
          DEFAULT: '#1D241E',
          muted: '#4B554C',
          subtle: '#687168',
        },
      },
      fontFamily: {
        serif: ['"Fraunces"', 'Georgia', 'serif'],
        sans: ['"DM Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      borderRadius: {
        card: '0.875rem', // 14px
        panel: '1rem',    // 16px
      },
      boxShadow: {
        card: '0 4px 20px -6px rgba(23, 46, 33, 0.08)',
        'card-hover': '0 14px 30px -10px rgba(23, 46, 33, 0.14)',
      },
    },
  },
  plugins: [],
};
