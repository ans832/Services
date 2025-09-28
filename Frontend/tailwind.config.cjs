/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}", // <- Important: tells Tailwind where to look for classes
  ],
  theme: {
    extend: {
      colors: {
        background: '#f8fafc', // Example background
        foreground: '#1f2937', // Example text color
        primary: '#3b82f6',
        'primary-foreground': '#ffffff',
        muted: '#6b7280',
        card: '#ffffff',
        'card-foreground': '#111827',
        accent: '#fbbf24',
      },
    },
  },
  plugins: [],
}
