/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}",
  ],
  theme: {
    extend: {
      colors: {
        'cyber-cyan': '#00f5ff',
        'cyber-purple': '#bf00ff',
        'cosmic-blue': '#0066ff',
        'neon-pink': '#ff00aa',
        'deep-space': '#050014',
        'midnight': '#0a0a1a',
      },
      animation: {
        'float-slow': 'float 8s ease-in-out infinite',
        'float-medium': 'float 6s ease-in-out infinite',
        'float-fast': 'float 4s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 3s ease-in-out infinite',
        'spin-slow': 'spin 15s linear infinite',
        'gradient-shift': 'gradientShift 8s ease infinite',
        'shimmer': 'shimmer 2s linear infinite',
        'tilt': 'tilt 10s infinite linear',
        'blob': 'blob 7s infinite',
        'fade-in-up': 'fadeInUp 0.8s ease-out forwards',
        'count-up': 'countUp 0.5s ease-out forwards',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0) rotate(0deg)' },
          '50%': { transform: 'translateY(-30px) rotate(5deg)' },
        },
        pulseGlow: {
          '0%, 100%': {
            boxShadow: '0 0 20px rgba(0, 245, 255, 0.3), 0 0 40px rgba(0, 245, 255, 0.1)',
            filter: 'brightness(1)',
          },
          '50%': {
            boxShadow: '0 0 40px rgba(0, 245, 255, 0.6), 0 0 80px rgba(0, 245, 255, 0.3)',
            filter: 'brightness(1.2)',
          },
        },
        gradientShift: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        shimmer: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100%)' },
        },
        tilt: {
          '0%, 50%, 100%': { transform: 'rotate(0deg)' },
          '25%': { transform: 'rotate(1deg)' },
          '75%': { transform: 'rotate(-1deg)' },
        },
        blob: {
          '0%': { transform: 'translate(0px, 0px) scale(1)' },
          '33%': { transform: 'translate(30px, -50px) scale(1.1)' },
          '66%': { transform: 'translate(-20px, 20px) scale(0.9)' },
          '100%': { transform: 'translate(0px, 0px) scale(1)' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(40px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        countUp: {
          '0%': { opacity: '0', transform: 'translateY(20px) scale(0.8)' },
          '100%': { opacity: '1', transform: 'translateY(0) scale(1)' },
        },
      },
      backgroundImage: {
        'cyber-gradient': 'linear-gradient(135deg, #00f5ff 0%, #bf00ff 50%, #0066ff 100%)',
        'neon-gradient': 'linear-gradient(90deg, #00f5ff, #bf00ff, #ff00aa, #00f5ff)',
        'radial-glow': 'radial-gradient(circle at center, rgba(0, 245, 255, 0.15) 0%, transparent 70%)',
        'mesh-gradient': 'radial-gradient(at 40% 20%, hsla(180, 100%, 50%, 0.3) 0px, transparent 50%), radial-gradient(at 80% 0%, hsla(280, 100%, 50%, 0.2) 0px, transparent 50%), radial-gradient(at 0% 50%, hsla(210, 100%, 50%, 0.2) 0px, transparent 50%)',
      },
      boxShadow: {
        'cyber': '0 0 40px rgba(0, 245, 255, 0.4), 0 0 80px rgba(0, 245, 255, 0.2)',
        'neon-pink': '0 0 40px rgba(255, 0, 170, 0.4)',
        'neon-purple': '0 0 40px rgba(191, 0, 255, 0.4)',
        'glass': '0 8px 32px rgba(0, 0, 0, 0.3), inset 0 0 0 1px rgba(255, 255, 255, 0.1)',
        'glass-hover': '0 12px 48px rgba(0, 245, 255, 0.2), inset 0 0 0 1px rgba(0, 245, 255, 0.3)',
      },
      backdropBlur: {
        'xs': '2px',
        '3xl': '64px',
      },
      perspective: {
        '1000': '1000px',
        '2000': '2000px',
      },
    },
  },
  plugins: [],
}
