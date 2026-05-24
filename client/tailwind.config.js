/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,jsx}",
    "./src/components/**/*.{js,jsx}",
    "./src/hooks/**/*.{js,jsx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#101418",
        panel: "#171c22",
        line: "#2a323c",
        signal: "#2dd4bf",
        amber: "#f59e0b"
      }
    }
  },
  plugins: []
};
