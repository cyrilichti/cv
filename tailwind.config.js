/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
        colors: {
          'blue-dark': '#1e2a5e',
          'cv-page': 'var(--cv-page)',
          'cv-paper': 'var(--cv-paper, #ffffff)',
          'cv-primary': 'var(--cv-primary)',
          'cv-secondary': 'var(--cv-secondary)',
          'cv-muted': 'var(--cv-muted)',
          'cv-accent': 'var(--cv-accent, #1e2a5e)',
          'cv-action-error': 'var(--cv-action-error, #b91c1c)',
          'cv-border': 'var(--cv-border, #d1d5db)',
          'cv-border-soft': 'var(--cv-border-soft)',
          'cv-chip': 'var(--cv-chip, #f3f4f6)',
          'cv-photo': 'var(--cv-photo)',
          'cv-bullet': 'var(--cv-bullet)',
        },
    },
  },
  plugins: [],
}
