export default {
  content: ["./index.html", "./src/**/*.{js,jsx}", "*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        primary: '#1a1a2e',
        secondary: '#16c784',
        accent: '#ff6b6b',
        dark: '#0f0f1e',
        light: '#f5f5f5',
      },
       gridTemplateColumns: {
        10: 'repeat(10, minmax(0, 1fr))',
      },
    },
  },
  plugins: [],
}
