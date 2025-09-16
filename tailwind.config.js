/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(220 13.2% 99%)',
        accent: 'hsl(10 89.8% 50%)',
        border: 'hsl(220 13.2% 90%)',
        primary: 'hsl(220 89.8% 50%)',
        surface: 'hsl(220 9.6% 95%)',
      },
      borderRadius: {
        'lg': '12px',
        'md': '8px', 
        'sm': '4px',
      },
      boxShadow: {
        'card': '0 4px 6px -1px hsla(0,0%,0%,0.1), 0 2px 4px -2px hsla(0,0%,0%,0.1)',
      },
      spacing: {
        'lg': '24px',
        'md': '16px',
        'sm': '8px',
      },
      animation: {
        'fade-in': 'fadeIn 200ms cubic-bezier(0.2, 0.0, 0.2, 1.0)',
        'slide-up': 'slideUp 300ms cubic-bezier(0.2, 0.0, 0.2, 1.0)',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}