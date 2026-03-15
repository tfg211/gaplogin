import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#020617",
        card: "#0f172a",
        border: "rgb(30 41 59)",
      },
      boxShadow: {
        "glow-blue": "0 0 20px rgba(59, 130, 246, 0.15)",
        "glow-blue-focus": "0 0 0 2px rgba(59, 130, 246, 0.4)",
      },
    },
  },
  plugins: [],
};

export default config;
