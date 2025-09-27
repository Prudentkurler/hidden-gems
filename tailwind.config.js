/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: [
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './app/**/*.{ts,tsx}',
    './src/**/*.{ts,tsx}',
  ],
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        // HiddenGems Design System Colors
        primary: {
          DEFAULT: "#2E8B57", // Field Green
          foreground: "#FFFFFF",
        },
        accent: {
          DEFAULT: "#1F6FEB", // Deep Trust Blue
          foreground: "#FFFFFF",
        },
        destructive: {
          DEFAULT: "#E02424", // Error Red
          foreground: "#FFFFFF",
        },
        success: {
          DEFAULT: "#10B981", // Success Green
          foreground: "#FFFFFF",
        },
        warning: {
          DEFAULT: "#FFB020", // Accent Warm
          foreground: "#0F1724",
        },
        background: "#FFFFFF",
        foreground: "#0F1724", // Charcoal
        card: {
          DEFAULT: "#FFFFFF",
          foreground: "#0F1724",
        },
        popover: {
          DEFAULT: "#FFFFFF",
          foreground: "#0F1724",
        },
        secondary: {
          DEFAULT: "#F5F7FA", // Soft Gray
          foreground: "#0F1724",
        },
        muted: {
          DEFAULT: "#F5F7FA",
          foreground: "#6B7280",
        },
        border: "#E5E7EB",
        input: "#E5E7EB",
        ring: "#2E8B57",
        // Custom semantic colors
        fieldGreen: "#2E8B57",
        trustBlue: "#1F6FEB",
        charcoal: "#0F1724",
        softGray: "#F5F7FA",
        accentWarm: "#FFB020",
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      fontFamily: {
        'poppins': ['Poppins', 'sans-serif'],
        'inter': ['Inter', 'sans-serif'],
      },
      fontSize: {
        'headline-desktop': '48px',
        'headline-tablet': '40px',
        'headline-mobile': '32px',
        'subhead-desktop': '24px',
        'subhead-tablet': '20px',
        'subhead-mobile': '18px',
      },
      lineHeight: {
        'body': '1.4',
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
      },
      keyframes: {
        "accordion-down": {
          from: { height: 0 },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: 0 },
        },
        "fade-in": {
          from: { opacity: 0, transform: "translateY(10px)" },
          to: { opacity: 1, transform: "translateY(0)" },
        },
        "slide-in": {
          from: { transform: "translateX(-100%)" },
          to: { transform: "translateX(0)" },
        },
        "count-up": {
          from: { transform: "translateY(20px)", opacity: 0 },
          to: { transform: "translateY(0)", opacity: 1 },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "fade-in": "fade-in 0.5s ease-out",
        "slide-in": "slide-in 0.3s ease-out",
        "count-up": "count-up 0.8s ease-out",
      },
      boxShadow: {
        'soft': '0 4px 12px rgba(0, 0, 0, 0.05)',
        'card': '0 2px 8px rgba(0, 0, 0, 0.08)',
      },
    },
  },
  plugins: [
    require("@tailwindcss/forms"),
    require("@tailwindcss/typography"),
  ],
}