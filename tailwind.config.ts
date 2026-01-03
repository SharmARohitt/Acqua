import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-sans)', 'ui-sans-serif', 'system-ui', 'Segoe UI', 'Roboto', 'Helvetica', 'Arial', 'sans-serif'],
        display: ['var(--font-display)', 'var(--font-sans)', 'ui-sans-serif', 'system-ui', 'Segoe UI', 'Roboto', 'Helvetica', 'Arial', 'sans-serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'Liberation Mono', 'Courier New', 'monospace'],
      },
      colors: {
        'ocean-deep': '#031A2B',
        'aqua-cyan': '#00E5FF',
        'emerald-green': '#00C896',
        'soft-white': '#EAFBFF',
        'dark-graphite': '#0A0F14',
      },
      boxShadow: {
        'glass': '0 10px 50px rgba(0,0,0,0.45)',
        'glow-cyan': '0 0 0 1px rgba(0,229,255,0.18), 0 10px 40px rgba(0,229,255,0.10), 0 0 60px rgba(0,229,255,0.12)',
        'glow-emerald': '0 0 0 1px rgba(0,200,150,0.18), 0 10px 40px rgba(0,200,150,0.10), 0 0 60px rgba(0,200,150,0.12)',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        'mesh-ocean': 'radial-gradient(1200px 600px at 20% 0%, rgba(0,229,255,0.18), transparent 60%), radial-gradient(900px 500px at 90% 20%, rgba(0,200,150,0.16), transparent 55%), radial-gradient(900px 700px at 40% 120%, rgba(3,26,43,0.9), transparent 60%)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'bubble': 'bubble 8s ease-in-out infinite',
        'wave': 'wave 20s linear infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'drift': 'drift 18s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        bubble: {
          '0%': { transform: 'translateY(0) scale(1)', opacity: '0.7' },
          '50%': { transform: 'translateY(-100px) scale(1.2)', opacity: '1' },
          '100%': { transform: 'translateY(-200px) scale(0.8)', opacity: '0' },
        },
        wave: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 5px rgba(0, 229, 255, 0.5)' },
          '100%': { boxShadow: '0 0 20px rgba(0, 229, 255, 0.8), 0 0 30px rgba(0, 229, 255, 0.4)' },
        },
        drift: {
          '0%': { transform: 'translate3d(0px, 0px, 0px)' },
          '50%': { transform: 'translate3d(-28px, 22px, 0px)' },
          '100%': { transform: 'translate3d(0px, 0px, 0px)' },
        },
      },
    },
  },
  plugins: [],
}
export default config

