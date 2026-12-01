export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        butter: {
          yellow: "#FDE678",
          yellowHover: "#FCD94B",
          cream: "#FAF3E0",
          creamDark: "#F3E8CE",
          brown: "#3B2314",
          taupe: "#8C6D53",
          forest: "#2F483E",
        },
      },
      fontFamily: {
        serif: ['"Fraunces"', "serif"],
        sans: ['"Plus Jakarta Sans"', "sans-serif"],
        script: ['"Caveat"', "cursive"],
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        marquee: "marquee 28s linear infinite",
      },
    },
  },
  plugins: [],
};