/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#E8D8C4",   // Warm Beige
          dark:    "#D4BFA5",
          light:   "#F5EDE2",
        },
        secondary: {
          DEFAULT: "#6AA84F",   // Soft Green (CTA)
          hover:   "#4F8A38",
          light:   "#EBF5E5",
        },
        accent: {
          DEFAULT: "#4A7C7C",   // Soft Teal
          hover:   "#376060",
          light:   "#E0F0F0",
        },
        card:    "#F1E4D3",      // Light Beige – cards / sections
        bg:      "#FAF9F6",      // Off White – page background
        "text-main": "#333333", // Dark Gray – main text
        success: {
          DEFAULT: "#2E7D32",
          hover:   "#1B5E20",
          light:   "#E8F5E9",
        },
        warning: {
          DEFAULT: "#E65100",
          hover:   "#BF360C",
          light:   "#FFF3E0",
        },
        danger: {
          DEFAULT: "#C62828",
          hover:   "#B71C1C",
          light:   "#FFEBEE",
        },
      },
      fontFamily: {
        heading: ["'Roboto'", "system-ui", "sans-serif"],
        sans:    ["'Open Sans'", "Roboto", "system-ui", "sans-serif"],
      },
      fontSize: {
        sm:   ["15px",  { lineHeight: "1.6" }],
        base: ["17px",  { lineHeight: "1.7" }],
        lg:   ["19px",  { lineHeight: "1.6" }],
        xl:   ["22px",  { lineHeight: "1.4" }],
        "2xl":["26px",  { lineHeight: "1.3" }],
        "3xl":["32px",  { lineHeight: "1.2" }],
      },
      boxShadow: {
        card:        "0 2px 12px rgba(0,0,0,0.08), 0 0 0 1px rgba(0,0,0,0.04)",
        "card-hover":"0 6px 24px rgba(0,0,0,0.12), 0 0 0 1px rgba(0,0,0,0.06)",
        btn:         "0 2px 8px rgba(106,168,79,0.30)",
        "btn-hover": "0 4px 14px rgba(106,168,79,0.45)",
      },
      borderRadius: {
        xl:  "14px",
        "2xl":"18px",
        "3xl":"24px",
      },
      spacing: {
        18: "4.5rem",
        22: "5.5rem",
      },
    },
  },
  plugins: [],
};
