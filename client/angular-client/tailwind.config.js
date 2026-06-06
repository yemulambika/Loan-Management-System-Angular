/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#17202a",
        mint: "#36b37e",
        coral: "#ff6b5f",
        gold: "#f4b740",
        sky: "#2f80ed"
      },
      boxShadow: {
        soft: "0 18px 50px rgba(23, 32, 42, 0.10)"
      }
    }
  },
  plugins: []
};
