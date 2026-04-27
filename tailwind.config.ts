import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        cream: "#FAF7F2",
        "rose-gold": "#B76E79",
        "rose-gold-light": "#D4A0A8",
        "rose-gold-dark": "#8B4F58",
        "matte-black": "#1C1C1C",
        "off-white": "#F5F0EB",
        "warm-gray": "#9B8F8A",
        gold: "#C9A96E"
      },
      fontFamily: {
        heading: ["var(--font-heading)", "serif"],
        body: ["var(--font-body)", "sans-serif"]
      },
      animation: {
        "gate-open-left": "gateOpenLeft 1.2s cubic-bezier(0.76, 0, 0.24, 1) forwards",
        "gate-open-right": "gateOpenRight 1.2s cubic-bezier(0.76, 0, 0.24, 1) forwards",
        "fade-up": "fadeUp 0.8s ease forwards",
        shimmer: "shimmer 2s infinite",
        float: "float 6s ease-in-out infinite",
        marquee: "marquee 30s linear infinite",
        "pulse-line": "pulseLine 1.8s ease-in-out infinite"
      },
      keyframes: {
        gateOpenLeft: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-100%)" }
        },
        gateOpenRight: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(100%)" }
        },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(30px)" },
          "100%": { opacity: "1", transform: "translateY(0)" }
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" }
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" }
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" }
        },
        pulseLine: {
          "0%, 100%": { transform: "translateY(0)", opacity: "0.35" },
          "50%": { transform: "translateY(18px)", opacity: "1" }
        }
      },
      boxShadow: {
        glow: "0 20px 70px rgba(183, 110, 121, 0.22)"
      }
    }
  },
  plugins: []
};

export default config;
