/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        "rosa-vibrante": "#ff6b9d",
        "rosa-suave": "#ffd3e1",
        "violeta-profundo": "#6c5ce7",
        "azul-tech": "#2d3748",
        "gris-moderno": "#4a5568",
        "gris-claro": "#f7fafc",
      },
      fontFamily: {
        inter: ["Inter", "sans-serif"],
        jakarta: ["Plus Jakarta Sans", "sans-serif"],
      },
    },
  },
};
