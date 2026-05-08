import type { Config } from "tailwindcss";
import animate from "tailwindcss-animate";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./data/**/*.{ts,tsx,json}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        void: "#030507",
        toxic: "#9dff3a",
        reactor: "#17f2d1",
        alert: "#ff334e",
        steel: "#8f9aa6",
        panel: "rgba(7, 13, 17, 0.76)"
      },
      fontFamily: {
        sans: ["var(--font-sans)", "Arial", "sans-serif"],
        display: ["var(--font-display)", "Arial", "sans-serif"]
      },
      boxShadow: {
        toxic: "0 0 42px rgba(157, 255, 58, 0.22)",
        alert: "0 0 42px rgba(255, 51, 78, 0.22)",
        cyan: "0 0 42px rgba(23, 242, 209, 0.18)"
      },
      backgroundImage: {
        "grid-scan": "linear-gradient(rgba(157,255,58,.08) 1px, transparent 1px), linear-gradient(90deg, rgba(23,242,209,.06) 1px, transparent 1px)",
        "metal-noise": "radial-gradient(circle at 20% 20%, rgba(157,255,58,.12), transparent 26%), radial-gradient(circle at 78% 10%, rgba(23,242,209,.14), transparent 28%), radial-gradient(circle at 70% 80%, rgba(255,51,78,.12), transparent 30%)"
      },
      keyframes: {
        scan: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100%)" }
        },
        fog: {
          "0%, 100%": { transform: "translate3d(-2%, 0, 0) scale(1)" },
          "50%": { transform: "translate3d(2%, -2%, 0) scale(1.06)" }
        },
        pulseGlow: {
          "0%, 100%": { opacity: "0.45" },
          "50%": { opacity: "0.9" }
        }
      },
      animation: {
        scan: "scan 6s linear infinite",
        fog: "fog 18s ease-in-out infinite",
        pulseGlow: "pulseGlow 3s ease-in-out infinite"
      }
    }
  },
  plugins: [animate]
};

export default config;
