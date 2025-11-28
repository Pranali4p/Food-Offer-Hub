/** @type {import('tailwindcss').Config} */
// tailwind.config.js

module.exports = {
  // ... other configurations
  theme: {
    extend: {
      keyframes: {
        fadeInUp: {
          '0%': {
            opacity: '0',
            transform: 'translateY(20px)',
          },
          '100%': {
            opacity: '1',
            transform: 'translateY(0)',
          },
        },
      },
      animation: {
        // Define the utility class: name (fadeInUp), keyframe (fadeInUp), duration (0.5s), fill-mode (forwards)
        fadeInUp: 'fadeInUp 0.5s ease-out forwards',
      },
    },
  },
  // ... other configurations
};