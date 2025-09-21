/** @type {import('postcss').Config} */
const config = {
  plugins: {
    // This line is the critical change.
    // We are now telling PostCSS to use the new package.
    '@tailwindcss/postcss': {},
    'autoprefixer': {},
  },
};

export default config;
