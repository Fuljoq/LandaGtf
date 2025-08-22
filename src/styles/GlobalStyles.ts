import { createGlobalStyle } from 'styled-components';
import theme from './theme';

export const GlobalStyles = createGlobalStyle`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  html {
    scroll-behavior: smooth;
    font-size: 16px;
  }

  body {
    font-family: ${theme.fonts.primary};
    line-height: 1.6;
    color: ${theme.colors.dark};
    background-color: ${theme.colors.white};
    overflow-x: hidden;
  }

  h1, h2, h3, h4, h5, h6 {
    font-family: ${theme.fonts.secondary};
    font-weight: 700;
    line-height: 1.2;
    margin-bottom: ${theme.spacing.md};
    text-transform: uppercase;
    color: ${theme.colors.secondary};
  }

  h1 {
    font-size: 3.5rem;
    @media (max-width: ${theme.breakpoints.md}) {
      font-size: 2.5rem;
    }
  }

  h2 {
    font-size: 2.5rem;
    text-align: center;
    margin-bottom: ${theme.spacing.xl};
    position: relative;
    display: inline-block;
    left: 50%;
    transform: translateX(-50%);
    
    &::after {
      content: '';
      position: absolute;
      bottom: -10px;
      left: 0;
      width: 100%;
      height: 4px;
      background: ${theme.colors.primary};
      border-radius: 2px;
    }
  }

  p {
    margin-bottom: ${theme.spacing.md};
    font-size: 1.1rem;
  }

  a {
    text-decoration: none;
    color: ${theme.colors.primary};
    transition: ${theme.transition};
    
    &:hover {
      color: ${theme.colors.secondary};
    }
  }

  ul, ol {
    list-style: none;
  }

  img {
    max-width: 100%;
    height: auto;
    display: block;
  }

  button, .btn {
    cursor: pointer;
    font-family: ${theme.fonts.primary};
    transition: ${theme.transition};
    text-transform: uppercase;
    font-weight: 600;
    letter-spacing: 1px;
  }

  .container {
    width: 100%;
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 ${theme.spacing.md};
  }

  .section {
    padding: 5rem 0;
    position: relative;
  }
`;
