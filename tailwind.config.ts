import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        serif: ['var(--font-serif)'],
        display: ['var(--font-display)'],
        sans: ['var(--font-sans)'],
        mono: ['var(--font-mono)'],
        micro: ['var(--font-micro)'],
        doto: ['var(--font-doto)'],
      },
      colors: {
        canvas: 'var(--color-bg-canvas)',
        glass: 'var(--color-bg-glass)',
        surface: {
          1: 'var(--color-bg-surface-1)',
          2: 'var(--color-bg-surface-2)',
          3: 'var(--color-bg-surface-3)',
        },
        ink: {
          primary: 'var(--color-text-primary)',
          offwhite: 'var(--color-text-offwhite)',
          light: 'var(--color-text-light)',
          secondary: 'var(--color-text-secondary)',
          link: 'var(--color-text-link)',
          muted: 'var(--color-text-muted)',
          price: 'var(--color-text-price)',
          subtle: 'var(--color-text-subtle)',
          dim: 'var(--color-text-dim)',
          inverted: 'var(--color-text-inverted)',
          'inverted-hover': 'var(--color-text-inverted-hover)',
        },
        accent: {
          DEFAULT: 'var(--color-accent)',
        },
        icon: {
          muted: 'var(--color-icon-muted)',
        },
        border: {
          subtle: 'var(--color-border-subtle)',
          hairline: 'var(--color-border-hairline)',
        },
      },
      maxWidth: {
        container: 'var(--container-max-width)',
      },
      spacing: {
        'gutter-desktop': 'var(--gutter-desktop)',
        'gutter-mobile': 'var(--gutter-mobile)',
        'nav-desktop': 'var(--nav-height-desktop)',
        'nav-mobile': 'var(--nav-height-mobile)',
        'section-sm': 'var(--section-space-sm)',
        'section-md': 'var(--section-space-md)',
        'section-lg': 'var(--section-space-lg)',
        'section-xl': 'var(--section-space-xl)',
        'section-2xl': 'var(--section-space-2xl)',
        'section-3xl': 'var(--section-space-3xl)',
        'gap-14': 'var(--gap-14)',
        'gap-28': 'var(--gap-28)',
        'gap-36': 'var(--gap-36)',
        'gap-58': 'var(--gap-58)',
        'gap-60': 'var(--gap-60)',
        'gap-70': 'var(--gap-70)',
        'gap-104': 'var(--gap-104)',
      },
      borderRadius: {
        sm: 'var(--radius-sm)',
        md: 'var(--radius-md)',
        xl: 'var(--radius-xl)',
      },
      boxShadow: {
        'ambient-deep': 'var(--shadow-ambient-deep)',
      },
      backdropBlur: {
        'glass-sm': '35px',
        'glass-md': '36px',
        'glass-lg': '47px',
      },
      backgroundImage: {
        'fade-x': 'var(--gradient-fade-x)',
      },
      transitionTimingFunction: {
        framer: 'var(--ease-framer)',
        'framer-out': 'var(--ease-out-expo)',
      },
      transitionDuration: {
        400: '400ms',
      },
      zIndex: {
        'sticky-content': 'var(--z-sticky-content)',
        'hero-video': 'var(--z-hero-video)',
        'hero-text': 'var(--z-hero-text)',
        'floating-bar': 'var(--z-floating-bar)',
        navbar: 'var(--z-navbar)',
        cursor: 'var(--z-cursor)',
      },
    },
  },
  plugins: [],
};

export default config;
