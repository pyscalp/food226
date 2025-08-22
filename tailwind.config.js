/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#AE2012', // Spicy Red
        secondary: '#EE9B00', // Warm Orange/Yellow
        accent: '#005F73', // Deep Teal
        dark: '#22223B', // Dark Blue-Gray for text
        light: '#FFFBEB', // Light Cream background
      },
      fontFamily: {
        sans: ['Poppins', 'sans-serif'],
        serif: ['"Playfair Display"', 'serif'],
      },
    },
  },
  plugins: [],
}