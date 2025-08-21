/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#166534', // Deep Forest Green (similar to emerald-800)
        secondary: '#CA8A04', // Golden Yellow (similar to amber-600)
        accent: '#3B82F6', // Clean Blue (similar to blue-500)
        textDark: '#1F2937', // Dark Gray (similar to gray-800)
        textLight: '#4B5563', // Medium Gray (similar to gray-600)
        bgLight: '#F9FAFB', // Light Gray (similar to gray-50)
        bgWhite: '#FFFFFF', // White
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'], // Example, can be customized
      },
    },
  },
  plugins: [],
}