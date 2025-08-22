import React, { useState, useEffect } from 'react';
import { Link as RouterLink, useNavigate, LinkProps } from 'react-router-dom';
import styled, { css } from 'styled-components';
import theme from '../../styles/theme';

// Types
interface NavProps {
  $scrollNav: boolean;
}

interface NavLinkProps extends LinkProps {
  $scrollnav: boolean;
  children: React.ReactNode;
}

// SVG Icons
const CloseIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
    <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" />
  </svg>
);

const MenuIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
    <path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z" />
  </svg>
);

const Nav = styled.nav<NavProps>`
  height: 80px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.5rem calc((100vw - 1200px) / 2);
  z-index: 10;
  position: fixed;
  width: 100%;
  background: ${({ $scrollNav }) => 
    $scrollNav ? theme.colors.white : 'transparent'};
  box-shadow: ${({ $scrollNav }) => 
    $scrollNav ? '0 2px 10px rgba(0, 0, 0, 0.1)' : 'none'};
  transition: all 0.3s ease-in-out;
`;

const NavLogo = styled(RouterLink)<{ $scrollnav?: boolean }>`
  color: ${({ $scrollnav }) => 
    $scrollnav ? theme.colors.primary : theme.colors.white};
  font-size: 1.8rem;
  font-weight: 700;
  text-decoration: none;
  margin-left: 24px;
  text-transform: uppercase;
  letter-spacing: 1px;
  transition: ${theme.transition};
  
  &:hover {
    color: ${theme.colors.primary};
  }
`;

const NavMenu = styled.ul<{ $isOpen: boolean }>`
  display: flex;
  align-items: center;
  list-style: none;
  text-align: center;
  margin-right: -22px;
  
  @media screen and (max-width: 768px) {
    display: flex;
    flex-direction: column;
    width: 100%;
    height: 90vh;
    position: absolute;
    top: 80px;
    left: ${({ $isOpen }) => ($isOpen ? '0' : '-100%')};
    opacity: 1;
    transition: all 0.5s ease;
    background: ${theme.colors.white};
    padding: 2rem 0;
  }
`;

const NavItem = styled.li`
  height: 80px;
  
  @media screen and (max-width: 768px) {
    width: 100%;
    margin: 1rem 0;
  }
`;

const NavLink = styled(RouterLink)<{ $scrollnav: boolean }>`
  color: ${({ $scrollnav }) => 
    $scrollnav ? theme.colors.dark : theme.colors.white};
  display: flex;
  align-items: center;
  text-decoration: none;
  padding: 0 1rem;
  height: 100%;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 1px;
  font-size: 0.9rem;
  transition: ${theme.transition};
  
  &:hover {
    color: ${theme.colors.primary};
  }
  
  @media screen and (max-width: 768px) {
    color: ${theme.colors.dark};
    text-align: center;
    padding: 2rem;
    width: 100%;
    display: table;
    
    &:hover {
      color: ${theme.colors.primary};
      transition: all 0.3s ease;
    }
  }
`;

const MobileIcon = styled.button<{ $scrollnav?: boolean }>`
  background: none;
  border: none;
  cursor: pointer;
  display: none;
  
  @media screen and (max-width: 768px) {
    display: block;
    position: absolute;
    top: 0;
    right: 0;
    transform: translate(-100%, 60%);
    font-size: 1.8rem;
    cursor: pointer;
    color: ${({ $scrollnav }) => 
      $scrollnav ? theme.colors.primary : theme.colors.white};
  }
`;


const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrollNav, setScrollNav] = useState(false);
  const navigate = useNavigate();
  
  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMobileMenu = () => setIsOpen(false);
  
  
  const changeNav = () => {
    if (window.scrollY >= 80) {
      setScrollNav(true);
    } else {
      setScrollNav(false);
    }
  };
  
  useEffect(() => {
    window.addEventListener('scroll', changeNav);
    return () => {
      window.removeEventListener('scroll', changeNav);
    };
  }, []);
  
  return (
    <Nav $scrollNav={scrollNav}>
      <NavLogo to="/" $scrollnav={scrollNav}>
        LandaGTF
      </NavLogo>
      
      <MobileIcon onClick={toggleMenu}>
        {isOpen ? <CloseIcon /> : <MenuIcon />}
      </MobileIcon>
      
      <NavMenu $isOpen={isOpen}>
        <NavItem>
          <NavLink 
            to="/" 
            $scrollnav={scrollNav}
            onClick={(e: React.MouseEvent) => {
              closeMobileMenu();
              // Scroll to top when clicking on Inicio
              window.scrollTo({
                top: 0,
                behavior: 'smooth'
              });
            }}
          >
            Inicio
          </NavLink>
        </NavItem>
        <NavItem>
          <NavLink 
            to="/" 
            $scrollnav={scrollNav}
          >
            Sobre Mí
          </NavLink>
        </NavItem>
        <NavItem>
          <NavLink 
            to="/classes" 
            onClick={closeMobileMenu} 
            $scrollnav={scrollNav}
          >
            Clases
          </NavLink>
        </NavItem>
        <NavItem>
          <NavLink 
            to="/contact" 
            onClick={closeMobileMenu} 
            $scrollnav={scrollNav}
          >
            Contacto
          </NavLink>
        </NavItem>
      </NavMenu>
      
    </Nav>
  );
};

export default Navbar;
