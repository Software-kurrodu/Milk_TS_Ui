/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx,html}",
  ],
  darkMode: 'media',
  theme: {
    extend: {},
    screens: {
    'xs': { max: '599px' },       // base
      'sm': { min: '600px',max: '767px' },      // medium tablets / small laptops
      'md': { min: '768px',max: '991px' }, 
      'lg': { min: '992px',max: '1280px' },  
      'xl': { min:'1281px' },  
    },
  },
  plugins: [],
}