/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        void: "#0a0e14",
        panel: "#11161d",
        panel2: "#161c25",
        line: "#232b36",
        ink: "#e6edf3",
        muted: "#7d8894",
        red: "#ff5c5c",
        cyan: "#56d4dd",
      },
      fontFamily: {
        mono: ["'JetBrains Mono'", "ui-monospace", "monospace"],
        sans: ["'Inter'", "ui-sans-serif", "sans-serif"],
        display: ["'Sora'", "ui-sans-serif", "sans-serif"],
      },
    },
  },
  plugins: [],
}
