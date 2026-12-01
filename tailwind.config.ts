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
        cream: {
          DEFAULT: "rgb(var(--cream) / <alpha-value>)",
          deep: "rgb(var(--cream-deep) / <alpha-value>)",
        },
        espresso: {
          DEFAULT: "rgb(var(--espresso) / <alpha-value>)",
          soft: "rgb(var(--espresso-soft) / <alpha-value>)",
        },
        caramel: {
          DEFAULT: "rgb(var(--caramel) / <alpha-value>)",
          ink: "rgb(var(--caramel-ink) / <alpha-value>)",
        },
        sage: {
          DEFAULT: "rgb(var(--sage) / <alpha-value>)",
          soft: "rgb(var(--sage-soft) / <alpha-value>)",
        },
        muted: "rgb(var(--muted) / <alpha-value>)",
        line: "rgb(var(--line) / <alpha-value>)",
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      fontSize: {
        // Fluid type scale — clamp(min, preferred, max)
        "display-xl": ["clamp(3.25rem, 9vw, 9.5rem)", { lineHeight: "0.92", letterSpacing: "-0.035em" }],
        "display-lg": ["clamp(2.5rem, 6vw, 5.5rem)", { lineHeight: "0.98", letterSpacing: "-0.03em" }],
        "display-md": ["clamp(2rem, 4vw, 3.5rem)", { lineHeight: "1.02", letterSpacing: "-0.025em" }],
        "display-sm": ["clamp(1.5rem, 2.4vw, 2.25rem)", { lineHeight: "1.1", letterSpacing: "-0.02em" }],
        eyebrow: ["0.75rem", { lineHeight: "1", letterSpacing: "0.22em" }],
      },
      borderRadius: {
        card: "1.25rem",
        panel: "1.75rem",
      },
      boxShadow: {
        soft: "0 1px 2px rgb(43 29 20 / 0.04), 0 8px 24px -8px rgb(43 29 20 / 0.12)",
        lift: "0 2px 4px rgb(43 29 20 / 0.05), 0 24px 48px -16px rgb(43 29 20 / 0.28)",
      },
      maxWidth: {
        site: "88rem",
      },
      transitionTimingFunction: {
        "out-expo": "cubic-bezier(0.16, 1, 0.3, 1)",
      },
    },
  },
  plugins: [],
};
export default config;
