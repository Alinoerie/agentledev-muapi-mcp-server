import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"]
      },
      colors: {
        ink: {
          50: "#f6f7f9",
          100: "#eceef2",
          200: "#d4d8e0",
          300: "#aeb5c2",
          400: "#7e8799",
          500: "#525c70",
          600: "#363f54",
          700: "#222a3c",
          800: "#141a28",
          900: "#0a0e18",
          950: "#04060c"
        },
        accent: {
          50: "#eefaff",
          100: "#daf2ff",
          200: "#bde7ff",
          300: "#8fd8ff",
          400: "#5ac0ff",
          500: "#33a4ff",
          600: "#1a82f5",
          700: "#1668dc",
          800: "#1853b0",
          900: "#1a498b"
        }
      },
      backgroundImage: {
        "grid-fade":
          "linear-gradient(180deg, rgba(10,14,24,1) 0%, rgba(10,14,24,0.4) 60%, rgba(10,14,24,0) 100%)"
      }
    }
  },
  plugins: []
};

export default config;
