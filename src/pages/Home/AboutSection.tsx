import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { theme } from '../../styles/theme';

const AboutContainer = styled.section`
  padding: 5rem 2rem;
  background-color: ${theme.colors.light};
`;

const AboutContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 2rem;
`;

const SectionTitle = styled.h2`
  font-size: 2.5rem;
  color: ${theme.colors.primary};
  margin-bottom: 2rem;
  text-align: center;
`;

const AboutText = styled.p`
  font-size: 1.1rem;
  line-height: 1.8;
  color: ${theme.colors.dark};
  max-width: 800px;
  margin: 0 auto;
  text-align: center;
`;

const SocialIcons = styled.div`
  display: flex;
  justify-content: center;
  gap: 2rem;
  margin-top: 2rem;
`;

const IconLink = styled(motion.a)`
  color: ${theme.colors.primary};
  font-size: 2rem;
  transition: color 0.3s ease;
  
  &:hover {
    color: ${theme.colors.secondary};
  }
`;

const AboutSection: React.FC = () => {
  return (
    <AboutContainer id="sobre-mi">
      <AboutContent>
        <SectionTitle>Sobre Mí</SectionTitle>
        <AboutText>
          Apasionado por el deporte y siempre abierto a nuevos desafíos, con una gran disposición para participar y aprender, 
          incluso en las propuestas más innovadoras o poco convencionales.
        </AboutText>
        
        <SocialIcons>
          <IconLink
            href="https://wa.me/tunumero"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.2, rotate: 10 }}
            whileTap={{ scale: 0.9 }}
          >
            <i className="fab fa-whatsapp"></i>
          </IconLink>
          <IconLink
            href="https://instagram.com/tuinstagram"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.2, rotate: 10 }}
            whileTap={{ scale: 0.9 }}
          >
            <i className="fab fa-instagram"></i>
          </IconLink>
          <IconLink
            href="https://tiktok.com/@tutiktok"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.2, rotate: 10 }}
            whileTap={{ scale: 0.9 }}
          >
            <i className="fab fa-tiktok"></i>
          </IconLink>
        </SocialIcons>
      </AboutContent>
    </AboutContainer>
  );
};

export default AboutSection;
