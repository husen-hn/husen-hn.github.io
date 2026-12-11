/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{astro,html,js,jsx,md,mdx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        accent: "#EA580C",
        "light-primary": "#00652C",
        "light-on-primary": "#FFFFFF",
        "light-primary-container": "#15803D",
        "light-secondary-container": "#C4EDC6",
        "light-on-secondary-container": "#496D4D",
        "light-tertiary": "#9A3500",
        "light-tertiary-container": "#C34500",
        "light-on-tertiary-container": "#FFF0EC",
        "light-surface": "#F6FBF2",
        "light-surface-container-lowest": "#FFFFFF",
        "light-surface-container-low": "#F0F5EC",
        "light-surface-container": "#EAEFE6",
        "light-on-surface": "#181D17",
        "light-on-surface-variant": "#3F493F",
        "light-outline-variant": "#BECABC",
      },
      borderRadius: {
        sm: "6px",
        DEFAULT: "10px",
        md: "12px",
        lg: "16px",
        xl: "24px",
        full: "9999px",
      },
      spacing: {
        "gutter-xs": "4px",
        "gutter-sm": "8px",
        "gutter-md": "16px",
        "gutter-lg": "24px",
        "gutter-xl": "32px",
        section: "56px",
      },
      fontFamily: {
        display: ['"Instrument Serif"', "sans-serif"],
        headline: ['"Instrument Serif"', "sans-serif"],
        title: ['"Instrument Sans"', "sans-serif"],
        body: ['"Instrument Sans"', "sans-serif"],
        label: ['"Instrument Sans"', "sans-serif"],
      },
      fontSize: {
        "display-lg": [
          "52px",
          { lineHeight: "56px", letterSpacing: "-0.5px", fontWeight: "400" },
        ],
        "display-lg-mobile": [
          "32px",
          { lineHeight: "38px", letterSpacing: "-0.25px", fontWeight: "400" },
        ],
        "headline-lg": [
          "36px",
          { lineHeight: "42px", letterSpacing: "-0.25px", fontWeight: "400" },
        ],
        "headline-lg-mobile": [
          "28px",
          { lineHeight: "34px", fontWeight: "400" },
        ],
        "headline-md": ["24px", { lineHeight: "30px", fontWeight: "600" }],
        "title-lg": ["18px", { lineHeight: "26px", fontWeight: "600" }],
        "title-md": ["16px", { lineHeight: "24px", fontWeight: "600" }],
        "body-lg": ["16px", { lineHeight: "26px", fontWeight: "400" }],
        "body-md": ["14px", { lineHeight: "22px", fontWeight: "400" }],
        "label-lg": ["14px", { lineHeight: "20px", fontWeight: "600" }],
        "label-sm": ["12px", { lineHeight: "16px", fontWeight: "500" }],
      },
    },
  },
};
