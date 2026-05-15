/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#4F46E5",
        secondary: "#64748B",
        heading: "#1E293B",
        background: "#F3F4F6",
        card: "#FFFFFF",
        success: "#22C55E",
        danger: "#EF4444",
        border: "#E5E7EB",
      }
    },
  },
  plugins: [],
}
