import React from 'react';
import styled from 'styled-components';

const WhatsAppButtonContainer = styled.a`
  position: fixed;
  bottom: 2rem;
  right: 2rem;
  background-color: #25D366;
  color: white;
  width: 60px;
  height: 60px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2rem;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.2);
  transition: all 0.3s ease;
  z-index: 1000;
  text-decoration: none;
  
  &:hover {
    background-color: #128C7E;
    transform: translateY(-3px);
    box-shadow: 0 6px 15px rgba(0, 0, 0, 0.3);
  }
  
  &:active {
    transform: translateY(1px);
  }
`;

const WhatsAppButton: React.FC = () => {
  const phoneNumber = '541158021881';
  const message = 'Hola, me gustaría más información sobre sus servicios';
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <WhatsAppButtonContainer 
      href={whatsappUrl} 
      target="_blank" 
      rel="noopener noreferrer"
      aria-label="Chatear por WhatsApp"
    >
      <svg 
        width="32" 
        height="32" 
        viewBox="0 0 24 24" 
        fill="white"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.966-.273-.099-.471-.148-.67.15-.197.297-.767.963-.94 1.16-.173.199-.347.221-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.795-1.48-1.775-1.653-2.075-.173-.298-.018-.458.13-.606.136-.135.298-.354.446-.567.148-.213.198-.357.298-.595.099-.239.05-.446-.025-.624-.075-.178-.669-1.612-.917-2.207-.242-.579-.487-.5-.669-.508-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.361-.273.3-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.078 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.005-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.422 7.068h-.017c-1.77 0-3.525-.48-5.055-1.38l-.36-.214-3.754.99.998-3.646-.235-.37a11.93 11.93 0 01-1.818-6.36C2.9 5.903 7.3 1.5 12.78 1.5c3.2 0 6.196 1.25 8.452 3.52 2.256 2.27 3.499 5.29 3.499 8.504 0 5.38-4.366 9.926-9.76 10.026" />
      </svg>
    </WhatsAppButtonContainer>
  );
};

export default WhatsAppButton;
