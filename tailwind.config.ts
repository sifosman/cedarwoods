import type { Config } from "tailwindcss"

const config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}",
    "*.{js,ts,jsx,tsx,mdx}",
  ],
  prefix: "",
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
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "#006400", // Darker Green for better contrast from #008000
          foreground: "#FFFFFF", // White text on primary
        },
        secondary: {
          DEFAULT: "#F0F4F0", // A very light, slightly green-tinted grey for backgrounds
          foreground: "#000000", // Black text on secondary
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "#E5E7EB", // Light Grey (Tailwind gray-200)
          foreground: "#525252", // Muted text (Tailwind neutral-600)
        },
        accent: {
          DEFAULT: "#B87333", // Earthy terracotta/copper for "ON SALE" or warm accents
          foreground: "#FFFFFF",
        },
        brand: {
          green: "#008000", // Main brand green
          lightGreen: "#90EE90",
          black: "#000000",
          white: "#FFFFFF",
          grey: "#808080",
          warmAccent: "#B87333", // Chosen for "ON SALE" / general warm accent
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      fontFamily: {
        sans: ["Open Sans", "sans-serif"],
        serif: ["Montserrat", "serif"], // Using Montserrat as primary, often used as sans-serif but can have a classic feel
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
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config

export default config
