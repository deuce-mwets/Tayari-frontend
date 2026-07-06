import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        purple: {
          DEFAULT: "#4E1F8F",
          deep: "#34145F",
        },
        lilac: {
          DEFAULT: "#C9B6EA",
          soft: "#EDE6FA",
        },
        gold: {
          DEFAULT: "#F4B400",
          deep: "#C68F00",
        },
        ink: "#1D1730",
        cloud: "#F6F5FA",
      },
      fontFamily: {
        display: ["var(--font-sora)", "sans-serif"],
        body: ["var(--font-work-sans)", "sans-serif"],
        mono: ["var(--font-plex-mono)", "monospace"],
      },
      boxShadow: {
        card: "0 10px 30px rgba(78,31,143,0.06)",
        "card-hover": "0 20px 40px rgba(78,31,143,0.14)",
      },
      borderRadius: {
        xl2: "18px",
      },
    },
  },
  plugins: [],
};
export default config;
