import React from 'react';
import styled from 'styled-components';
import Button from '../../components/Button/Button';
import { theme } from '../../styles/theme';

const HeroContainer = styled.section`
  background: linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7)), 
              url('https://images.unsplash.com/photo-1558641528-3f2feec52174?ixlib=rb-4.0.3&auto=format&fit=crop&w=1950&q=80');
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  height: 100vh;
  width: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
  color: ${theme.colors.white};
  padding: 0 2rem;
`;

const HeroContent = styled.div`
  max-width: 1000px;
  margin: 0 auto;
`;

const HeroH1 = styled.h1`
  font-size: 4rem;
  margin-bottom: 1.5rem;
  color: ${theme.colors.white};
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.5);
  
  @media screen and (max-width: 768px) {
    font-size: 2.5rem;
  }
`;

const HeroP = styled.p`
  font-size: 1.5rem;
  margin-bottom: 2.5rem;
  text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.5);
  
  @media screen and (max-width: 768px) {
    font-size: 1.2rem;
  }
`;

const ButtonContainer = styled.div`
  display: flex;
  gap: 1.5rem;
  justify-content: center;
  flex-wrap: wrap;
`;

const HeroSection: React.FC = () => {
  return (
    <HeroContainer id="inicio">
      <HeroContent>
        <HeroH1>Landa GTF - Escuela de Taekwondo</HeroH1>
        <HeroP>
          Descubre el arte marcial coreano que transformará tu cuerpo y mente.
          Clases para todas las edades y niveles.
        </HeroP>
        <ButtonContainer>
          <Button 
            variant="primary" 
            size="lg"
            to="/classes"
          >
            Ver Clases
          </Button>
        </ButtonContainer>
      </HeroContent>
    </HeroContainer>
  );
};

export default HeroSection;
