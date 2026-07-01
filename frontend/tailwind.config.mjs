/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{html,ts}"],
  theme: {
    extend: {
      colors: {
        fb: {
          primary: '#1877f2',
          secondary: '#f0f2f5',
          dark: '#166fe5',
          bg: '#f0f2f5',
          white: '#ffffff',
          text: '#1c1e21',
          gray: '#65676b',
          'gray-light': '#e4e6eb',
          'gray-dark': '#bcc0c4',
        }
      }
    },
  },
  plugins: [],
};
