import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['IBM Plex Sans', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'page-title': ['1.75rem', { lineHeight: '1.2', fontWeight: '600' }],
        'section-heading': ['1rem', { lineHeight: '1.25', fontWeight: '600' }],
        'card-label': ['0.8125rem', { lineHeight: '1.3', fontWeight: '500' }],
        'body': ['0.875rem', { lineHeight: '1.45', fontWeight: '400' }],
        'body-sm': ['0.8125rem', { lineHeight: '1.4', fontWeight: '400' }],
        'meta': ['0.75rem', { lineHeight: '1.35', fontWeight: '400' }],
        'kpi': ['2.5rem', { lineHeight: '1', fontWeight: '700' }],
        'kpi-suffix': ['1rem', { lineHeight: '1', fontWeight: '400' }],
      },
      colors: {
        bl: {
          slate: '#4A5A5E',
          'slate-dark': '#3D4A4E',
          'slate-light': '#5A6A6E',
          cream: '#F5F5F0',
          gold: '#E9B949',
          'gold-hover': '#d4a73e',
          green: '#6AAF6A',
          blue: '#6A9EC9',
          pink: '#C97A9E',
        },
        risk: {
          high: '#DC2626',
          'high-bg': '#FEF2F2',
          'high-border': '#FECACA',
          medium: '#D97706',
          'medium-bg': '#FFFBEB',
          'medium-border': '#FDE68A',
          low: '#059669',
          'low-bg': '#ECFDF5',
          'low-border': '#A7F3D0',
        },
      },
      spacing: {
        '4.5': '1.125rem',
        '5.5': '1.375rem',
        '7': '1.75rem',
      },
      borderRadius: {
        'card': '0.375rem',
      },
      boxShadow: {
        'card': '0 1px 2px 0 rgb(0 0 0 / 0.03)',
        'card-hover': '0 2px 4px 0 rgb(0 0 0 / 0.05)',
      },
    },
  },
  plugins: [],
};

export default config;
