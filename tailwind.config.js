/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: {
          bg: "#0F172A",
          surface: "#111827",
          card: "#1F2937",
          purple: "#6366F1",
          blue: "#4F46E5",
          cyan: "#06B6D4",
          success: "#22C55E",
          light: "#F8FAFC",
          muted: "#94A3B8",
        }
      },
      spacing: {
        'section': '64px',
        'subsection': '48px',
        'element': '32px',
        'inner': '24px',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out',
        'slide-up': 'slideUp 0.5s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        }
      }
    },
  },
  plugins: [],
}