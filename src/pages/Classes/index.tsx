import React, { useEffect, useRef } from 'react';
import { Container, Section } from '../Home/HomeElements';
import styled from 'styled-components';

declare global {
  interface Window {
    tiktok?: {
      ready: () => void;
    };
  }
}

const ScheduleContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 2rem;
  margin: 2rem 0;
`;

const ScheduleDay = styled.div`
  background: #2D2D2D;  /* Darker background for better contrast */
  border-radius: 8px;
  padding: 1.5rem;
  flex: 1;
  min-width: 250px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
`;

const DayTitle = styled.h3`
  color: #E9E9E9;
  margin-bottom: 1rem;
  text-align: center;
`;

const TimeSlot = styled.p`
  margin: 0.5rem 0;
  padding: 0.5rem;
  background: rgba(255, 255, 255, 0.1);
  color: #E9E9E9;
  border-radius: 4px;
  text-align: center;
`;

const TrainingContainer = styled.div`
  margin: 3rem 0;
  text-align: center;
`;

const TrainingTitle = styled.h2`
  margin: 2.5rem auto;
  color: #E9E9E9;
  font-size: 2.5rem;
  text-align: center;
  width: 100%;
  padding: 1rem 0;
`;

const TrainingGrid = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2rem;
  margin-top: 1.5rem;
`;

const TrainingButton = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  max-width: 400px;
  padding: 1.5rem 2rem;
  font-size: 1.8rem;
  font-weight: 600;
  color: white;
  background: linear-gradient(45deg, #ff4d4d, #f9cb28);
  border: none;
  border-radius: 12px;
  cursor: pointer;
  text-decoration: none;
  transition: all 0.3s ease;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
  
  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.3);
  }
  
  &:active {
    transform: translateY(0);
  }
`;

const Classes: React.FC = () => {
  const videoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Cargar el script de TikTok solo en el cliente
    const loadTikTokScript = () => {
      const script = document.createElement('script');
      script.src = 'https://www.tiktok.com/embed.js';
      script.async = true;
      script.onload = () => {
        // Forzar la inicialización de los embeds después de cargar el script
        if (window.tiktok) {
          window.tiktok.ready = () => {
            const tiktokEmbeds = document.querySelectorAll('.tiktok-embed');
            tiktokEmbeds.forEach(embed => {
              if (!embed.hasAttribute('data-embed-loaded')) {
                embed.setAttribute('data-embed-loaded', 'true');
              }
            });
          };
        }
      };
      
      // Asegurarse de que el script se cargue solo una vez
      if (!document.querySelector('script[src="https://www.tiktok.com/embed.js"]')) {
        document.body.appendChild(script);
      }
      
      return script;
    };
    
    const script = loadTikTokScript();
    
    return () => {
      // Limpiar el script si el componente se desmonta
      if (script && document.body.contains(script)) {
        document.body.removeChild(script);
      }
    };
  }, []);
  return (
    <Container>
      <Section>
        <h1>Horarios de Clases</h1>
        <ScheduleContainer>
          <ScheduleDay>
            <DayTitle>Martes</DayTitle>
            <TimeSlot>17:00 - 18:00</TimeSlot>
          </ScheduleDay>
          
          <ScheduleDay>
            <DayTitle>Jueves</DayTitle>
            <TimeSlot>17:00 - 18:00</TimeSlot>
          </ScheduleDay>
        </ScheduleContainer>

        <TrainingContainer>
          <TrainingTitle>Nuestros Entrenamientos</TrainingTitle>
          <TrainingGrid>
            <TrainingButton 
              href="https://www.tiktok.com/@landa_gtf/video/7499590118999641399" 
              target="_blank" 
              rel="noopener noreferrer"
            >
              Entrenamiento 1
            </TrainingButton>
            
            <TrainingButton 
              href="https://www.tiktok.com/@landa_gtf/video/7504422996199623991" 
              target="_blank" 
              rel="noopener noreferrer"
            >
              Entrenamiento 2
            </TrainingButton>
          </TrainingGrid>
        </TrainingContainer>
      </Section>
    </Container>
  );
};

export default Classes;
