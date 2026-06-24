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
        mist: "#928E86",
        forest: {
          DEFAULT: "#2A5F3C",
          50: "#E8F2EC",
          100: "#D4E8DB",
          200: "#B5D4BF",
          700: "#1E4A2D",
        },
        honey: {
          DEFAULT: "#C17C2B",
          50: "#FDF3E7",
        },
        steel: {
          DEFAULT: "#4A7FB5",
          50: "#EDF3FA",
          100: "#CFDDF0",
        },
      },
    },
  },
  plugins: [],
};
export default config;
