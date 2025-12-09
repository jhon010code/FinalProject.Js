const config = {
    content: [
        './pages/**/*.{js,ts,jsx,tsx,mdx}',
        './components/**/*.{js,ts,jsx,tsx,mdx}',
        './app/**/*.{js,ts,jsx,tsx,mdx}',
    ],
    theme: {
        extend: {
            colors: {
                'corporate-blue': '#1e3a8a', // dark blue
                'corporate-light': '#f8fafc', // slate-50
                'corporate-gray': '#64748b', // slate-500
                'corporate-accent': '#2563eb', // blue-600
            },
        },
    },
    plugins: [],
}

module.exports = config
