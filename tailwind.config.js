/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx,html}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
  safelist: [
    { pattern: /sm:.*/ },
    { pattern: /md:.*/ },
    { pattern: /lg:.*/ },
    { pattern: /xl:.*/ },
    { pattern: /2xl:.*/ },
  ],
};
