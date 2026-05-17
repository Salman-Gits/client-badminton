import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Gallery from './components/Gallery';
import Schedule from './components/Schedule';
import Reviews from './components/Reviews';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="app">
      <Navbar />
      <main>
        <Hero />
        <Gallery />
        <Schedule />
        <Reviews />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
