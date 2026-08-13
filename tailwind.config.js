/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Sampled from the AppsLevel Framer project color styles
        background: '#ffffff',
        foreground: '#0b0c2b', // Neutral 06
        navy: '#0b0c2b',
        muted: '#66677d', // Neutral 05
        'muted-2': '#707075', // Neutral 04
        surface: '#fafbfa', // Neutral 02
        'surface-2': '#eef0f6',
        'surface-dark': '#0b0c2b',
        border: '#eeeeee', // Border Light
        'border-blue': '#e8e6fa', // Border Light Blue
        accent: '#1e55cd', // Primary 01
        'accent-2': '#5c77ff', // Primary 02
        'accent-dark': '#1746ad',
        'accent-soft': '#ebeeff', // Primary 04
        'accent-softer': '#f2f2ff', // Neutral 03
        success: '#1f9d57',
        'success-soft': '#e7f6ed',
        illus: '#6cd68c', // Illustration Green
      },
      fontFamily: {
        sans: [
          'Inter',
          '-apple-system',
          'BlinkMacSystemFont',
          'Segoe UI',
          'Roboto',
          'Helvetica',
          'Arial',
          'sans-serif',
        ],
      },
      fontSize: {
        xs: ['12px', { lineHeight: '18px' }],
        sm: ['14px', { lineHeight: '20px' }],
        md: ['16px', { lineHeight: '26px' }],
        lg: ['18px', { lineHeight: '28px' }],
        xl: ['24px', { lineHeight: '32px' }],
        '2xl': ['32px', { lineHeight: '38px' }],
        '3xl': ['44px', { lineHeight: '48px' }],
        '4xl': ['56px', { lineHeight: '58px' }],
        '5xl': ['72px', { lineHeight: '74px' }],
      },
      maxWidth: {
        container: '1240px',
      },
      borderRadius: {
        lg: '12px',
        xl: '16px',
        '2xl': '20px',
        '3xl': '28px',
        '4xl': '36px',
      },
      boxShadow: {
        card: '0 1px 2px rgba(11,12,43,0.04), 0 6px 20px rgba(11,12,43,0.04)',
        'card-lg': '0 4px 12px rgba(11,12,43,0.05), 0 24px 48px rgba(11,12,43,0.07)',
        nav: '0 6px 24px rgba(11,12,43,0.06)',
      },
    },
  },
  plugins: [],
}
