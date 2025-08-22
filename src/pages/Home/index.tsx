import React from 'react';
import HeroSection from './HeroSection';
import AboutSection from './AboutSection';
import { Container } from './HomeElements';

const Home: React.FC = () => {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <Container>
        {/* Otras secciones pueden ir aquí */}
      </Container>
    </>
  );
};

export default Home;
