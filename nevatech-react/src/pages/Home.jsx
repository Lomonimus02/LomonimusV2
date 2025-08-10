import React from 'react';
import Hero from '../components/Hero';
import About from '../components/About';
import Services from '../components/Services';
import HowItWorks from '../components/HowItWorks';
import Benefits from '../components/Benefits';
import AppPreview from '../components/AppPreview';
import Contact from '../components/Contact';
import Footnotes from '../components/Footnotes';

const Home = () => {
  return (
    <>
      <Hero />
      <About />
      <Services />
      <HowItWorks />
      <Benefits />
      <AppPreview />
      <Contact />
      <Footnotes />
    </>
  );
};

export default Home;