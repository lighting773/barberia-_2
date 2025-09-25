module.exports = {
  content: ["./pages/*.{html,js}", "./index.html", "./js/*.js"],
  theme: {
    extend: {
      colors: {
        // Primary Colors
        primary: {
          DEFAULT: "#2C3E50", // slate-800
          50: "#F8FAFC", // slate-50
          100: "#F1F5F9", // slate-100
          200: "#E2E8F0", // slate-200
          300: "#CBD5E1", // slate-300
          400: "#94A3B8", // slate-400
          500: "#64748B", // slate-500
          600: "#475569", // slate-600
          700: "#334155", // slate-700
          800: "#2C3E50", // slate-800
          900: "#1E293B", // slate-900
        },
        // Secondary Colors
        secondary: {
          DEFAULT: "#B8860B", // yellow-700
          50: "#FEFCE8", // yellow-50
          100: "#FEF3C7", // yellow-100
          200: "#FDE68A", // yellow-200
          300: "#FCD34D", // yellow-300
          400: "#FBBF24", // yellow-400
          500: "#F59E0B", // yellow-500
          600: "#D97706", // yellow-600
          700: "#B8860B", // yellow-700
          800: "#92400E", // yellow-800
          900: "#78350F", // yellow-900
        },
        // Accent Colors
        accent: {
          DEFAULT: "#D4A574", // amber-400
          50: "#FFFBEB", // amber-50
          100: "#FEF3C7", // amber-100
          200: "#FDE68A", // amber-200
          300: "#FCD34D", // amber-300
          400: "#D4A574", // amber-400
          500: "#F59E0B", // amber-500
          600: "#D97706", // amber-600
          700: "#B45309", // amber-700
          800: "#92400E", // amber-800
          900: "#78350F", // amber-900
        },
        // Background Colors
        background: "#FAFAFA", // gray-50
        surface: "#FFFFFF", // white
        // Text Colors
        text: {
          primary: "#2C3E50", // slate-800
          secondary: "#6C757D", // gray-500
        },
        // Status Colors
        success: {
          DEFAULT: "#28A745", // green-600
          50: "#F0FDF4", // green-50
          100: "#DCFCE7", // green-100
          500: "#22C55E", // green-500
          600: "#28A745", // green-600
          700: "#15803D", // green-700
        },
        warning: {
          DEFAULT: "#FFC107", // yellow-400
          50: "#FEFCE8", // yellow-50
          100: "#FEF3C7", // yellow-100
          400: "#FFC107", // yellow-400
          500: "#EAB308", // yellow-500
          600: "#CA8A04", // yellow-600
        },
        error: {
          DEFAULT: "#DC3545", // red-600
          50: "#FEF2F2", // red-50
          100: "#FEE2E2", // red-100
          500: "#EF4444", // red-500
          600: "#DC3545", // red-600
          700: "#B91C1C", // red-700
        },
        // Border Colors
        border: {
          DEFAULT: "#E9ECEF", // gray-200
          active: "#B8860B", // yellow-700
        },
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        accent: ['Playfair Display', 'serif'],
      },
      fontWeight: {
        normal: '400',
        medium: '500',
        semibold: '600',
        bold: '700',
      },
      borderRadius: {
        'md': '6px',
      },
      boxShadow: {
        'subtle': '0 2px 8px rgba(44, 62, 80, 0.08)',
      },
      transitionDuration: {
        '200': '200ms',
        '300': '300ms',
        '400': '400ms',
      },
      transitionTimingFunction: {
        'out': 'ease-out',
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
      },
    },
  },
  plugins: [],
}