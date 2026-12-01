import type { Config } from "tailwindcss";

/**
 * Design tokens live as CSS variables in app/globals.css.
 * Tailwind just maps names onto them so components never hard-code hex values.
 */
const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: {
          DEFAULT: "rgb(var(--paper) / <alpha-value>)",
          deep: "rgb(var(--paper-deep) / <alpha-value>)",
        },
        ink: {
          DEFAULT: "rgb(var(--ink) / <alpha-value>)",
          soft: "rgb(var(--ink-soft) / <alpha-value>)",
        },
        accent: {
          DEFAULT: "rgb(var(--accent) / <alpha-value>)",
          ink: "rgb(var(--accent-ink) / <alpha-value>)",
        },
        tint: {
          DEFAULT: "rgb(var(--tint) / <alpha-value>)",
          soft: "rgb(var(--tint-soft) / <alpha-value>)",
        },
        muted: "rgb(var(--muted) / <alpha-value>)",
        line: "rgb(var(--line) / <alpha-value>)",
      },
      fontFamily: {
        display: ["var(--font-sans)", "system-ui", "sans-serif"], // same family, bold uppercase (see globals.css)
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      fontSize: {
        // Fluid type scale — clamp(min, preferred, max)
        "display-xl": ["clamp(2.75rem, 7.5vw, 7.5rem)", { lineHeight: "0.95", letterSpacing: "-0.03em" }],
        "display-lg": ["clamp(2.25rem, 4.8vw, 4.5rem)", { lineHeight: "1", letterSpacing: "-0.02em" }],
        "display-md": ["clamp(1.75rem, 3.2vw, 3rem)", { lineHeight: "1.05", letterSpacing: "-0.015em" }],
        "display-sm": ["clamp(1.25rem, 2vw, 1.75rem)", { lineHeight: "1.2", letterSpacing: "-0.01em" }],
        eyebrow: ["0.75rem", { lineHeight: "1rem", letterSpacing: "0.1em" }],
      },
      borderRadius: {
        card: "0.5rem",
        panel: "1rem",
      },
      boxShadow: {
        soft: "0 0 0 1px rgb(0 0 0 / 0.08)",
        lift: "0 0 0 1px rgb(0 0 0 / 0.08), 0 24px 48px -24px rgb(0 0 0 / 0.3)",
      },
      maxWidth: {
        site: "84rem",
      },
      transitionTimingFunction: {
        "out-expo": "cubic-bezier(0.16, 1, 0.3, 1)",
      },
    },
  },
  plugins: [],
};
export default config;
