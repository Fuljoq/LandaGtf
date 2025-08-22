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

const VideoContainer = styled.div`
  margin: 3rem 0;
  text-align: center;
`;

const VideoTitle = styled.h2`
  margin-bottom: 1.5rem;
  color: #E9E9E9;
`;

const VideoGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  margin-top: 1.5rem;
`;

const VideoWrapper = styled.div`
  width: 100%;
  max-width: 325px;
  margin: 0 auto;
  
  iframe {
    width: 100%;
    aspect-ratio: 9/16;
    border-radius: 8px;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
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

        <VideoContainer>
          <VideoTitle>Nuestros Videos</VideoTitle>
          <VideoGrid>
            <div>
              <VideoWrapper>
                <blockquote 
                  className="tiktok-embed" 
                  cite="https://www.tiktok.com/@landa_gtf/video/7499590118999641399"
                  data-video-id="7499590118999641399"
                >
                  <section>
                    <a 
                      target="_blank" 
                      rel="noopener noreferrer"
                      title="@landa_gtf" 
                      href="https://www.tiktok.com/@landa_gtf"
                    >
                      @landa_gtf
                    </a>
                    <p>¡Entrenamiento en acción! 💥 #Taekwondo #Entrenamiento</p>
                  </section>
                </blockquote>
              </VideoWrapper>
            </div>
            
            <div>
              <VideoWrapper>
                <blockquote 
                  className="tiktok-embed" 
                  cite="https://www.tiktok.com/@landa_gtf/video/7504422996199623991"
                  data-video-id="7504422996199623991"
                >
                  <section>
                    <a 
                      target="_blank" 
                      rel="noopener noreferrer"
                      title="@landa_gtf" 
                      href="https://www.tiktok.com/@landa_gtf"
                    >
                      @landa_gtf
                    </a>
                    <p>Más acción del entrenamiento 💪 #Taekwondo #Deporte</p>
                  </section>
                </blockquote>
              </VideoWrapper>
            </div>
          </VideoGrid>
        </VideoContainer>
      </Section>
    </Container>
  );
};

export default Classes;
