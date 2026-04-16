import type { Config } from "tailwindcss";

const config: Config = {
  future: {
    hoverOnlyWhenSupported: true,
  },
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#ffffff",
        foreground: "#1d1d1f",
        surface: "#f5f5f7",
        /* Apple's exact accent blue */
        primary: "#0071e3",
        "primary-hover": "#0077ed",
        /* Anxiety category colors — monochrome */
        knowledge:   "#1d1d1f",
        skill:       "#1d1d1f",
        experience:  "#1d1d1f",
        environment: "#1d1d1f",
        /* Apple text palette */
        apple: {
          text:    "#1d1d1f",
          sub:     "#6e6e73",
          caption: "#86868b",
          bg:      "#ffffff",
          "bg-alt":"#f5f5f7",
          blue:    "#0071e3",
          dark:    "#1d1d1f",
        },
      },
      fontFamily: {
        sans: [
          "-apple-system",
          "BlinkMacSystemFont",
          '"SF Pro Text"',
          '"SF Pro Display"',
          '"Helvetica Neue"',
          "Arial",
          "sans-serif",
        ],
      },
      borderRadius: {
        /* Apple's card radius */
        card: "18px",
        /* Apple's pill button radius */
        pill: "980px",
      },
      boxShadow: {
        /* Apple barely uses shadows — only for modals/overlays */
        "apple-modal": "0 20px 60px rgba(0,0,0,0.3)",
        "apple-card":  "0 4px 16px rgba(0,0,0,0.08)",
      },
      fontSize: {
        /* Apple's body */
        body: ["17px", { lineHeight: "1.47", letterSpacing: "-0.022em" }],
        /* Apple's callout */
        callout: ["16px", { lineHeight: "1.5", letterSpacing: "-0.018em" }],
        /* Apple's footnote */
        footnote: ["13px", { lineHeight: "1.38", letterSpacing: "-0.008em" }],
        /* Apple's caption */
        caption2: ["11px", { lineHeight: "1.45", letterSpacing: "0.06em" }],
      },
    },
  },
  plugins: [],
};
export default config;
