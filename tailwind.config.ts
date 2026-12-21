import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: "#0F172A",
        engineering: "#2563EB",
        amber: "#F59E0B",
        emerald: "#10B981",
      },
    },
  },
  plugins: [],
};

export default config;
