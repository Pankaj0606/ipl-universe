import type { Config } from "tailwindcss";

const config: Config = {
  // Broaden this to ensure it catches everything in src
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "ipl-gold": "#D4AF37",
        "ipl-gold-light": "#E5C158",
        "ipl-dark": "#050505",
        "ipl-dark-card": "#13131A",
        "ipl-dark-border": "#2A2A38",
      },
      fontFamily: {
        display: ["var(--font-barlow)", "sans-serif"],
        heading: ["var(--font-dm)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      animation: {
        "fade-up": "fadeUp 0.8s ease-out forwards",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;