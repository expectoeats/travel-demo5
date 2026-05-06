import type { Config } from "tailwindcss";
import animate from "tailwindcss-animate";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    container: {
      center: true,
      padding: "1rem",
      screens: {
        "2xl": "1320px"
      }
    },
    extend: {
      colors: {
        border: "rgba(203, 213, 225, 0.12)",
        input: "rgba(203, 213, 225, 0.12)",
        ring: "#FB7185",
        background: "#0B1220",
        foreground: "#F8FAFC",
        primary: {
          DEFAULT: "#FB7185",
          foreground: "#031019"
        },
        secondary: {
          DEFAULT: "rgba(248,250,252,0.08)",
          foreground: "#F8FAFC"
        },
        muted: {
          DEFAULT: "rgba(148,163,184,0.12)",
          foreground: "#CBD5E1"
        },
        accent: {
          DEFAULT: "#F43F5E",
          foreground: "#031019"
        },
        destructive: {
          DEFAULT: "#EF4444",
          foreground: "#F8FAFC"
        },
        card: {
          DEFAULT: "rgba(15,23,42,0.72)",
          foreground: "#F8FAFC"
        }
      },
      fontFamily: {
        display: ["var(--font-display)", "Satoshi", "General Sans", "Inter", "sans-serif"],
        sans: ["var(--font-inter)", "Inter", "system-ui", "sans-serif"]
      },
      boxShadow: {
        glow: "0 0 70px rgba(56,189,248,0.22)",
        luxe: "0 24px 80px rgba(2,8,23,0.46)"
      },
      backgroundImage: {
        "radial-luxe": "radial-gradient(circle at top left, rgba(251,113,133,0.24), transparent 34%), radial-gradient(circle at 72% 18%, rgba(244,63,94,0.16), transparent 32%), linear-gradient(135deg, #0B1220 0%, #111827 42%, #0F172A 100%)",
        "aurora": "linear-gradient(120deg, rgba(251,113,133,.24), rgba(244,63,94,.13), rgba(185,28,28,.18))"
      },
      keyframes: {
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" }
        },
        shimmer: {
          from: { backgroundPosition: "0% 50%" },
          to: { backgroundPosition: "200% 50%" }
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-14px)" }
        }
      },
      animation: {
        marquee: "marquee 26s linear infinite",
        shimmer: "shimmer 7s linear infinite",
        float: "float 7s ease-in-out infinite"
      }
    }
  },
  plugins: [animate]
};

export default config;
