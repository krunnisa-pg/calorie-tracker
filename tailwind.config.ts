import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      colors: {
        ground: "#F5F3EE",
        ink: "#1A1916",
        forest: "#2A5F3C",
        "forest-50": "#E8F2EC",
        "forest-200": "#B5D4BF",
        honey: "#C17C2B",
        "honey-50": "#FDF3E7",
        mist: "#928E86",
      },
    },
  },
  plugins: [],
};
export default config;
