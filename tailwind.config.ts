import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          dark: '#1a365d',
          DEFAULT: '#2a4a7f',
          light: '#3a5a9f',
        },
        accent: {
          DEFAULT: '#38b2ac',
          light: '#4fd1c5',
          dark: '#2c9a94',
        },
      },
    },
  },
  plugins: [],
}
export default config
