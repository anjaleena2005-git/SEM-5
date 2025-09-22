import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Clients from './components/Clients';
import Portfolio from './components/Portfolio';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="App">
      {/* Hero Section must have id="home" for header link */}
      <div id="home">
        <Header />
        <Hero />
      </div>

      <About />
      <Services />
      <Clients />
      <Portfolio />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
