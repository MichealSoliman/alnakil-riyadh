// ألوان وقياسات الهوية (reports/DESIGN_SYSTEM.md). المصدر الوحيد للقيم: لا ألوان مكتوبة يدويًا في الصفحات.
// يُقرأ من assets/css/tailwind.css عبر @config، ويُبنى style.css بالأمر: npm run build
/** @type {import('tailwindcss').Config} */
module.exports = {
  theme: {
    extend: {
      fontFamily: {
        sans: ["Cairo", "system-ui", "-apple-system", "Segoe UI", "Tahoma", "sans-serif"],
      },
      colors: {
        primary: {
          DEFAULT: "#102d31",
          900: "#0a1e21",
          700: "#16404a",
          500: "#2c5f66",
          100: "#e3eeee",
          50: "#f2f7f7",
        },
        surface: "#f6f9f9",
        muted: "#4b6266",
        line: "#d5e2e2",
        "soft-ink": "#cfe0e0",
        "footer-ink": "#b9cccc",
        // اللون المساعد P2 = A كهرماني (معتمد في المرحلة 7). الأزرار الملونة نصها داكن (D45)
        accent: { DEFAULT: "#e9a23b", 600: "#d68b1f", ink: "#9a6212", soft: "#fdf3e3" },
        wa: "#25d366",
      },
      borderRadius: { card: "18px", btn: "14px" },
      maxWidth: { site: "1240px" },
    },
  },
};
