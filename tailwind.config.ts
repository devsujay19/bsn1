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
        background: {
          DEFAULT: "#050505",
          alt: "#090909",
          card: "#101010",
          secondary: "#151515",
          surface: "#1C1C1C",
          elevated: "#232323",
        },
        gold: {
          50: "#FCF8EC",
          100: "#F7EFCF",
          200: "#F0DF9F",
          300: "#E8CF6F",
          400: "#F5D477",
          500: "#D4AF37", // Primary gold
          600: "#B8860B", // Dark gold
          700: "#8C6508",
          800: "#5E4305",
          900: "#3D2B00",
        },
        silver: {
          100: "#FFFFFF",
          200: "#EFEFEF",
          300: "#D8D8D8",
          400: "#BFBFBF",
          500: "#A6A6A6",
          600: "#7A7A7A",
        },
        bull: {
          DEFAULT: "#16C784",
          glow: "rgba(22, 199, 132, 0.2)",
          dark: "#0F8557",
        },
        bear: {
          DEFAULT: "#EA3943",
          glow: "rgba(234, 57, 67, 0.2)",
          dark: "#9E232B",
        },
        muted: {
          DEFAULT: "#777777",
          foreground: "#B5B5B5",
        },
      },
      fontFamily: {
        sans: ["Inter", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "Roboto", "Helvetica Neue", "sans-serif"],
        display: ["Cinzel", "Cinzel Decorative", "Trajan Pro", "Georgia", "Cambria", "serif"],
        mono: ["JetBrains Mono", "SFMono-Regular", "Menlo", "Monaco", "Consolas", "Courier New", "monospace"],
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #F5D477 0%, #D4AF37 50%, #B8860B 100%)',
        'silver-gradient': 'linear-gradient(135deg, #FFFFFF 0%, #D8D8D8 50%, #A6A6A6 100%)',
        'dark-gradient': 'linear-gradient(180deg, rgba(16,16,16,0.95) 0%, rgba(9,9,9,0.98) 100%)',
        'radial-gold': 'radial-gradient(circle at 50% 0%, rgba(212, 175, 55, 0.15) 0%, transparent 70%)',
      },
      boxShadow: {
        'gold-glow': '0 0 25px -5px rgba(212, 175, 55, 0.35)',
        'gold-subtle': '0 0 15px -3px rgba(212, 175, 55, 0.15)',
        'bull-glow': '0 0 20px -4px rgba(22, 199, 132, 0.35)',
        'bear-glow': '0 0 20px -4px rgba(234, 57, 67, 0.35)',
        'terminal': '0 8px 32px 0 rgba(0, 0, 0, 0.75)',
      },
      animation: {
        'pulse-subtle': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'shimmer': 'shimmer 2.5s infinite linear',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
    },
  },
  plugins: [],
};
export default config;
