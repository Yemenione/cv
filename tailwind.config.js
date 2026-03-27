import defaultTheme from 'tailwindcss/defaultTheme';
import forms from '@tailwindcss/forms';

/** @type {import('tailwindcss').Config} */
export default {
    content: [
        './vendor/laravel/framework/src/Illuminate/Pagination/resources/views/*.blade.php',
        './storage/framework/views/*.php',
        './resources/views/**/*.blade.php',
        './resources/js/**/*.jsx',
    ],

    theme: {
        extend: {
            fontFamily: {
                sans: ['Figtree', ...defaultTheme.fontFamily.sans],
            },
            colors: {
                brand: {
                    primary: '#4F46E5', // Deep Indigo
                    secondary: '#7C3AED', // Vivid Violet
                    accent: '#F43F5E', // Rose
                }
            },
            boxShadow: {
                'premium': '0 20px 50px rgba(0, 0, 0, 0.1)',
                'glow': '0 0 20px rgba(79, 70, 229, 0.3)',
            }
        },
    },

    plugins: [forms],
};
