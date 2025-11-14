module.exports = {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        accent: {
          50: '#eefbf7',
          100: '#d6f4ea',
          500: '#10b981'
        },
        primary: {
          500: '#7c3aed'
        }
      }
    },
  },
  plugins: [],
}
