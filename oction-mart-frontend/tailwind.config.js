/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./about/**/*.{js,ts,jsx,tsx}",
    './styles/**/*.{css,scss}',    // ✅ For utility layers inside .css files
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
