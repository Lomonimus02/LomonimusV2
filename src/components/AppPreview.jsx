import React, { useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import useResponsiveAnimations from '../hooks/useResponsiveAnimations';
import './AppPreview.css';

const AppPreview = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, threshold: 0.1 });
  const { motionVariants, isMobile } = useResponsiveAnimations();

  const [email, setEmail] = useState('');

  const features = [
    {
      icon: (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="5" y="2" width="14" height="20" rx="2" stroke="currentColor" strokeWidth="2"/>
          <path d="M12 18h.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
      title: 'Интуитивный интерфейс',
      description: 'Простое и понятное приложение для всех возрастов'
    },
    {
      icon: (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" stroke="currentColor" strokeWidth="2"/>
          <circle cx="12" cy="10" r="3" stroke="currentColor" strokeWidth="2"/>
        </svg>
      ),
      title: 'Карта в реальном времени',
      description: 'Отслеживайте местоположение мастера на карте'
    },
    {
      icon: (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
      title: 'Чат с мастером',
      description: 'Общайтесь с специалистом прямо в приложении'
    },
    {
      icon: (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <polygon points="12,2 15.09,8.26 22,9 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9 8.91,8.26" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
        </svg>
      ),
      title: 'Система отзывов',
      description: 'Оценивайте работу мастеров и читайте отзывы'
    }
  ];

  const handleEmailSubmit = (e) => {
    e.preventDefault();
    console.log('Email submitted:', email);
    setEmail('');
    // Здесь будет логика отправки email
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.15
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.4,
        type: "spring",
        stiffness: 300,
        damping: 25
      }
    }
  };

  return (
    <section className="app-preview section" id="app-preview" ref={ref}>
      <div className="container">
        <div className="app-preview-content">
          <motion.div
            className="app-info"
            variants={motionVariants.slideInLeft}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            transition={{
              ...motionVariants.slideInLeft.visible.transition,
              delay: 0.1
            }}
          >
            <h2 className="section-title">
              Скоро: <span className="highlight shimmer">мобильное приложение</span>
            </h2>
            <p className="section-subtitle">
              Управляйте ремонтом техники прямо с телефона
            </p>
            
            <motion.div
              className="app-features"
              variants={containerVariants}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
            >
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  className="app-feature glass subtle-hover"
                  variants={itemVariants}
                >
                  <div className="feature-icon">
                    {feature.icon}
                  </div>
                  <div className="feature-text">
                    <h4>{feature.title}</h4>
                    <p>{feature.description}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
            
            <motion.div
              className="app-download glass"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <p className="download-text">Подпишитесь на уведомления о запуске:</p>
              <form className="notify-form" onSubmit={handleEmailSubmit}>
                <input
                  type="email"
                  placeholder="Ваш email"
                  className="email-input"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <button type="submit" className="btn btn-primary">
                  Уведомить меня
                </button>
              </form>
            </motion.div>
          </motion.div>
          
          <motion.div
            className="app-mockup"
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="phone-container">
              <svg width="380" height="600" viewBox="0 0 380 600" fill="none" xmlns="http://www.w3.org/2000/svg" className="phone-svg">
                {/* Phone outline */}
                <rect x="20" y="20" width="340" height="560" rx="40" stroke="var(--primary-color)" strokeWidth="4" fill="var(--bg-card)"/>
                {/* Screen */}
                <rect x="40" y="80" width="300" height="440" rx="20" fill="var(--bg-primary)"/>
                {/* Home indicator */}
                <rect x="170" y="540" width="40" height="4" rx="2" fill="var(--gray-400)"/>
                
                {/* App content */}
                <g className="app-content">
                  {/* Header */}
                  <rect x="50" y="100" width="280" height="50" rx="8" fill="var(--primary-color)"/>
                  <text x="190" y="130" textAnchor="middle" fill="white" fontSize="18" fontWeight="bold">НеваТех</text>

                  {/* Service cards */}
                  <rect x="60" y="170" width="120" height="100" rx="12" fill="var(--bg-secondary)" stroke="var(--primary-color)" strokeWidth="2"/>
                  <rect x="200" y="170" width="120" height="100" rx="12" fill="var(--bg-secondary)" stroke="var(--primary-color)" strokeWidth="2"/>
                  <rect x="60" y="290" width="120" height="100" rx="12" fill="var(--bg-secondary)" stroke="var(--primary-color)" strokeWidth="2"/>
                  <rect x="200" y="290" width="120" height="100" rx="12" fill="var(--bg-secondary)" stroke="var(--primary-color)" strokeWidth="2"/>

                  {/* Service icons */}
                  <text x="120" y="210" textAnchor="middle" fill="var(--primary-color)" fontSize="24">🧺</text>
                  <text x="120" y="235" textAnchor="middle" fill="var(--text-primary)" fontSize="12">Стиральная</text>
                  <text x="120" y="250" textAnchor="middle" fill="var(--text-primary)" fontSize="12">машина</text>

                  <text x="260" y="210" textAnchor="middle" fill="var(--primary-color)" fontSize="24">❄️</text>
                  <text x="260" y="235" textAnchor="middle" fill="var(--text-primary)" fontSize="12">Холодильник</text>

                  <text x="120" y="330" textAnchor="middle" fill="var(--primary-color)" fontSize="24">🍽️</text>
                  <text x="120" y="355" textAnchor="middle" fill="var(--text-primary)" fontSize="12">Посудомойка</text>

                  <text x="260" y="330" textAnchor="middle" fill="var(--primary-color)" fontSize="24">🔥</text>
                  <text x="260" y="355" textAnchor="middle" fill="var(--text-primary)" fontSize="12">Плита</text>

                  {/* Bottom navigation */}
                  <rect x="50" y="460" width="280" height="50" rx="8" fill="var(--bg-secondary)"/>
                  <circle cx="90" cy="485" r="10" fill="var(--primary-color)"/>
                  <circle cx="150" cy="485" r="10" fill="var(--gray-400)"/>
                  <circle cx="210" cy="485" r="10" fill="var(--gray-400)"/>
                  <circle cx="270" cy="485" r="10" fill="var(--gray-400)"/>
                </g>
              </svg>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AppPreview;