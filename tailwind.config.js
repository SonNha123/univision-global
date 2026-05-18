
/** @type {import('tailwindcss').Config} */
export default {
  content: [
  './index.html',
  './src/**/*.{js,ts,jsx,tsx}'
],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#0a0e1a",
          light: "#111827",
          card: "#131a2e",
          border: "#1e2a45",
        },
        gold: {
          DEFAULT: "#d4a843",
          light: "#e8c36a",
          dark: "#b8922e",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        serif: ["Playfair Display", "Georgia", "serif"],
        barlow: ["Barlow Condensed", "sans-serif"],
        montserrat: ["Montserrat", "sans-serif"],
        dancing: ["Dancing Script", "cursive"],
        greatvibes: ["Great Vibes", "cursive"],
        ameyalli: ["SVN Ameyallinda", "cursive"],
      },
    },
  },
  plugins: [],
};
