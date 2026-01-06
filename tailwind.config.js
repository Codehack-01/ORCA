/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./public"
  ],
  theme: {
    extend: {
      colors: {
        'primaryColor': '#A6CDF4',
        'secondaryColor': '#EFF0F4',
        'yellowbg': '#F4EB83',
        'OrangeBg': '#F2C53B'
      },
      boxShadow: {
        'hover-custom': '2px 2px 0px 0px rgba(0, 0, 0, 1)',
      },
      translate: {
        'custom': '2px',
      },
      fontFamily: {
        inter: ['Inter', 'sans-serif'],
        comic: ['Comic Neue', 'sans-serif'],
        Myfont: ['thisCafe', 'sans-serif'],
        Panton: ['PantonRust', 'sans-serif'],
        Script: ['ScriptText', 'sans-serif'],
        glitch: ['Glitch', 'sans-serif'],
        glitchy: ['Glitchy', 'sans-serif'],
        

      },
      
    },
  },
  variants: {
    extend: {
      boxShadow: ['hover'],
      translate: ['hover'],
      transform: ['hover'],
    },
  },
  plugins: [],
}

