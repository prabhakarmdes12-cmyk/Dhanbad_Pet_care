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
        canvas: "hsl(var(--bg-canvas) / <alpha-value>)",
        surface: "hsl(var(--bg-surface) / <alpha-value>)",
        elevated: "hsl(var(--bg-elevated) / <alpha-value>)",
        ink: "hsl(var(--text-primary) / <alpha-value>)",
        muted: "hsl(var(--text-muted) / <alpha-value>)",
        primary: "hsl(var(--accent-primary) / <alpha-value>)",
        "primary-ink": "hsl(var(--accent-primary-ink) / <alpha-value>)",
        accent: "hsl(var(--accent-warm) / <alpha-value>)",
        sage: "hsl(var(--tint-sage) / <alpha-value>)",
        "sage-deep": "hsl(var(--tint-sage-deep) / <alpha-value>)",
        blush: "hsl(var(--tint-blush) / <alpha-value>)",
        honey: "hsl(var(--tint-honey) / <alpha-value>)",
        "honey-ink": "hsl(var(--accent-honey) / <alpha-value>)",
        "dog-coat": "hsl(var(--dog-coat) / <alpha-value>)",
        "dog-coat-deep": "hsl(var(--dog-coat-deep) / <alpha-value>)",
        "cat-coat": "hsl(var(--cat-coat) / <alpha-value>)",
        "cat-coat-deep": "hsl(var(--cat-coat-deep) / <alpha-value>)",
        border: "hsl(var(--border-subtle) / <alpha-value>)",
        danger: "hsl(var(--status-danger) / <alpha-value>)",
        success: "hsl(var(--status-success) / <alpha-value>)",
      },
      borderRadius: {
        sm: "var(--radius-sm)",
        md: "var(--radius-md)",
        lg: "var(--radius-lg)",
        xl: "var(--radius-xl)",
      },
      boxShadow: {
        sm: "var(--shadow-sm)",
        md: "var(--shadow-md)",
      },
      maxWidth: {
        content: "1200px",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      spacing: {
        "4.5": "1.125rem",
        "18": "4.5rem",
      },
    },
  },
  plugins: [],
};
export default config;
