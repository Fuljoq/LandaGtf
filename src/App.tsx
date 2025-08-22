import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from 'styled-components';
import { GlobalStyles } from './styles/GlobalStyles';
import theme from './styles/theme';
import Navbar from './components/Navbar/Navbar';
import Home from './pages/Home';
import About from './pages/About';
import Classes from './pages/Classes/index';
import Contact from './pages/Contact';
import ParticlesBackground from './components/ParticlesBackground/ParticlesBackground';
import styled from 'styled-components';

const AppContainer = styled.div`
  position: relative;
  min-height: 100vh;
  background-color: #0a192f;
  color: #e6f1ff;
`;

const ContentWrapper = styled.div`
  position: relative;
  z-index: 1;
`;

function App() {
  return (
    <ThemeProvider theme={theme}>
      <GlobalStyles />
      <AppContainer>
        <ParticlesBackground />
        <ContentWrapper>
          <Router>
            <Navbar />
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/classes" element={<Classes />} />
              <Route path="/contact" element={<Contact />} />
            </Routes>
          </Router>
        </ContentWrapper>
      </AppContainer>
    </ThemeProvider>
  );
}

export default App;
