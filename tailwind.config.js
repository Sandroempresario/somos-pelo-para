// tailwind.config.js
module.exports = {
content: [
"./pages/**/*.{js,jsx}",
"./components/**/*.{js,jsx}",
],
theme: {
extend: {
colors: {
brand: {
orange: "#FF5200", // destaque
green: "#1C9B30", // CTA
dark: "#0B100C", // fundo escuro opcional
ink: "#0E1512",
},
},
fontFamily: {
sans: ["Inter", "system-ui", "-apple-system", "Segoe UI", "Roboto", "Ubuntu", "Cantarell", "Noto Sans", "Helvetica Neue", "Arial", "sans-serif"],
},
boxShadow: {
soft: "0 10px 30px rgba(0,0,0,.08)",
},
borderRadius: {
xl2: "1.25rem",
},
},
},
plugins: [],
};