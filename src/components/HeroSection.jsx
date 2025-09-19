import React, { useState, useEffect } from 'react';

const FurnitureHero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);

  const slides = [
    {
      title: "Luxury Living Redefined",
      subtitle: "Discover our exclusive collection of premium furniture",
      image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&h=600&fit=crop"
    },
    {
      title: "Modern Comfort",
      subtitle: "Where style meets functionality in perfect harmony",
      image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&h=600&fit=crop"
    },
    {
      title: "Timeless Elegance",
      subtitle: "Handcrafted pieces that define sophisticated living",
      image: "https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=800&h=600&fit=crop"
    }
  ];

  useEffect(() => {
    setIsLoaded(true);
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [slides.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <>
      <style>{`
        .hero-container {
          position: relative;
          height: 100vh;
          overflow: hidden;
          background: linear-gradient(135deg, #0f0f0f 0%, #1a1a1a 50%, #2d2d2d 100%);
          font-family: 'Arial', sans-serif;
        }

        .hero-background {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background-size: cover;
          background-position: center;
          transition: all 1.2s cubic-bezier(0.4, 0, 0.2, 1);
          transform: scale(1.1);
        }

        .hero-background::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: linear-gradient(
            45deg,
            rgba(0, 0, 0, 0.7) 0%,
            rgba(20, 20, 20, 0.6) 50%,
            rgba(40, 40, 40, 0.5) 100%
          );
          z-index: 1;
        }

        .hero-content {
          position: relative;
          z-index: 2;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          text-align: center;
          padding: 0 20px;
          max-width: 1200px;
          margin: 0 auto;
        }

        .content-wrapper {
          opacity: ${isLoaded ? '1' : '0'};
          transform: translateY(${isLoaded ? '0' : '30px'});
          transition: all 1s ease-out 0.3s;
        }

        .hero-subtitle {
          font-size: 1.2rem;
          color: #b0b0b0;
          margin-bottom: 20px;
          font-weight: 300;
          letter-spacing: 3px;
          text-transform: uppercase;
          opacity: 0.9;
        }

        .hero-title {
          font-size: 4.5rem;
          font-weight: 700;
          color: #ffffff;
          margin-bottom: 30px;
          line-height: 1.1;
          background: linear-gradient(45deg, #ffffff, #e0e0e0, #ffffff);
          background-size: 200% 200%;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          animation: shimmer 3s ease-in-out infinite;
        }

        @keyframes shimmer {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }

        .hero-description {
          font-size: 1.4rem;
          color: #cccccc;
          margin-bottom: 40px;
          font-weight: 300;
          max-width: 600px;
          margin-left: auto;
          margin-right: auto;
          line-height: 1.6;
        }

        .hero-buttons {
          display: flex;
          gap: 20px;
          justify-content: center;
          flex-wrap: wrap;
        }

        .btn-primary {
          padding: 16px 40px;
          background: linear-gradient(45deg, #333333, #4a4a4a);
          color: white;
          border: none;
          border-radius: 50px;
          font-size: 1.1rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          position: relative;
          overflow: hidden;
          text-decoration: none;
          display: inline-block;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
        }

        .btn-primary::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.1), transparent);
          transition: left 0.6s;
        }

        .btn-primary:hover::before {
          left: 100%;
        }

        .btn-primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 15px 40px rgba(0, 0, 0, 0.4);
          background: linear-gradient(45deg, #404040, #575757);
        }

        .btn-secondary {
          padding: 16px 40px;
          background: transparent;
          color: white;
          border: 2px solid #666666;
          border-radius: 50px;
          font-size: 1.1rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          text-decoration: none;
          display: inline-block;
        }

        .btn-secondary:hover {
          background: rgba(255, 255, 255, 0.1);
          border-color: #888888;
          transform: translateY(-2px);
        }

        .hero-nav {
          position: absolute;
          bottom: 40px;
          left: 50%;
          transform: translateX(-50%);
          z-index: 3;
          display: flex;
          gap: 15px;
        }

        .nav-dot {
          width: 12px;
          height: 12px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.3);
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .nav-dot.active {
          background: rgba(255, 255, 255, 0.9);
          transform: scale(1.2);
        }

        .hero-arrows {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          z-index: 3;
        }

        .arrow {
          background: rgba(255, 255, 255, 0.1);
          border: 2px solid rgba(255, 255, 255, 0.3);
          width: 60px;
          height: 60px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.3s ease;
          backdrop-filter: blur(10px);
        }

        .arrow:hover {
          background: rgba(255, 255, 255, 0.2);
          border-color: rgba(255, 255, 255, 0.5);
          transform: scale(1.1);
        }

        .arrow-left {
          left: 40px;
        }

        .arrow-right {
          right: 40px;
        }

        .floating-elements {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          pointer-events: none;
          z-index: 1;
        }

        .floating-element {
          position: absolute;
          background: rgba(255, 255, 255, 0.05);
          border-radius: 50%;
          animation: float 6s ease-in-out infinite;
        }

        .floating-element:nth-child(1) {
          width: 80px;
          height: 80px;
          top: 20%;
          left: 10%;
          animation-delay: 0s;
        }

        .floating-element:nth-child(2) {
          width: 120px;
          height: 120px;
          top: 60%;
          right: 15%;
          animation-delay: 2s;
        }

        .floating-element:nth-child(3) {
          width: 60px;
          height: 60px;
          bottom: 30%;
          left: 20%;
          animation-delay: 4s;
        }

        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(180deg); }
        }

        @media (max-width: 768px) {
          .hero-title {
            font-size: 3rem;
          }
          
          .hero-description {
            font-size: 1.2rem;
          }
          
          .hero-buttons {
            flex-direction: column;
            align-items: center;
          }
          
          .btn-primary, .btn-secondary {
            width: 100%;
            max-width: 280px;
          }
          
          .arrow {
            width: 50px;
            height: 50px;
          }
          
          .arrow-left {
            left: 20px;
          }
          
          .arrow-right {
            right: 20px;
          }
        }
      `}</style>

      <div className="hero-container">
        {/* Floating Background Elements */}
        <div className="floating-elements">
          <div className="floating-element"></div>
          <div className="floating-element"></div>
          <div className="floating-element"></div>
        </div>

        {/* Dynamic Background */}
        <div 
          className="hero-background"
          style={{
            backgroundImage: `url(${slides[currentSlide].image})`
          }}
        ></div>

        {/* Navigation Arrows */}
        <div className="hero-arrows arrow-left arrow" onClick={prevSlide}>
          <svg width="24" height="24" fill="white" viewBox="0 0 24 24">
            <path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"/>
          </svg>
        </div>
        <div className="hero-arrows arrow-right arrow" onClick={nextSlide}>
          <svg width="24" height="24" fill="white" viewBox="0 0 24 24">
            <path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"/>
          </svg>
        </div>

        {/* Main Content */}
        <div className="hero-content">
          <div className="content-wrapper">
            <div className="hero-subtitle">Premium Furniture Collection</div>
            <h1 className="hero-title">{slides[currentSlide].title}</h1>
            <p className="hero-description">
              {slides[currentSlide].subtitle}
            </p>
            <div className="hero-buttons">
              <button className="btn-primary">
                Explore Collection
              </button>
              <button className="btn-secondary">
                View Catalog
              </button>
            </div>
          </div>
        </div>

        {/* Slide Navigation */}
        <div className="hero-nav">
          {slides.map((_, index) => (
            <div
              key={index}
              className={`nav-dot ${index === currentSlide ? 'active' : ''}`}
              onClick={() => setCurrentSlide(index)}
            ></div>
          ))}
        </div>
      </div>
    </>
  );
};

export default FurnitureHero;