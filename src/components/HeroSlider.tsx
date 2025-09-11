import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Building } from 'lucide-react';

const HeroSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      id: 1,
      image: 'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop',
      title: 'Premium Apartments in Whitefield',
      subtitle: 'Starting from ₹85 Lakhs',
      description: 'Luxury 2 & 3 BHK apartments with modern amenities'
    },
    {
      id: 2,
      image: 'https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop',
      title: 'Independent Villas in Sarjapur',
      subtitle: 'Starting from ₹1.2 Crores',
      description: '4 BHK independent villas with private gardens'
    },
    {
      id: 3,
      image: 'https://images.pexels.com/photos/1029599/pexels-photo-1029599.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop',
      title: 'Commercial Spaces in Electronic City',
      subtitle: 'Starting from ₹50 Lakhs',
      description: 'Prime commercial properties for your business'
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);


  return (
    <div className="relative h-[250px] md:h-[600px] overflow-hidden">
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-transform duration-500 ease-in-out ${
            index === currentSlide ? 'translate-x-0' : 
            index < currentSlide ? '-translate-x-full' : 'translate-x-full'
          }`}
        >
          <div
            className="w-full h-full bg-cover bg-center relative"
            style={{ backgroundImage: `url(${slide.image})` }}
          >
            <div className="absolute inset-0 bg-black bg-opacity-40"></div>
            <div className="absolute inset-0 flex items-center justify-center">
               <div className="text-center text-white max-w-2xl px-4 mx-auto">
                 <h1 className="text-2xl md:text-5xl lg:text-6xl font-bold mb-2 md:mb-4 leading-tight">
                   {slide.title}
                 </h1>
                 <p className="text-base md:text-2xl lg:text-3xl mb-2 md:mb-4 text-yellow-400 font-semibold">
                   {slide.subtitle}
                 </p>
                 <p className="text-sm md:text-xl lg:text-2xl mb-4 md:mb-8 opacity-90 max-w-xl mx-auto">
                   {slide.description}
                 </p>
               </div>
            </div>
          </div>
        </div>
      ))}


      {/* Slide indicators */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-all ${
              index === currentSlide ? 'bg-white' : 'bg-white bg-opacity-50'
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default HeroSlider;