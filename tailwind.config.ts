import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#E8630C",
          dark: "#C24F06",
          tint: "#FDEFE3",
        },
        cream: "#FBF7F2",
        beige: "#F3EADD",
        charcoal: "#23201C",
        ink: "#4A443D",
        mist: "#8B857D",
        line: "#EAE3D9",
      },
      fontFamily: {
        display: ['"Playfair Display"', "Georgia", "serif"],
        sans: ["Poppins", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 20px 45px -22px rgba(35, 32, 28, 0.14)",
        card: "0 12px 32px -14px rgba(35, 32, 28, 0.18)",
        float: "0 28px 64px -18px rgba(35, 32, 28, 0.26)",
      },
      maxWidth: {
        page: "80rem",
      },
    },
  },
  plugins: [],
} satisfies Config;
