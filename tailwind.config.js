/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx}"],
  mode: "jit",
  theme: {
    extend: {
      // Theme colours live in CSS variables (src/index.css) so light/dark mode can swap them.
      colors: {
        primary: "rgb(var(--c-primary) / <alpha-value>)",
        secondary: "rgb(var(--c-secondary) / <alpha-value>)",
        tertiary: "rgb(var(--c-tertiary) / <alpha-value>)",
        "black-100": "rgb(var(--c-black-100) / <alpha-value>)",
        "black-200": "rgb(var(--c-black-200) / <alpha-value>)",
        "white-100": "rgb(var(--c-white-100) / <alpha-value>)",
        // "white" is the heading/text colour: white in dark mode, near-black in light mode.
        // Use text-[#fff] for text that must stay white (e.g. on purple buttons).
        white: "rgb(var(--c-heading) / <alpha-value>)",
        sub: "rgb(var(--c-sub) / <alpha-value>)",
        gold: "rgb(var(--c-gold) / <alpha-value>)",
      },
      boxShadow: {
        card: "0px 35px 120px -15px var(--shadow-card)",
      },
      screens: {
        xs: "450px",
      },
      backgroundImage: {
        "hero-pattern": "url('/src/assets/herobg.webp')",
      },
    },
  },
  plugins: [],
};
