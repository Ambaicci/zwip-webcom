// Design Tokens for ZWIP - Emerald Green Dominant Theme
export const colors = {
  // Primary Colors - Emerald Green as main brand color
  primary: {
    50: '#ecfdf5',
    100: '#d1fae5',
    200: '#a7f3d0',
    300: '#6ee7b7',
    400: '#34d399', // Vibrant Emerald
    500: '#10b981', // Main Emerald brand color
    600: '#059669', // Deep Emerald
    700: '#047857',
    800: '#065f46',
    900: '#064e3b',
  },
  
  // Secondary Colors - Complementary teal/emerald shades
  secondary: {
    50: '#f0fdfa',
    100: '#ccfbf1',
    200: '#99f6e4',
    300: '#5eead4',
    400: '#2dd4bf', // Bright Teal
    500: '#14b8a6', // Emerald Teal
    600: '#0d9488',
    700: '#0f766e',
    800: '#115e59',
    900: '#134e4a',
  },
  
  // Neutrals - Clean grays to complement emerald
  neutral: {
    50: '#fafafa',
    100: '#f4f4f5',
    200: '#e4e4e7',
    300: '#d4d4d8',
    400: '#a1a1aa',
    500: '#71717a',
    600: '#52525b',
    700: '#3f3f46',
    800: '#27272a',
    900: '#18181b',
  },
  
  // Emerald gradients
  gradients: {
    primary: 'linear-gradient(135deg, #10b981 0%, #34d399 100%)',
    secondary: 'linear-gradient(135deg, #34d399 0%, #2dd4bf 100%)',
    dark: 'linear-gradient(135deg, #065f46 0%, #047857 100%)',
    hero: 'linear-gradient(135deg, #064e3b 0%, #065f46 50%, #047857 100%)',
  }
}

export const typography = {
  fonts: {
    display: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
    mono: 'ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, "Liberation Mono", monospace',
  },
  sizes: {
    xs: '0.75rem',
    sm: '0.875rem',
    base: '1rem',
    lg: '1.125rem',
    xl: '1.25rem',
    '2xl': '1.5rem',
    '3xl': '1.875rem',
    '4xl': '2.25rem',
    '5xl': '3rem',
    '6xl': '3.75rem',
    '7xl': '4.5rem',
  },
  weights: {
    light: 300,
    normal: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
    black: 800,
  }
}
