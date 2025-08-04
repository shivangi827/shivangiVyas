module.exports = {
  content: [
    './src/**/*.{js,ts,jsx,tsx,html,css,scss}', // <— this ensures Stencil files are included
  ],
  theme: {
    extend: {
      colors: {
        gold: '#FFD700',
      },
    },
  },
  plugins: [],
}
