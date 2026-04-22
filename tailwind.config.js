/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./**/*.{html,js}"],
  theme: {
    extend: {
      colors: {
        // Neutral
        CodeNeutral900: "hsl(0, 0%, 7%)",
        CodeNeutral800: "hsl(0, 0%, 15%)",
        CodeNeutral500: "hsl(240, 3%, 46%)",
        CodeNeutral400: "hsl(240, 1%, 59%)",
        CodeNeutral0: "hsl(0, 0%, 100%)",
        // ### Blue
        CodeBlue600: "hsl(214, 100%, 55%)",
        CodeBlue400: "hsl(210, 100%, 65%)",
        // ### Red
        CodeRed500: "hsl(354, 63%, 57%)",
        // ### Green
        Green500: "hsl(140, 63%, 57%)",
        // ### Yellow
        CodeYellow400: "hsl(49, 85%, 70%)",
      },
      fontFamily: {
        "Sora-B": ["Sora-B"],
        "Sora-M": ["Sora-M"],
        "Sora-R": ["Sora-R"],
      },
    },
  },
  plugins: [],
};
