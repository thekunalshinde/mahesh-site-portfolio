/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // CRITICAL: The custom color needed for the cinematic background
        'cinematic1': '#0f172a', 
      },
    },
  },
  plugins: [],
}