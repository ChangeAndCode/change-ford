import type { Config } from 'tailwindcss'
import forms from '@tailwindcss/forms';
import typography from '@tailwindcss/typography';

export default {
  darkMode: 'class',
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'primary': {
          DEFAULT: '#18092B', // Morado muy oscuro
          900: '#18092B',
        },
        'blue': {
          DEFAULT: '#6B8CFF', // Azul claro
        },
        'purple': {
          DEFAULT: '#7B5FFF', // Morado medio
          light: '#7B5FAF', // Morado claro
        },
        'accent': {
          DEFAULT: '#D6FF1E', // Verde neón para acentos y CTAs
        },
        'yellow': {
          DEFAULT: '#F6B221', // Amarillo para detalles
        },
        'white': '#FFFFFF',
        'black': '#000000',
      },
      fontFamily: {
        'sans': ['Poppins', 'ui-sans-serif', 'system-ui'],
      },
    },
  },
  plugins: [
    forms,
    typography,
  ],
} satisfies Config;
