module.exports = {
  content: ["./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: { cyan: "#1bb0ce", purple: "#5311aa", violet: "#8b4dff", magenta: "#bc0cf1", red: "#d40404" },
        ink: { DEFAULT: "#12082b", soft: "#1d1040" },
        paper: "#faf7ff",
      },
      fontFamily: {
        sans: ["var(--font-nunito)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        glow: "0 18px 50px rgba(83,17,170,.18)",
      },
    },
  },
  plugins: [],
};