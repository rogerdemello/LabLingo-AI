/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'sans': ['Space Grotesk', 'system-ui', 'sans-serif'],
        'serif': ['Crimson Pro', 'Georgia', 'serif'],
      },
      colors: {
        primary: {
          50: '#f5f7ff',
          100: '#ebeeff',
          200: '#d6ddff',
          300: '#b3bfff',
          400: '#8c9aff',
          500: '#6b7aff',
          600: '#4e5ff5',
          700: '#3d4ed9',
          800: '#3241ae',
          900: '#2d3a8a',
        },
        accent: {
          50: '#fef3f7',
          100: '#ffe7f1',
          200: '#ffd0e4',
          300: '#ffa8cd',
          400: '#ff70aa',
          500: '#f9488d',
          600: '#e7286a',
          700: '#ca1a53',
          800: '#a71945',
          900: '#8c1a3e',
        },
        neutral: {
          50: '#fafafa',
          100: '#f5f5f5',
          200: '#e5e5e5',
          300: '#d4d4d4',
          400: '#a3a3a3',
          500: '#737373',
          600: '#525252',
          700: '#404040',
          800: '#262626',
          900: '#171717',
        }
      },
      animation: {
        'gradient': 'gradient 25s ease infinite',
        'float': 'float 6s ease-in-out infinite',
        'slide-up': 'slide-up 0.6s ease-out',
      },
      keyframes: {
        gradient: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        'slide-up': {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        }
      },
      boxShadow: {
        'soft': '0 2px 15px -3px rgba(0, 0, 0, 0.07), 0 10px 20px -2px rgba(0, 0, 0, 0.04)',
        'medium': '0 10px 40px -10px rgba(0, 0, 0, 0.1)',
        'strong': '0 20px 60px -15px rgba(0, 0, 0, 0.15)',
      }
    },
  },
  plugins: [],
}
