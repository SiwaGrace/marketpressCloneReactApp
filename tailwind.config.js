/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        red1: "#ea1b25",
        nav: "#0f233c",
        maindiv: "#f6f6f6",
        gray1: "#6b7280",
        wsome: "rgba(255, 255, 255, 0.3)",
        catgo: "#f7f7f7",
      },
      scale: {
        125: "1.1",
      },
    },
  },
  plugins: [],
};
