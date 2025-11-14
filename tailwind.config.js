/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "false", // ✅ manual class switching instead of media query
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
};
