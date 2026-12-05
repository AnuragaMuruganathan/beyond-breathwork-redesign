import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          blue: '#0057B8',
          coral: '#F96566',
          dark: '#1A1A1A',
          cream: '#F5F3EF',
          creamDark: '#EAE6DF',
        },
      },
      fontFamily: {
        lovelo: ['Lovelo', 'sans-serif'],
      },
      spacing: {
        'header': '72px',
      },
      maxWidth: {
        'wrap': '1440px',
      },
      borderRadius: {
        'pill': '9999px',
      },
    },
  },
  plugins: [],
};

export default config;
