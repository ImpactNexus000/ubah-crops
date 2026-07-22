import type { Config } from 'tailwindcss';

/**
 * Design tokens from UbahCrops_Audit_BrandDirection.md.
 *
 * Usage ratio rule: forest green is the dominant structural colour (nav,
 * headings, dark sections). Ochre is reserved strictly for action — buttons,
 * links, key numbers. It must never fill a large area, or the "premium, not
 * loud" effect breaks.
 */
const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './data/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          DEFAULT: '#14371F',
          // Tints/shades for hover states and section backgrounds only —
          // the DEFAULT is the brand value.
          50: '#F2F6F3',
          100: '#DDE7E0',
          700: '#1B4A2A',
          800: '#173F23',
          900: '#0D2314',
        },
        ochre: {
          DEFAULT: '#B8722F',
          // Hover/active only. Do not use these as fill colours for sections.
          600: '#A46428',
          700: '#8A5321',
        },
        cream: {
          DEFAULT: '#FAF7F1',
          200: '#F1EBE0',
          300: '#E4DACA',
        },
        charcoal: {
          DEFAULT: '#22221E',
          600: '#55554E',
          400: '#8A8A81',
        },
      },
      fontFamily: {
        heading: ['var(--font-heading)', 'Fraunces', 'Georgia', 'serif'],
        body: ['var(--font-body)', 'Inter', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        // Generous body base (17-18px) per the brand direction.
        base: ['1.0625rem', { lineHeight: '1.65' }],
        lg: ['1.1875rem', { lineHeight: '1.6' }],
      },
      borderRadius: {
        card: '10px',
      },
      boxShadow: {
        card: '0 1px 2px rgba(34, 34, 30, 0.04), 0 8px 24px -12px rgba(20, 55, 31, 0.18)',
        'card-hover':
          '0 2px 4px rgba(34, 34, 30, 0.06), 0 16px 36px -14px rgba(20, 55, 31, 0.26)',
      },
      maxWidth: {
        prose: '68ch',
      },
      keyframes: {
        'fade-up': {
          from: { opacity: '0', transform: 'translateY(12px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.6s ease-out both',
      },
    },
  },
  plugins: [],
};

export default config;
