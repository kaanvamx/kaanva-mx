/** @type {import('tailwindcss').Config} */
export default {
    content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
    theme: {
      extend: {
        fontFamily: {
          serif: ['"Cormorant Garamond"', "Georgia", "serif"],
          sans: ['"Plus Jakarta Sans"', "sans-serif"],
        },
        colors: {
          cantera: {
            bg: "#F4F1E9",
            sage: "#71877B",
            gold: "#C5A36B",
            ink: "#404744",
          },
        },
      },
    },
    plugins: [],
  };
  