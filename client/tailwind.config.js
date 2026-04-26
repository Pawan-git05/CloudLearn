/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        paper: '#faf6ef',
        'paper-dark': '#f0e9d8',
        parchment: '#f5edda',
        cream: '#fffdf5',
        rule: '#c8d9e8',
        'rule-red': '#f4b8b0',
        ink: '#2c1810',
        'ink-light': '#5c4033',
        spine: '#7c5c3b',
        desk: '#a0714f',
        'desk-dark': '#7d5535',
        'cover-blue': '#2e4a7a',
        'cover-red': '#8b2635',
      },
      fontFamily: {
        handwritten: ['"Patrick Hand"', 'Caveat', 'cursive'],
        notebook: ['"Caveat"', '"Patrick Hand"', 'cursive'],
        body: ['"Lato"', 'sans-serif'],
      },
      backgroundImage: {
        'paper-lines': "repeating-linear-gradient(transparent, transparent 27px, rgba(200,217,232,0.65) 27px, rgba(200,217,232,0.65) 28px)",
      },
      boxShadow: {
        notebook: '0 4px 6px -1px rgba(0,0,0,0.2), 0 10px 40px -5px rgba(0,0,0,0.35), 0 25px 80px -10px rgba(0,0,0,0.25)',
        'page-right': '-4px 0 8px rgba(0,0,0,0.08), 6px 8px 20px rgba(0,0,0,0.12)',
        sticky: '2px 2px 5px rgba(0,0,0,0.12), 0 6px 12px rgba(0,0,0,0.08)',
      },
    },
  },
};

