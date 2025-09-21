/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#40BFFF", // Figma's main blue
        "primary-dark": "#3399CC",
        secondary: "#223263", // Dark navy text
        neutral: "#9098B1", // Lighter gray text
        hot: "#FF4858", // Red for "HOT" badge
        discount: "#FB7181", // Green discount badge in Figma is pinkish, using this instead
        background: "#F6F7F8", // Main page background color
      },
      fontFamily: {
        sans: ["Poppins", "sans-serif"], // A font that closely matches the Figma design
      },
      boxShadow: {
        DEFAULT: "0px 4px 12px rgba(144, 152, 177, 0.15)",
      },
    },
  },
  plugins: [],
};