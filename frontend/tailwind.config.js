/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#0F172A", // Deep Navy
        secondary: "#1E293B", // Slate
        accent: "#8b5cf6", // Purple (Vibrant Accent)
      },
      keyframes: {
        scan: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(100vh)' } // roughly will be constrained by parent
        }
      },
      animation: {
        scan: 'scan 3s ease-in-out infinite'
      }
    },
  },
  plugins: [],
}
