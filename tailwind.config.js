/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ['class'],
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
  	extend: {
  		fontFamily: {
  			pixel: ['VT323', 'monospace'],
  			sans: ['Inter', 'sans-serif'],
  		},
  		colors: {
  			'retro-blue': '#000080',
  			'retro-gray': '#C0C0C0',
  			'neon-green': '#39FF14',
  			'neon-pink': '#FF00FF',
  			background: 'hsl(var(--background))',
  			foreground: 'hsl(var(--foreground))',
  			border: 'hsl(var(--border))',
  			primary: {
  				DEFAULT: 'hsl(var(--primary))',
  				foreground: 'hsl(var(--primary-foreground))'
  			}
  		},
  		keyframes: {
  			blink: {
  				'0%, 100%': { opacity: 1 },
  				'50%': { opacity: 0 }
  			}
  		},
  		animation: {
  			blink: 'blink 1s step-end infinite'
  		}
  	}
  },
  plugins: [require("tailwindcss-animate")]
}