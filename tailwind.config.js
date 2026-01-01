/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                neutral: {
                    0: 'hsl(0, 0%, 100%)',
                    300: 'hsl(252, 6%, 83%)',
                    500: 'hsl(245, 15%, 58%)',
                    700: 'hsl(245, 19%, 35%)',
                    900: 'hsl(248, 70%, 10%)',
                },
                orange: {
                    500: 'hsl(7, 88%, 67%)',
                    700: 'hsl(7, 71%, 60%)',
                }
            },
            fontFamily: {
                sans: ['Inconsolata', 'monospace'],
            },
            backgroundImage: {
                'desktop': "url('/assets/images/background-desktop.png')",
                'tablet': "url('/assets/images/background-tablet.png')",
                'mobile': "url('/assets/images/background-mobile.png')",
            }
        },
    },
    plugins: [],
}
