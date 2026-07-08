import { ThemeProvider } from 'styled-components';
import { theme } from './styles/theme';
import { GlobalStyle } from './styles/global';
import { BrowserRouter } from 'react-router-dom';
import { useEffect } from "react";

import AOS from "aos";
import "aos/dist/aos.css";

import Header from './components/header/index.jsx';
import Footer from './components/footer/index.jsx';

import Hero from "./components/Hero";
import Services from "./components/Services";
import About from "./components/About";
import Differentials from "./components/Differentials";
import Testimonials from "./components/Testimonials";
import CTA from "./components/CTA";

function App() {

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
    });
  }, []);

  return (
    <ThemeProvider theme={theme}>
      <BrowserRouter>
        <GlobalStyle />

        <Header />

        <main>
          <Hero />
          <Services />
          <About />
          <Differentials />
          <Testimonials />
          <CTA />
        </main>

        <Footer />
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;