/**
 * Application Colors
 * Brand colors derived from ARRTECH Brand Palette
 * 
 * These values should match the CSS variables in globals.css
 * Use Tailwind classes (e.g., 'text-ARRTECH-blue', 'bg-primary') instead of these constants when possible
 */

export const BRAND_COLORS = {
  blue: 'hsl(210, 100%, 56%)',      // #1E90FF - Vibrant Blue
  yellow: 'hsl(331, 100%, 65%)',     // #FF4FA3 - Hot Pink
  orange: 'hsl(25, 100%, 55%)',     // #FF7A1A - Vibrant Orange
} as const;

export const THEME = {
  light: {
    background: 'hsl(0, 0%, 100%)',
    backgroundSecondary: 'hsl(210, 20%, 98%)',
    backgroundTertiary: 'hsl(210, 20%, 96%)',
    foreground: 'hsl(222, 47%, 11%)',
    foregroundSecondary: 'hsl(215, 16%, 47%)',
    card: 'hsl(0, 0%, 100%)',
    border: 'hsl(214, 32%, 91%)',
  },
  dark: {
    background: 'hsl(222, 47%, 11%)',
    backgroundSecondary: 'hsl(223, 47%, 8%)',
    backgroundTertiary: 'hsl(217, 33%, 17%)',
    foreground: 'hsl(0, 0%, 100%)',
    foregroundSecondary: 'hsl(215, 20%, 65%)',
    card: 'hsl(217, 33%, 17%)',
    border: 'hsl(217, 33%, 17%)',
  },
} as const;

// CSS Variable references for use in inline styles when needed
export const CSS_VARS = {
  primary: 'var(--primary)',
  accent: 'var(--accent)',
  highlight: 'var(--highlight)',
  background: 'var(--background)',
  foreground: 'var(--foreground)',
  card: 'var(--card)',
  border: 'var(--border)',
} as const;
