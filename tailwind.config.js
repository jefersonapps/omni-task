/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./App.{js,jsx,ts,tsx}",
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
    "./src/app/**/*.{js,jsx,ts,tsx}",
    "./src/components/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        // Cores dinâmicas via CSS variable
        primary: "rgb(var(--color-primary) / <alpha-value>)",
        secondary: "rgb(var(--color-secondary) / <alpha-value>)",
        background: "rgb(var(--color-background) / <alpha-value>)",
      },
    },
  },
  plugins: [
    // Define valores padrão para as variáveis de cor
    ({ addBase }) => {
      addBase({
        ":root": {
          "--color-primary": "37 99 235", // azul padrão
          "--color-secondary": "255 255 255", // branco padrão
          "--color-background": "255 255 255", // claro padrão
        },
        "[data-theme='dark']": {
          "--color-background": "10 10 10", // cinza escuro (exemplo)
          "--color-secondary": "41 37 36", // cinza médio
        },
      });
    },
  ],
};
