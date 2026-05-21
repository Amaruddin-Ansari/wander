/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#5B6CF9',
          dark: '#3f4fd6',
          light: '#eef0ff',
        },
        accent: '#FF6B35',
        accent2: '#FFB400',
        dark: '#1a1d3b',
        text: {
          DEFAULT: '#444660',
          light: '#8890b0',
        },
        bg: '#f9faff',
      },
      fontFamily: {
        head: ['Playfair Display', 'Georgia', 'serif'],
        body: ['Nunito', 'sans-serif'],
        poppins: ['Poppins', 'sans-serif'],
      },
      boxShadow: {
        card: '0 4px 20px rgba(91,108,249,0.10)',
      },
      borderRadius: {
        radius: '14px',
        'radius-sm': '8px',
      },
    },
  },
  plugins: [],
}
