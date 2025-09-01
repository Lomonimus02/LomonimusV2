import React, { useState, useEffect } from 'react';
import { motion, useAnimation, useScroll, useTransform } from 'framer-motion';
import useResponsiveAnimations from '../hooks/useResponsiveAnimations';
import './Hero.css';

const Hero = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const controls = useAnimation();
  const { scrollY } = useScroll();
  const { isMobile, motionVariants, animationConfig } = useResponsiveAnimations();

  // Адаптивные параметры parallax
  const parallaxRange = isMobile ? [0, 200] : [0, 500];
  const parallaxOffset = isMobile ? [0, 50] : [0, 150];
  const y = useTransform(scrollY, parallaxRange, parallaxOffset);
  const opacity = useTransform(scrollY, [0, isMobile ? 200 : 300], [1, 0]);

  useEffect(() => {
    let ticking = false;
    let lastTime = 0;

    const handleMouseMove = (e) => {
      const now = performance.now();
      // Throttle to max 30fps for mouse tracking
      if (now - lastTime < 33) return;

      if (!ticking) {
        requestAnimationFrame(() => {
          setMousePosition({
            x: (e.clientX / window.innerWidth) * 100,
            y: (e.clientY / window.innerHeight) * 100
          });
          ticking = false;
          lastTime = now;
        });
        ticking = true;
      }
    };

    // Only add mouse tracking on desktop
    const isMobile = window.innerWidth <= 768;
    if (!isMobile) {
      window.addEventListener('mousemove', handleMouseMove, { passive: true });
    }

    return () => {
      if (!isMobile) {
        window.removeEventListener('mousemove', handleMouseMove);
      }
    };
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

  // Убираем неиспользуемый массив features

  return (
    <section className="hero" id="hero">
      <div className="container">
        <div className="hero-container">
          <div className="hero-content">
          {/* Main Title - Always First */}
          <div className="hero-main-content">
            {/* Main Title - Единый для всех устройств */}
            <h1 className="hero-title">
              Ремонт техники<br />
              <span className="highlight">как вызов такси</span>
            </h1>

            {/* Subtitle/Description - Единое для всех устройств */}
            <p className="hero-subtitle">
              Быстро найдем проверенного мастера для ремонта вашей бытовой техники.
              Один клик — и специалист уже в пути!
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

          {/* Убираем дублирующие мобильные карточки - информация уже есть в статистике */}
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
      </div>
    </section>
  );
};

export default Hero;