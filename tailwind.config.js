/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                obsidian: '#1e1e1e',
                'neon-cyan': '#00f3ff',
                'electric-magenta': '#ff00ff',
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
                mono: ['Space Grotesk', 'monospace'],
            },
            dropShadow: {
                'neon': '0 0 10px rgba(0, 243, 255, 0.5)',
                'magenta': '0 0 10px rgba(255, 0, 255, 0.5)',
            }
        },
    },
    plugins: [],
}
