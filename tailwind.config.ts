import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        academy: {
          dark: "#050816",
          navy: "#0B1026",
          blue: "#2F80ED",
          cyan: "#22D3EE",
          purple: "#8B5CF6",
          gold: "#FACC15"
        }
      },
      boxShadow: {
        glow: "0 0 40px rgba(34, 211, 238, 0.18)"
      }
    }
  },
  plugins: []
};

export default config;