import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        gold: {
          DEFAULT: "#C9A84C",
          light: "#E8C97A",
          dim: "#8A6F2E",
          subtle: "rgba(201,168,76,0.1)",
        },
        // gold: {
        //   DEFAULT: "#C9A84C",
        //   light: "#E8C97A",
        //   dim: "#8A6F2E",
        //   subtle: "rgba(201,168,76,0.1)",
        // },
        restaurant: {
          bg: "#0A0A0A",
          surface: "#111111",
          card: "#161616",
          border: "rgba(201,168,76,0.15)",
          muted: "#A09880",
          faint: "#5C5648",
        },
      },
      fontFamily: {
        display: ["var(--font-cormorant)", "serif"],
        body: ["var(--font-jost)", "sans-serif"],
      },
      fontSize: {
        hero: "clamp(3.5rem, 9vw, 8rem)",
        display: "clamp(2.5rem, 5vw, 4.5rem)",
        heading: "clamp(1.75rem, 3vw, 2.5rem)",
      },
      letterSpacing: {
        luxury: "0.25em",
        wide: "0.15em",
      },
      animation: {
        marquee: "marquee 55s linear infinite",
        "fade-up": "fadeUp 0.7s ease forwards",
        shimmer: "shimmer 2s infinite",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(30px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
    },
  },
};
export default config;
