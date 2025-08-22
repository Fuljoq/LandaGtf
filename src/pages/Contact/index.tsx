import React from 'react';
import { motion } from 'framer-motion';
import { 
  FaWhatsapp as FaWhatsappIcon,
  FaInstagram as FaInstagramIcon,
  FaTiktok as FaTiktokIcon,
  FaEnvelope as FaEnvelopeIcon,
  FaMapMarkerAlt as FaMapMarkerAltIcon,
  FaPhone as FaPhoneIcon
} from 'react-icons/fa';
import { Container, Section } from '../Home/HomeElements';
import styled from 'styled-components';

// Type assertion for Font Awesome icons
const WhatsAppIcon = FaWhatsappIcon as unknown as React.ComponentType<React.SVGProps<SVGSVGElement>>;
const InstagramIcon = FaInstagramIcon as unknown as React.ComponentType<React.SVGProps<SVGSVGElement>>;
const TikTokIcon = FaTiktokIcon as unknown as React.ComponentType<React.SVGProps<SVGSVGElement>>;
const EmailIcon = FaEnvelopeIcon as unknown as React.ComponentType<React.SVGProps<SVGSVGElement>>;
const MapMarkerIcon = FaMapMarkerAltIcon as unknown as React.ComponentType<React.SVGProps<SVGSVGElement>>;
const PhoneIcon = FaPhoneIcon as unknown as React.ComponentType<React.SVGProps<SVGSVGElement>>;

const ContactContainer = styled.div`
  max-width: 1000px;
  margin: 0 auto;
  padding: 2rem;
  text-align: center;
`;

const Title = styled.h1`
  font-size: 2.5rem;
  color: #E9E9E9;
  margin-bottom: 2rem;
`;

const Subtitle = styled.p`
  font-size: 1.2rem;
  color: #E9E9E9;
  margin-bottom: 3rem;
  max-width: 700px;
  margin-left: auto;
  margin-right: auto;
`;

const ContactInfo = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 2rem;
  margin-bottom: 3rem;
`;

interface InfoItemProps {
  as?: React.ElementType;
  onClick?: () => void;
  style?: React.CSSProperties;
  children: React.ReactNode;
}

const InfoItem = styled.div<InfoItemProps>`
  display: flex;
  align-items: center;
  gap: 1rem;
  font-size: 1.1rem;
  color: ${({ theme }) => theme.colors.dark};
  cursor: ${({ onClick }) => (onClick ? 'pointer' : 'default')};
  background: ${({ theme }) => theme.colors.light};
  border: 1px solid ${({ theme }) => theme.colors.lightGray};
  border-radius: 8px;
  padding: 1rem 1.5rem;
  transition: all 0.3s ease;
  min-width: 300px;
  justify-content: flex-start;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  }
  
  svg {
    font-size: 1.5rem;
    flex-shrink: 0;
  }
  
  /* Specific icon colors */
  svg[data-icon="envelope"] {
    color: #D44638; /* Gmail red */
  }
  
  svg[data-icon*="phone"] {
    color: #34B7F1; /* Light blue */
  }
  
  svg[data-icon*="map-marker"] {
    color: #EA4335; /* Google Maps red */
  }
`;

const SocialIcons = styled.div`
  display: flex;
  justify-content: center;
  gap: 2rem;
  margin-top: 2rem;
`;

const SocialIcon = styled(motion.a)`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background: white;
  color: white;
  font-size: 1.8rem;
  transition: all 0.3s ease;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  
  &:hover {
    transform: translateY(-5px) scale(1.1);
  }
  
  &[href*="whatsapp"] {
    background: #25D366 !important;
    color: #000000 !important;
  }
  
  &[href*="instagram"] {
    background: linear-gradient(45deg, #405DE6, #5851DB, #833AB4, #C13584, #E1306C, #FD1D1D, #F56040, #F77737, #FCAF45);
  }
  
  &[href*="tiktok"] {
    background: #000000 !important;
  }
  
  &[href*="mailto:"] {
    background: #D44638 !important;
  }
`;

const Contact: React.FC = () => {
  return (
    <Container>
      <Section>
        <ContactContainer>
          <Title>Contáctame</Title>
          <Subtitle>
            ¿Tienes alguna pregunta o quieres más información? No dudes en ponerte en contacto conmigo a través de mis redes sociales o por cualquiera de los siguientes medios.
          </Subtitle>
          
          <ContactInfo>
            <InfoItem 
              as="button"
              onClick={() => {
                navigator.clipboard.writeText('taekwondofedericogtf@gmail.com');
                alert('¡Email copiado al portapapeles!');
              }}
            >
              <EmailIcon />
              <span>taekwondofedericogtf@gmail.com</span>
            </InfoItem>
          </ContactInfo>
          
          <div>
            <h3>Sígueme en mis redes</h3>
            <SocialIcons>
              <SocialIcon 
                href="https://wa.me/5491158021881"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ 
                  scale: 1.1,
                  rotate: [0, -10, 10, -10, 0],
                  transition: { duration: 0.5 }
                }}
                whileTap={{ scale: 0.9 }}
                aria-label="WhatsApp"
                title="Enviar mensaje por WhatsApp"
                style={{ background: '#25D366' }}
              >
                <WhatsAppIcon style={{ color: 'black' }} />
              </SocialIcon>
              <SocialIcon 
                href="https://www.instagram.com/landa_gtf" 
                target="_blank" 
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                aria-label="Instagram"
                title="Seguir en Instagram"
              >
                <InstagramIcon />
              </SocialIcon>
              <SocialIcon 
                href="https://www.tiktok.com/@landa_gtf" 
                target="_blank" 
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                aria-label="TikTok"
                title="Seguir en TikTok"
              >
                <TikTokIcon />
              </SocialIcon>
            </SocialIcons>
          </div>
        </ContactContainer>
      </Section>
    </Container>
  );
};

export default Contact;
