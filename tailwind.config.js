/** @type {import('tailwindcss').Config} */
export default {
    darkMode: 'class',
    content: ['./index.html', './src/**/*.{ts,tsx}'],
    theme: {
        extend: {
            colors: {
                brand: {
                    50: '#eef8ff',
                    100: '#d8eeff',
                    500: '#0ea5e9',
                    600: '#0284c7',
                    700: '#0369a1',
                },
            },
            boxShadow: {
                soft: '0 10px 35px rgba(15, 23, 42, 0.08)',
            },
            backgroundImage: {
                hero: 'radial-gradient(circle at top left, rgba(14,165,233,0.18), transparent 35%), radial-gradient(circle at bottom right, rgba(59,130,246,0.18), transparent 30%)',
            },
        },
    },
    plugins: [],
}