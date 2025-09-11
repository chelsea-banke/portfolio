// tailwind.config.js

const defaultTheme = require('tailwindcss/defaultTheme');

module.exports = {
  content: [
    './src/**/*.{js,jsx,ts,tsx}',
    './index.html',
  ],
  theme: {
    extend: {
      fontFamily: {
        // This is where you replace the default sans font stack
        sans: ['Montserrat', ...defaultTheme.fontFamily.sans],
      },
      colors: {
        'app-gray': '#1E1E1E',
        'app-yellow': '#fff000',
        'app-light-gray': '#D9D9D9'
      },
    },
  },
  plugins: [],
};
