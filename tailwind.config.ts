import type { Config } from "tailwindcss";

export default {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#07111f",
        panel: "#0d1b2d",
        electric: "#35a7ff",
        coral: "#ff5a5f"
      },
      boxShadow: {
        glow: "0 20px 60px rgba(0,0,0,.35)"
      }
    }
  },
  plugins: []
} satisfies Config;
