import type { Config } from 'tailwindcss';

const config = {
    darkMode: ['class'],
    content: [
        './pages/**/*.{ts,tsx}',
        './components/**/*.{ts,tsx}',
        './app/**/*.{ts,tsx}',
        './src/**/*.{ts,tsx}',
    ],
    prefix: '',
    theme: {
        container: {
            center: true,
            padding: '2rem',
            screens: {
                '2xl': '1400px',
            },
        },
        extend: {
            colors: {
                border: 'hsl(var(--border))',
                input: 'hsl(var(--input))',
                ring: 'hsl(var(--ring))',
                background: 'var(--background)',
                foreground: 'var(--foreground)',
                heading: 'var(--heading)',
                primary: {
                    // DEFAULT: "hsl(var(--primary))",
                    DEFAULT: 'var(--primary)',
                    foreground: 'hsl(var(--primary-foreground))',
                },
                secondary: {
                    DEFAULT: 'hsl(var(--secondary))',
                    foreground: 'hsl(var(--secondary-foreground))',
                },
                destructive: {
                    DEFAULT: 'hsl(var(--destructive))',
                    foreground: 'hsl(var(--destructive-foreground))',
                },
                muted: {
                    DEFAULT: 'hsl(var(--muted))',
                    foreground: 'hsl(var(--muted-foreground))',
                },
                accent: {
                    DEFAULT: 'hsl(var(--accent))',
                    foreground: 'hsl(var(--accent-foreground))',
                },
                popover: {
                    DEFAULT: 'hsl(var(--popover))',
                    foreground: 'hsl(var(--popover-foreground))',
                },
                card: {
                    DEFAULT: 'hsl(var(--card))',
                    foreground: 'hsl(var(--card-foreground))',
                },
                lightGray: 'hsl(var(--lightGray))',
                darkBlack: 'hsl(var(--darkBlack))',
                lightSecondary: 'hsl(var(--lightSecondary))',
                lightContent: 'hsla(var(--lightContent))',
                success: 'hsla(var(--success))',
                successBorder: 'hsla(var(--successBorder))',
                successBg: 'hsla(var(--successBg))',
            },
            fontFamily: {
                baskerville: ['baskervville'],
                montserrat: ['var(--font-montserrat)'],
                arboria: ['Arboria'],
            },
            borderRadius: {
                lg: 'var(--radius)',
                md: 'calc(var(--radius) - 2px)',
                sm: 'calc(var(--radius) - 4px)',
            },
            keyframes: {
                'accordion-down': {
                    from: { height: '0' },
                    to: { height: 'var(--radix-accordion-content-height)' },
                },
                'accordion-up': {
                    from: { height: 'var(--radix-accordion-content-height)' },
                    to: { height: '0' },
                },
            },
            boxShadow: {
                'box-inset': '0px 4px 4px 0px #B9B9B940 inset',
            },
            animation: {
                'accordion-down': 'accordion-down 0.2s ease-out',
                'accordion-up': 'accordion-up 0.2s ease-out',
            },
            border: {
                'about-border-gradient':
                    'linear-gradient(180deg, #1A45D6 0%, rgba(0, 127, 255, 0) 100%)',
            },
            backgroundImage: {
                'hero-gradient':
                    'linear-gradient(180deg, rgba(117, 215, 255, 0) 27.37%, rgba(117, 215, 255, 0.2) 100%)',
            },
        },
    },
    plugins: [
        require('tailwindcss-animate'),
        require('@tailwindcss/typography'),
    ],
} satisfies Config;

export default config;
