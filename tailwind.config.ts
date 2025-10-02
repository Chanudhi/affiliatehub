import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "var(--color-primary)",
        "background-light": "var(--color-background-light)",
        "background-dark": "var(--color-background-dark)",
        "content-light": "var(--color-content-light)",
        "content-dark": "var(--color-content-dark)",
        "subtle-light": "var(--color-subtle-light)",
        "subtle-dark": "var(--color-subtle-dark)",
        "border-light": "var(--color-border-light)",
        "border-dark": "var(--color-border-dark)",
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;