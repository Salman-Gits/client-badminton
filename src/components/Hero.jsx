import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Play } from 'lucide-react';
import './Hero.css';

const slides = [
  {
    id: 1,
    image: '/assets/quotes-1.eb30cfad91d8ac73f6ee.jpeg',
    title: 'THE SUCCESS IS IN YOUR EFFORT',
    subtitle: 'Push your limits and dominate the court.',
    align: 'center'
  },
  {
    id: 2,
    image: '/assets/quotes-6.def4b146852df114fe76.webp',
    title: "The goal isn't a medal. The goal is to beat the best.",
    subtitle: '- PV Sindhu',
    align: 'left'
  },
  {
    id: 3,
    image: '/assets/quotes-3.b3a5f050edf6d1e0fdc9.jpg',
    title: 'STARTED PLAYING AT THE AGE OF 8',
    subtitle: 'Travelled 56 KMS daily to reach coaching camps on time.',
    align: 'right'
  }
];

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

  return (
    <section id="home" className="hero-section">
      {slides.map((slide, index) => (
        <div 
          key={slide.id} 
          className={`slide ${index === currentSlide ? 'active' : ''}`}
          style={{ backgroundImage: `url(${slide.image})` }}
        >
          <div className="slide-overlay"></div>
          <div className={`slide-content container align-${slide.align}`}>
            <div className="content-wrapper">
              <h1 className="animate-fade-in" style={{ animationDelay: '0.2s' }}>
                {slide.title}
              </h1>
              <p className="animate-fade-in" style={{ animationDelay: '0.4s' }}>
                {slide.subtitle}
              </p>
              <div className="btn-group animate-fade-in" style={{ animationDelay: '0.6s' }}>
                <a href="#training" className="btn-primary btn-pulse">Join Now</a>
                <a href="#gallery" className="btn-secondary">
                  <Play size={20} fill="currentColor" /> Watch Video
                </a>
              </div>
            </div>
          </div>
        </div>
      ))}

      <button className="slider-btn prev" onClick={prevSlide}>
        <ChevronLeft size={32} />
      </button>
      <button className="slider-btn next" onClick={nextSlide}>
        <ChevronRight size={32} />
      </button>

      <div className="slider-dots">
        {slides.map((_, index) => (
          <button 
            key={index}
            className={`dot ${index === currentSlide ? 'active' : ''}`}
            onClick={() => setCurrentSlide(index)}
          ></button>
        ))}
      </div>
    </section>
  );
};

export default Hero;
