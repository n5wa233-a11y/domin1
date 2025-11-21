module.exports = {
  darkMode: "class",
  content: ["./src/**/*.{js,ts,jsx,tsx}","./pages/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#7c3aed",
        gold: "#d4af37",
        accent: "#06b6d4",
        background: "#0b0b0f",
        card: "#0f1115",
        border: "#1a1b1f",
        foreground: "#e6e6e9",
        muted: "#3a3a45"
      },
      fontFamily: { sans: ["Cairo","Inter","system-ui","sans-serif"] },
      boxShadow: { glow: "0 0 20px rgba(124,58,237,0.45)" }
    }
  },
  plugins: []
};