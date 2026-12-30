/** @type {import("tailwindcss").Config} */
module.exports = {
    content: [
        "./pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./components/**/*.{js,ts,jsx,tsx,mdx}",
        "./app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    darkMode: "class",
    theme: {
        extend: {
            backgroundImage: {
                "root": "url('/bg-root.webp')",
                "hands": "url('/bg-hands.webp')",
                "units": "url('/bg-units.webp')",
                "hero2": "url('/bg-2.webp')",
                "riback": "url('/bg-ri.webp')",
                "rtback": "url('/bg-rt.webp')",
            },
            colors: {
                // Tokens legados remapeados para a paleta oficial do Manual v1.0
                "rt-primary": "#C9A86A",
                "rt-info": "#E5C383",
                "rt-green": "#0F3B25",
                "rt-white": "#F4F5F0",
                "rt-dark": "#222B25",
                "ri-blue": "#C9A86A",
                "ri-primary": "#0F3B25",
                "ri-green": "#082114",
                "ri-greenest": "#184C32",
                "ri-bluest": "#E5C383",
                "ri-soft-green": "#BDF2D9",

                // Paleta oficial Rede Salomão (Manual de Identidade Visual v1.0)
                "brand": {
                    "green": "#0F3B25",       // Verde Salomão / Verde Floresta
                    "green-dark": "#082114",  // Verde Sombra
                    "green-light": "#184C32", // Superfície elevada em modo escuro
                    "gold": "#C9A86A",        // Dourado Metálico
                    "gold-light": "#E5C383",  // Dourado Suave
                    "gold-dark": "#9C7E3C",   // Bordas e detalhes
                    "gold-text": "#7A5E26",   // Dourado acessível WCAG AA (5.3:1) sobre Off-White
                    "offwhite": "#F4F5F0",    // Off-White Parede
                    "divider": "#E0E3DD",     // Cinza Divisor
                    "ink": "#222B25",         // Grafite Leitura
                },
            },
            fontFamily: {
                script: ["var(--font-script)", "cursive"],
                serif: ["var(--font-serif)", "Georgia", "serif"],
                sans: ["var(--font-montserrat)", "system-ui", "sans-serif"],
                // Aliases legados preservados para compatibilidade
                mont: ["var(--font-montserrat)", "system-ui", "sans-serif"],
                nunito: ["var(--font-montserrat)", "system-ui", "sans-serif"],
                cardo: ["var(--font-serif)", "Georgia", "serif"],
            },
        },
    },
    plugins: [],
    safelist: [
        "bg-brand-green",
        "text-brand-green",
        "bg-brand-green-dark",
        "bg-brand-green-light",
        "text-brand-gold",
        "bg-brand-gold",
        "border-brand-gold",
        "bg-brand-gold-light",
        "bg-brand-gold-dark",
        "text-brand-gold-text",
        "bg-brand-offwhite",
        "text-brand-offwhite",
        "border-brand-divider",
        "text-brand-ink",
        "font-serif",
        "font-sans",
        "font-script",
    ],
};
