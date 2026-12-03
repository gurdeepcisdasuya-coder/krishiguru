import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Earthy agricultural palette
        leaf: {
          50:  '#f0f7ec',
          100: '#dcebd2',
          200: '#b8d6a3',
          300: '#8fbe6e',
          400: '#6aa647',
          500: '#4a7c2e',
          600: '#3a6324',
          700: '#2d5016',
          800: '#1f3a0e',
          900: '#122408',
        },
        soil: {
          50:  '#faf6f0',
          100: '#f2e9d8',
          200: '#e3d1ad',
          300: '#d0b47c',
          400: '#b89457',
          500: '#8b6f47',
          600: '#6e5636',
          700: '#534128',
          800: '#3a2d1c',
          900: '#241c11',
        },
        sun: {
          400: '#f5c542',
          500: '#e8a915',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Merriweather', 'serif'],
      },
      boxShadow: {
        soft: '0 2px 8px rgba(45, 80, 22, 0.08)',
        card: '0 4px 16px rgba(45, 80, 22, 0.10)',
      },
    },
  },
  plugins: [],
};
export default config;