import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "primary": "#1e3a8a", // Deep Blue
        "cta": "#14b8a6", // Vibrant Teal
        "cta-hover": "#0d9488",
        "highlight": "#f97316", // Subtle Orange
        "background-light": "#f3f4f6", // Lighter Gray
        "content-light": "#1f2937", // Medium Gray
        "subtle-light": "#6b7280",
        "border-light": "#d1d5db",
      },
      fontFamily: {
        "display": ["var(--font-work-sans)"],
      },
      borderRadius: {
        "DEFAULT": "0.5rem",
        "lg": "0.75rem",
        "xl": "1rem",
        "full": "9999px"
      },
    },
  },
  plugins: [],
} satisfies Config;