import type { Config } from "tailwindcss";

const config: Config = {
  presets: [require("@redcity/ui/tailwind-preset")],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    // Shared class strings (styles.ts) live here too.
    "./src/lib/**/*.{js,ts,jsx,tsx}",
    "../../packages/ui/src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
      },
      fontFamily: {
        // The first font that has a letter draws it (see src/app/fonts.ts).
        gurmukhi: ["var(--font-gurmukhi)", "var(--font-body)", "sans-serif"],
        headline: ["var(--font-rupee)", "var(--font-headline)", "serif"],
      },
    },
  },
  plugins: [],
};
export default config;
