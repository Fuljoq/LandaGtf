import 'styled-components';

declare module 'styled-components' {
  export interface DefaultTheme {
    boxShadow: string;
    colors: {
      // Primary colors
      primary: string;
      primaryLight: string;
      primaryDark: string;
      
      // Secondary colors
      secondary: string;
      secondaryLight: string;
      
      // Neutral colors
      light: string;
      dark: string;
      white: string;
      black: string;
      
      // Grayscale
      gray: string;
      lightGray: string;
      darkGray: string;
      
      // Accent colors
      success: string;
      danger: string;
      warning: string;
      info: string;
      
      // UI colors
      background: string;
      cardBg: string;
      border: string;
    };
    fonts: {
      primary: string;
      secondary: string;
    };
    fontSizes: {
      xs: string;
      sm: string;
      md: string;
      lg: string;
      xl: string;
      '2xl': string;
      '3xl': string;
      '4xl': string;
      '5xl': string;
      '6xl': string;
    };
    spacing: {
      xs: string;
      sm: string;
      md: string;
      lg: string;
      xl: string;
      '2xl': string;
      '3xl': string;
      '4xl': string;
    };
    breakpoints: {
      xs: string;
      sm: string;
      md: string;
      lg: string;
      xl: string;
      '2xl': string;
    };
    container: {
      padding: string;
      maxWidth: string;
      margin: string;
      [key: string]: any;
    };
    transition: {
      default: string;
    };
    shadows: {
      sm: string;
      md: string;
      lg: string;
      xl: string;
    };
    borderRadius: {
      none: string;
      sm: string;
      default: string;
      md: string;
      lg: string;
      xl: string;
      '2xl': string;
      full: string;
    };
    media: {
      [key: string]: string;
    };
  }
}
