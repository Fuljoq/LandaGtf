import React from 'react';
import { Link as RouterLink, LinkProps } from 'react-router-dom';
import styled, { css, DefaultTheme } from 'styled-components';
import theme from '../../styles/theme';

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'text';
type ButtonSize = 'sm' | 'md' | 'lg';

interface BaseButtonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

type ButtonAsButton = BaseButtonProps & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, keyof BaseButtonProps> & {
  as?: 'button';
  to?: never;
  href?: never;
  type?: 'button' | 'submit' | 'reset';
};

type ButtonAsLink = BaseButtonProps & Omit<LinkProps, keyof BaseButtonProps> & {
  as?: typeof RouterLink;
  to: string;
  href?: never;
  type?: never;
};

type ButtonAsExternal = BaseButtonProps & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, keyof BaseButtonProps> & {
  as: 'a';
  href: string;
  to?: never;
};

type ButtonProps = ButtonAsButton | ButtonAsLink | ButtonAsExternal;

const buttonStyles = css<{ $variant?: ButtonVariant; $size?: ButtonSize; $fullWidth?: boolean }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: none;
  border-radius: ${({ theme }) => theme.borderRadius};
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 1px;
  cursor: pointer;
  transition: ${theme.transition};
  font-family: ${theme.fonts.primary};
  text-decoration: none;
  white-space: nowrap;
  background: ${theme.colors.primary};
  color: ${theme.colors.white};
  padding: 0.75rem 1.5rem;
  font-size: 1rem;

  /* Variants */
  ${({ $variant = 'primary' }) => {
    switch ($variant) {
      case 'primary':
        return css`
          background: ${theme.colors.primary};
          color: ${theme.colors.white};
          &:hover {
            background: ${theme.colors.primaryDark};
            transform: translateY(-2px);
          }
        `;
      case 'secondary':
        return css`
          background: ${theme.colors.secondary};
          color: ${theme.colors.white};
          &:hover {
            background: ${theme.colors.darkGray};
            transform: translateY(-2px);
          }
        `;
      case 'outline':
        return css`
          background: transparent;
          border: 2px solid ${theme.colors.primary};
          color: ${theme.colors.primary};
          &:hover {
            background: ${theme.colors.primary};
            color: ${theme.colors.white};
            transform: translateY(-2px);
          }
        `;
      case 'text':
        return css`
          background: transparent;
          color: ${theme.colors.primary};
          text-transform: none;
          letter-spacing: normal;
          padding: 0;
          &:hover {
            text-decoration: underline;
          }
        `;
    }
  }}

  /* Sizes */
  ${({ $size = 'md' }) => {
    switch ($size) {
      case 'sm':
        return css`
          padding: 0.5rem 1rem;
          font-size: 0.875rem;
        `;
      case 'lg':
        return css`
          padding: 1rem 2rem;
          font-size: 1.125rem;
        `;
    }
  }}

  /* Full width */
  ${({ $fullWidth }) =>
    $fullWidth &&
    css`
      width: 100%;
      display: flex;
    `}

  /* Disabled state */
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
    transform: none !important;
  }
`;

// Define the styled components with proper prop types
const StyledButton = styled.button<{ $variant?: ButtonVariant; $size?: ButtonSize; $fullWidth?: boolean }>`
  ${buttonStyles}
`;

const StyledLink = styled(RouterLink)<{ $variant?: ButtonVariant; $size?: ButtonSize; $fullWidth?: boolean }>`
  ${buttonStyles}
  text-decoration: none;
`;

const StyledExternalLink = styled.a<{ $variant?: ButtonVariant; $size?: ButtonSize; $fullWidth?: boolean }>`
  ${buttonStyles}
  text-decoration: none;
`;

const Button = React.forwardRef<HTMLButtonElement | HTMLAnchorElement, ButtonProps>(({
  children,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  type = 'button',
  to,
  href,
  as,
  ...props
}, ref) => {
  // Handle internal links with 'to' prop
  if (to) {
    return (
      <StyledLink
        to={to}
        $variant={variant}
        $size={size}
        $fullWidth={fullWidth}
        ref={ref as React.Ref<HTMLAnchorElement>}
        {...props as Omit<ButtonAsLink, 'to' | 'as' | 'variant' | 'size' | 'fullWidth'>}
      >
        {children}
      </StyledLink>
    );
  }

  // For external links
  if (href) {
    return (
      <StyledExternalLink
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        $variant={variant}
        $size={size}
        $fullWidth={fullWidth}
        ref={ref as React.Ref<HTMLAnchorElement>}
        {...props as Omit<ButtonAsExternal, 'href' | 'as' | 'variant' | 'size' | 'fullWidth'>}
      >
        {children}
      </StyledExternalLink>
    );
  }

  // For regular buttons
  return (
    <StyledButton
      type={type as 'button' | 'submit' | 'reset'}
      $variant={variant}
      $size={size}
      $fullWidth={fullWidth}
      ref={ref as React.Ref<HTMLButtonElement>}
      {...props as Omit<ButtonAsButton, 'as' | 'variant' | 'size' | 'fullWidth' | 'type'>}
    >
      {children}
    </StyledButton>
  );
});

Button.displayName = 'Button';

export default Button;
