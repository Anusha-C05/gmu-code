module.exports = {
  content: ["./pages/*.{html,js}", "./index.html", "./js/*.js"],
  theme: {
    extend: {
      colors: {
        // Primary Colors - University Heritage
        primary: {
          DEFAULT: "#722F37", // maroon-800
          50: "#FDF2F3", // maroon-50
          100: "#FCE7E8", // maroon-100
          200: "#F8D0D2", // maroon-200
          300: "#F2A8AC", // maroon-300
          400: "#E87983", // maroon-400
          500: "#D94A5A", // maroon-500
          600: "#B83441", // maroon-600
          700: "#962B35", // maroon-700
          800: "#722F37", // maroon-800
          900: "#5C2529", // maroon-900
        },
        // Secondary Colors - Achievement & Optimism
        secondary: {
          DEFAULT: "#F4D03F", // yellow-400
          50: "#FEFCF0", // yellow-50
          100: "#FEF9E1", // yellow-100
          200: "#FDF2C3", // yellow-200
          300: "#FCE896", // yellow-300
          400: "#F4D03F", // yellow-400
          500: "#EAB308", // yellow-500
          600: "#CA8A04", // yellow-600
          700: "#A16207", // yellow-700
          800: "#854D0E", // yellow-800
          900: "#713F12", // yellow-900
        },
        // Accent Colors - Highlights & Progress
        accent: {
          DEFAULT: "#E8B547", // amber-400
          50: "#FFFBEB", // amber-50
          100: "#FEF3C7", // amber-100
          200: "#FDE68A", // amber-200
          300: "#FCD34D", // amber-300
          400: "#E8B547", // amber-400
          500: "#F59E0B", // amber-500
          600: "#D97706", // amber-600
          700: "#B45309", // amber-700
          800: "#92400E", // amber-800
          900: "#78350F", // amber-900
        },
        // Background & Surface Colors
        background: "#FFFFFF", // white
        surface: {
          DEFAULT: "#F8F9FA", // gray-50
          100: "#F1F3F4", // gray-100
          200: "#E9ECEF", // gray-200
        },
        // Text Colors
        text: {
          primary: "#2C3E50", // slate-700
          secondary: "#6C757D", // gray-600
          muted: "#ADB5BD", // gray-400
        },
        // Status Colors
        success: {
          DEFAULT: "#28A745", // green-600
          50: "#F0FDF4", // green-50
          100: "#DCFCE7", // green-100
          500: "#22C55E", // green-500
        },
        warning: {
          DEFAULT: "#FFC107", // yellow-500
          50: "#FFFBEB", // yellow-50
          100: "#FEF3C7", // yellow-100
          500: "#EAB308", // yellow-500
        },
        error: {
          DEFAULT: "#DC3545", // red-600
          50: "#FEF2F2", // red-50
          100: "#FEE2E2", // red-100
          500: "#EF4444", // red-500
        },
      },
      fontFamily: {
        'inter': ['Inter', 'sans-serif'],
        'source-sans': ['Source Sans Pro', 'sans-serif'],
        'jetbrains': ['JetBrains Mono', 'monospace'],
        'sans': ['Source Sans Pro', 'sans-serif'],
        'mono': ['JetBrains Mono', 'monospace'],
      },
      fontSize: {
        'hero': ['3.5rem', { lineHeight: '1.1', fontWeight: '700' }],
        'display': ['2.5rem', { lineHeight: '1.2', fontWeight: '600' }],
        'heading': ['2rem', { lineHeight: '1.3', fontWeight: '600' }],
        'subheading': ['1.5rem', { lineHeight: '1.4', fontWeight: '600' }],
        'body': ['1rem', { lineHeight: '1.6', fontWeight: '400' }],
        'small': ['0.875rem', { lineHeight: '1.5', fontWeight: '400' }],
      },
      boxShadow: {
        'custom': '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
        'custom-lg': '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
        'custom-xl': '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)',
        'button': '0 2px 4px -1px rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.06)',
        'button-hover': '0 4px 8px -2px rgb(0 0 0 / 0.15), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
      },
      transitionDuration: {
        '200': '200ms',
        '300': '300ms',
        '400': '400ms',
      },
      transitionTimingFunction: {
        'smooth': 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
      },
      borderRadius: {
        'xl': '0.75rem',
        '2xl': '1rem',
      },
      animation: {
        'fade-in': 'fadeIn 0.3s ease-in-out',
        'slide-up': 'slideUp 0.4s ease-out',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}