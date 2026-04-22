/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["'Plus Jakarta Sans'", "sans-serif"],
        display: ["'Bricolage Grotesque'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      colors: {
        brand: {
          50:  "#EBF1FF",
          100: "#D6E4FF",
          200: "#ADCAFF",
          300: "#85AFFF",
          400: "#5C94FF",
          500: "#3379FF",
          600: "#0057FF",
          700: "#003CB3",
          800: "#002280",
          900: "#00104D",
        },
        accent: {
          DEFAULT: "#00D4AA",
          dark: "#00A884",
        },
      },
      borderRadius: {
        xl: "0.875rem",
        "2xl": "1.25rem",
        "3xl": "1.5rem",
      },
      keyframes: {
        marquee: {
          "0%":   { transform: "translateX(0)" },
          "100%": { transform: "translateX(-33.333%)" },
        },
        fadeUp: {
          "0%":   { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%":   { opacity: "0" },
          "100%": { opacity: "1" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
      },
      animation: {
        marquee:   "marquee 30s linear infinite",
        "fade-up": "fadeUp 0.5s ease forwards",
        "fade-in": "fadeIn 0.4s ease forwards",
        float:     "float 4s ease-in-out infinite",
      },
      boxShadow: {
        "brand-sm": "0 2px 12px rgba(0, 87, 255, 0.12)",
        "brand-md": "0 4px 24px rgba(0, 87, 255, 0.18)",
        "brand-lg": "0 8px 40px rgba(0, 87, 255, 0.22)",
      },
    },
  },
  plugins: [],
};
