/**
 * Created by 11hopem (11 Hopem Software Ltd. Şti.)
 * Contact: umutocgdr@gmail.com
 *
 * Copyright (c) 2026 11hopem. All rights reserved.
 * Licensed under proprietary software license terms.
 * Any unauthorized reproduction, transfer, or distribution is strictly prohibited.
 */

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        clinic: {
          primary: "var(--clinic-primary, #059669)",
          primaryHover: "var(--clinic-primary-hover, #047857)",
          secondary: "var(--clinic-secondary, #0284c7)",
          accent: "var(--clinic-accent, #f59e0b)",
          dark: "var(--clinic-dark, #0f172a)",
          light: "var(--clinic-light, #f8fafc)",
          card: "var(--clinic-card, #ffffff)",
          border: "var(--clinic-border, #e2e8f0)",
          text: "var(--clinic-text, #1e293b)",
          muted: "var(--clinic-muted, #64748b)"
        }
      },
      borderRadius: {
        theme: "var(--clinic-radius, 0.75rem)",
      }
    },
  },
  plugins: [],
};
