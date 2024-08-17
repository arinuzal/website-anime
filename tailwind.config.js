/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
          'linear-gradient': 'linear-gradient(to right, #0044cc, #003366)', // biru langit dan biru gelap
      },
    },
    colors: {
      color: {
        primary: '#eeeeee',
        primary2: '#9ca3af',
        accent: '#0044cc',
        accent2: '#facc15',
        secondary: '#273444',
        tersier: "#0f172a",
        dark: '#030712',
        maroon: '#800000',
        aqua: '#00FFFF',
      }
    }
  },
  plugins: [],
};


