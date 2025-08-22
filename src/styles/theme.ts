export const theme = {
  boxShadow: '0 4px 6px rgba(0,0,0,0.1), 0 1px 3px rgba(0,0,0,0.08)',
  colors: {
    // Updated color palette for better harmony
    primary: '#A0A0A0', // Gray color
    primaryLight: '#C0C0C0', // Lighter gray
    primaryDark: '#808080', // Darker gray
    
    secondary: '#1E1E1E', // Slightly softer than pure black
    secondaryLight: '#2D2D2D', // Lighter shade for hover states
    
    // Neutral colors
    light: '#F5F5F5', // Off-white for backgrounds
    dark: '#2C2C2C', // Dark gray for text
    white: '#FFFFFF',
    black: '#000000',
    
    // Grayscale
    gray: '#6C757D',
    lightGray: '#E0E0E0',
    darkGray: '#4A4A4A',
    
    // Accent colors
    success: '#2E8B57', // Softer green
    danger: '#C23B22', // Muted red
    warning: '#E6A700', // Gold-like warning
    info: '#3A86B8', // Softer blue
    
    // Additional colors for UI elements
    background: '#F8F8F8',
    cardBg: '#FFFFFF',
    border: '#E0E0E0',
  },
  fonts: {
    primary: '"Poppins", sans-serif',
    secondary: '"Oswald", sans-serif',
  },
  fontSizes: {
    xs: '0.75rem',
    sm: '0.875rem',
    md: '1rem',
    lg: '1.125rem',
    xl: '1.25rem',
    '2xl': '1.5rem',
    '3xl': '1.875rem',
    '4xl': '2.25rem',
    '5xl': '3rem',
    '6xl': '3.75rem',
  },
  spacing: {
    xs: '0.5rem',
    sm: '0.75rem',
    md: '1rem',
    lg: '1.5rem',
    xl: '2rem',
    '2xl': '3rem',
    '3xl': '4rem',
    '4xl': '6rem',
  },
  breakpoints: {
    xs: '320px',
    sm: '480px',
    md: '768px',
    lg: '1024px',
    xl: '1280px',
    '2xl': '1440px',
  },
  container: {
    padding: '0 1rem',
    maxWidth: '1280px',
    margin: '0 auto',
    '@media (min-width: 768px)': {
      padding: '0 2rem',
    },
  },
  transition: {
    default: 'all 0.3s ease-in-out',
  },
  shadows: {
    sm: '0 1px 3px rgba(0,0,0,0.12), 0 1px 2px rgba(0,0,0,0.24)',
    md: '0 4px 6px rgba(0,0,0,0.1), 0 1px 3px rgba(0,0,0,0.08)',
    lg: '0 10px 15px -3px rgba(0,0,0,0.1), 0 4px 6px -2px rgba(0,0,0,0.05)',
    xl: '0 20px 25px -5px rgba(0,0,0,0.1), 0 10px 10px -5px rgba(0,0,0,0.04)',
  },
  borderRadius: {
    none: '0',
    sm: '0.25rem',
    default: '0.375rem',
    md: '0.5rem',
    lg: '0.75rem',
    xl: '1rem',
    '2xl': '1.5rem',
    full: '9999px',
  },
  // Responsive mixins
  media: {
    xs: `@media (max-width: 479px)`,
    sm: `@media (min-width: 480px) and (max-width: 767px)`,
    md: `@media (min-width: 768px) and (max-width: 1023px)`,
    lg: `@media (min-width: 1024px) and (max-width: 1279px)`,
    xl: `@media (min-width: 1280px)`,
    // Max-width queries
    maxSm: `@media (max-width: 767px)`,
    maxMd: `@media (max-width: 1023px)`,
    maxLg: `@media (max-width: 1279px)`,
    // Min-width queries
    minSm: `@media (min-width: 480px)`,
    minMd: `@media (min-width: 768px)`,
    minLg: `@media (min-width: 1024px)`,
  },
};

export default theme;
