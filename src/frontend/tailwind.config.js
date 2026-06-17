import typography from "@tailwindcss/typography";
import containerQueries from "@tailwindcss/container-queries";
import animate from "tailwindcss-animate";

/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: ["index.html", "src/**/*.{js,ts,jsx,tsx,html,css}"],
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        border: "oklch(var(--border))",
        input: "oklch(var(--input))",
        ring: "oklch(var(--ring) / <alpha-value>)",
        background: "oklch(var(--background))",
        foreground: "oklch(var(--foreground))",
        primary: {
          DEFAULT: "oklch(var(--primary) / <alpha-value>)",
          foreground: "oklch(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "oklch(var(--secondary) / <alpha-value>)",
          foreground: "oklch(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "oklch(var(--destructive) / <alpha-value>)",
          foreground: "oklch(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "oklch(var(--muted) / <alpha-value>)",
          foreground: "oklch(var(--muted-foreground) / <alpha-value>)",
        },
        accent: {
          DEFAULT: "oklch(var(--accent) / <alpha-value>)",
          foreground: "oklch(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "oklch(var(--popover))",
          foreground: "oklch(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "oklch(var(--card))",
          foreground: "oklch(var(--card-foreground))",
        },
        chart: {
          1: "oklch(var(--chart-1))",
          2: "oklch(var(--chart-2))",
          3: "oklch(var(--chart-3))",
          4: "oklch(var(--chart-4))",
          5: "oklch(var(--chart-5))",
        },
        sidebar: {
          DEFAULT: "oklch(var(--sidebar))",
          foreground: "oklch(var(--sidebar-foreground))",
          primary: "oklch(var(--sidebar-primary))",
          "primary-foreground": "oklch(var(--sidebar-primary-foreground))",
          accent: "oklch(var(--sidebar-accent))",
          "accent-foreground": "oklch(var(--sidebar-accent-foreground))",
          border: "oklch(var(--sidebar-border))",
          ring: "oklch(var(--sidebar-ring))",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        body: ["var(--font-body)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      boxShadow: {
        xs: "0 1px 2px 0 rgba(0,0,0,0.05)",
        subtle: "0 1px 3px 0 rgba(0,0,0,0.07), 0 1px 2px -1px rgba(0,0,0,0.04)",
        card: "0 4px 6px -1px rgba(0,0,0,0.05), 0 2px 4px -2px rgba(0,0,0,0.03)",
        elevated: "0 10px 15px -3px rgba(0,0,0,0.06), 0 4px 6px -4px rgba(0,0,0,0.02)",
        pearl: "0 0 0 1px rgba(255,255,255,0.5) inset, 0 4px 20px -4px rgba(0,0,0,0.08)",
        shimmer: "0 0 20px -4px rgba(255,215,180,0.4), 0 0 40px -8px rgba(180,230,220,0.3), 0 0 60px -12px rgba(220,180,255,0.2)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "50%": { backgroundPosition: "200% 0" },
          "100%": { backgroundPosition: "-200% 0" },
        },
        iridescent: {
          "0%": { boxShadow: "0 0 0 0 rgba(255,180,180,0.4), 0 0 0 0 rgba(255,220,150,0.3), 0 0 0 0 rgba(150,220,200,0.3), 0 0 0 0 rgba(180,160,220,0.3)" },
          "25%": { boxShadow: "0 0 20px 2px rgba(255,180,180,0.5), 0 0 30px 4px rgba(255,220,150,0.35), 0 0 0 0 rgba(150,220,200,0.3), 0 0 0 0 rgba(180,160,220,0.3)" },
          "50%": { boxShadow: "0 0 0 0 rgba(255,180,180,0.4), 0 0 30px 4px rgba(255,220,150,0.35), 0 0 20px 2px rgba(150,220,200,0.5), 0 0 0 0 rgba(180,160,220,0.3)" },
          "75%": { boxShadow: "0 0 0 0 rgba(255,180,180,0.4), 0 0 0 0 rgba(255,220,150,0.3), 0 0 30px 4px rgba(150,220,200,0.35), 0 0 20px 2px rgba(180,160,220,0.5)" },
          "100%": { boxShadow: "0 0 0 0 rgba(255,180,180,0.4), 0 0 0 0 rgba(255,220,150,0.3), 0 0 0 0 rgba(150,220,200,0.3), 0 0 0 0 rgba(180,160,220,0.3)" },
        },
        "rainbow-pulse": {
          "0%, 100%": { opacity: "0.6", filter: "hue-rotate(0deg)" },
          "50%": { opacity: "1", filter: "hue-rotate(30deg)" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        shimmer: "shimmer 3s ease-in-out infinite",
        iridescent: "iridescent 4s ease-in-out infinite",
        "rainbow-pulse": "rainbow-pulse 2s ease-in-out infinite",
      },
    },
  },
  plugins: [typography, containerQueries, animate],
};
