import React from 'react';
import Header from '../components/Header';
import HeroSlider from '../components/HeroSlider';
import PropertyListing from '../components/PropertyListing';
import Footer from '../components/Footer';

const HomePage = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <section id="home">
          <HeroSlider />
        </section>
        <PropertyListing />
      </main>
      <Footer />
    </div>
  );
};

export default HomePage;
