/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      letterSpacing: {
        'tight-apple': '-0.03em',
      },
      colors: {
        apple: {
          bg: '#000000',
          surface: '#0A0A0C',
          card: '#121215',
          cardHover: '#18181D',
          border: 'rgba(255, 255, 255, 0.08)',
          borderHover: 'rgba(255, 255, 255, 0.16)',
          blue: '#0071E3',
          blueHover: '#0A84FF',
          blueGlow: 'rgba(10, 132, 255, 0.15)',
          red: '#FF453A',
          gold: '#FFD60A',
          green: '#30D158',
          text: '#F5F5F7',
          muted: '#86868B',
          subtext: '#A1A1A6',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter, Inter)', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'system-ui', 'sans-serif'],
        display: ['var(--font-display, "Barlow Condensed")', 'var(--font-inter, Inter)', 'Arial Narrow', 'system-ui', 'sans-serif'],
      },
      backdropBlur: {
        apple: '20px',
      },
    },
  },
  plugins: [],
};
