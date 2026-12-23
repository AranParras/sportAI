/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        sport: {
          navy: '#071426',
          panel: '#101f35',
          blue: '#1677ff',
          cyan: '#25c6da'
        }
      },
      boxShadow: {
        glow: '0 0 35px rgba(22,119,255,.18)'
      }
    }
  },
  plugins: []
}