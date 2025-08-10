import React, { useState, useEffect } from 'react';
import { motion, useAnimation, useScroll, useTransform } from 'framer-motion';
import './Hero.css';

const Hero = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const controls = useAnimation();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 150]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const navbarHeight = 80;
      const targetPosition = element.offsetTop - navbarHeight;
      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
    }
  };

  const handleCallMaster = () => {
    scrollToSection('contact');
  };

  const stats = [
    { number: '500+', label: 'Мастеров' },
    { number: '24/7', label: 'Поддержка' },
    { number: '15 мин', label: 'Ответ' }
  ];

  const features = [
    {
      title: 'Быстрый вызов',
      description: 'Мастер свяжется с вами в течение 15 минут'
    },
    {
      title: 'GPS отслеживание',
      description: 'Следите за мастером в реальном времени'
    },
    {
      title: 'Гарантия качества',
      description: 'До 2 лет гарантии на все работы'
    }
  ];

  return (
    <section className="hero" id="hero">

      <div className="hero-container">
        <div className="hero-content">
          {/* Main Title - Always First */}
          <div className="hero-main-content">
            {/* Mobile Company Info */}
            <div className="mobile-company-intro">
              <div className="company-badge glass">
                <span className="brand-text">НеваТех</span>
                <span className="company-tagline">Сервис ремонта №1 в СПб</span>
              </div>
            </div>

            {/* Main Title */}
            <h1 className="hero-title">
              <span className="mobile-title">
                Ремонт бытовой техники
                <span className="highlight">за 15 минут</span>
              </span>
              <span className="desktop-title">
                Ремонт техники<br />
                <span className="highlight">как вызов такси</span>
              </span>
            </h1>
            
            {/* Subtitle/Description */}
            <p className="hero-subtitle">
              <span className="mobile-description">
                Профессиональные мастера приедут к вам домой и починят любую технику.
                Гарантия до 2 лет на все работы.
              </span>
              <span className="desktop-description">
                Быстро найдем проверенного мастера для ремонта вашей бытовой техники.
                Один клик — и специалист уже в пути!
              </span>
            </p>
          </div>

          {/* Action Buttons */}
          <div className="hero-buttons">
            <button
              className="btn btn-primary"
              onClick={handleCallMaster}
            >
              Вызвать мастера
            </button>
            
            <button
              className="btn btn-secondary glass"
              onClick={() => scrollToSection('about')}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path 
                  d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" 
                  stroke="currentColor" 
                  strokeWidth="2" 
                  strokeLinecap="round" 
                  strokeLinejoin="round"
                />
              </svg>
              Как это работает
            </button>
          </div>

          {/* Stats */}
          <div className="hero-stats">
            {stats.map((stat, index) => (
              <div key={stat.label} className="stat-item glass">
                <span className="stat-number">{stat.number}</span>
                <span className="stat-label">{stat.label}</span>
              </div>
            ))}
          </div>

          {/* Mobile Info Cards */}
          <div className="mobile-info-cards">
            {features.map((feature, index) => (
              <div key={feature.title} className="mobile-info-card glass">
                <h4>{feature.title}</h4>
                <p>{feature.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Hero Visual */}
        <div className="hero-visual">
          <div className="phone-mockup-container">
            <div className="phone-mockup glass-strong">
              {/* Phone Screen Content */}
              <div className="phone-screen">
                <div className="screen-header glass">
                  <div className="status-bar">
                    <span className="time">12:34</span>
                    <div className="indicators">
                      <span className="signal">●●●</span>
                      <span className="battery">█</span>
                    </div>
                  </div>
                </div>

                <div className="screen-content">
                  {/* Map Area */}
                  <div className="map-container">
                    <div className="map-background" />
                    
                    {/* Master Marker */}
                    <div className="master-marker">
                      <div className="marker-icon">⚙</div>
                    </div>

                    {/* Customer Marker */}
                    <div className="customer-marker">
                      <div className="marker-icon">●</div>
                    </div>

                    {/* Route Line */}
                    <div className="route-line" />
                  </div>

                  {/* Bottom Card */}
                  <div className="master-card glass-strong">
                    <div className="master-info">
                      <div className="master-avatar">⚙</div>
                      <div className="master-details">
                        <h4>Иван М.</h4>
                        <p>Мастер по ремонту</p>
                        <div className="rating">
                          {[...Array(5)].map((_, i) => (
                            <span key={i} className="star">★</span>
                          ))}
                        </div>
                      </div>
                    </div>
                    
                    <div className="eta-info">
                      <span className="eta-label">Прибытие через:</span>
                      <span className="eta-time">12 мин</span>
                    </div>

                    <button className="call-button glass">
                      Позвонить
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;