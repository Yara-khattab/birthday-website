/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        plum: '#7a1240',
        rose: '#c2185b',
        pinkbrand: '#f48fb1',
        lightpink: '#fbd7e4',
        palepink: '#fff0f5',
        cream: '#fffcf9'
      },
      fontFamily: {
        changa: ['Changa', 'sans-serif'],
        tajawal: ['Tajawal', 'sans-serif'],
        poppins: ['Poppins', 'sans-serif'],
        serifvoice: ['"Playfair Display"', 'serif']
      },
      keyframes: {
        floatUp: {
          '0%': { transform: 'translateY(0) translateX(0) rotate(0deg)' },
          '50%': { transform: 'translateY(-55vh) translateX(30px) rotate(6deg)' },
          '100%': { transform: 'translateY(-115vh) translateX(-20px) rotate(-4deg)' }
        },
        pop: {
          from: { transform: 'scale(.85)', opacity: 0 },
          to: { transform: 'scale(1)', opacity: 1 }
        }
      },
      animation: {
        floatUp: 'floatUp linear infinite',
        pop: 'pop .5s ease'
      }
    }
  },
  plugins: []
}
