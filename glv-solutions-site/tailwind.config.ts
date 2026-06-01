import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        glvBlue: "#0A2E6E",
        glvNavy: "#071B3D",
        glvRed: "#B91C1C",
      },
      boxShadow: {
        soft: "0 20px 60px rgba(7, 27, 61, 0.12)",
      },
    },
  },
  plugins: [],
};
export default config;
