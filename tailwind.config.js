/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: "class", 
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Google Sans"', "Roboto", "Arial", "sans-serif"],
        roboto: ["Roboto", "Arial", "sans-serif"],
      },
      fontSize: {
        "keep-sm": [
          ".875rem",
          { lineHeight: "1.25rem", letterSpacing: ".0178571429em" },
        ], 
        "keep-base": ["15px", "1.25rem"], 
      },
    },
  },
  plugins: [],
};
