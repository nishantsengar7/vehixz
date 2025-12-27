/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: '#0ca789', // A nice fresh green
                secondary: '#2d3748', // Dark elegant grey
                accent: '#38b2ac', // Teal
                dark: '#1a202c',
                light: '#f7fafc',
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
            },
        },
    },
    plugins: [],
}
