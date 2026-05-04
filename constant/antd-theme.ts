import type { ThemeConfig } from "antd";

/** Matches app design tokens — see `app/globals.css` */
export const antdTheme: ThemeConfig = {
  token: {
    colorPrimary: "#2563eb",
    colorInfo: "#6366f1",
    colorWarning: "#bc4800",
    borderRadius: 8,
    fontFamily:
      'var(--font-inter), ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji"',
    fontSize: 14,
    lineHeight: 1.5714285714285714,
  },
};
