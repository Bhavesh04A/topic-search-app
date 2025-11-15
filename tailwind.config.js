// tailwind.config.js
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,jsx,ts,tsx}", // Scan all source files
    ],
    theme: {
        extend: {
            colors: {
                violetPrimary: '#7c3aed',
                emeraldAccent: '#10b981',
            },
            fontFamily: {
                sans: ['Inter', 'DM Sans', 'Arial', 'sans-serif'],
            },
        },
    },
    plugins: [],
}