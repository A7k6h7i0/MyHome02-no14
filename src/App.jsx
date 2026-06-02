import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import Gallery from './components/Gallery';
import Listings from './components/Listings';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';

function App() {
  return (
    <div className="app-wrapper">
      <Header />
      <main>
        <Hero />
        <Features />
        <Gallery />
        <Listings />
        <Testimonials />
      </main>
      <Footer />
    </div>
  );
}

export default App;
