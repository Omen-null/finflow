/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Lustre-inspired warm neutral palette
        lustre: {
          bg:     '#F5F0EA',   // warm cream page background
          card:   '#FFFFFF',   // pure white card surface
          border: '#E8E2DA',   // soft warm border
          muted:  '#9B9289',   // muted text
          dark:   '#0F0E0D',   // near-black primary accent
          cream:  '#FBF9F6',   // warm off-white (input bg, dark active text)
          ink:    '#3A3630',   // dark body text
        },
        // Dark mode surfaces
        dark: {
          bg:     '#111111',
          card:   '#1A1A1A',
          border: 'rgba(255,255,255,0.08)',
          muted:  '#606060',
        }
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
      },
      boxShadow: {
        'card':  '0 1px 3px rgba(15,14,13,0.06), 0 4px 16px rgba(15,14,13,0.04)',
        'card-hover': '0 4px 24px rgba(15,14,13,0.10)',
        'sidebar-link': '0 4px 12px rgba(15,14,13,0.12)',
        'inner-sm': 'inset 0 1px 3px rgba(15,14,13,0.07)',
      },
      animation: {
        'fade-in': 'fadeIn 0.3s ease-out',
        'slide-up': 'slideUp 0.25s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(6px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
