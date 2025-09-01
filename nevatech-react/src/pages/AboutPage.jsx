import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import './AboutPage.css';

const AboutPage = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, threshold: 0.1 });

  const values = [
    {
      icon: '●',
      title: 'Качество',
      description: 'Мы работаем только с проверенными мастерами и гарантируем высокое качество всех услуг',
      color: 'var(--primary-color)'
    },
    {
      icon: '⚡',
      title: 'Скорость',
      description: 'Быстрый отклик на заявки и оперативное выполнение ремонтных работ',
      color: 'var(--warning-color)'
    },
    {
      icon: '◆',
      title: 'Надежность',
      description: 'Прозрачные условия работы, честные цены и гарантия на все виды услуг',
      color: 'var(--success-color)'
    },
    {
      icon: '◇',
      title: 'Инновации',
      description: 'Современные технологии для удобства клиентов и эффективности мастеров',
      color: 'var(--accent-color)'
    }
  ];

  const stats = [
    { number: '500+', label: 'Мастеров в команде' },
    { number: '10,000+', label: 'Довольных клиентов' },
    { number: '98%', label: 'Успешных ремонтов' },
    { number: '24/7', label: 'Поддержка клиентов' }
  ];

  const team = [
    {
      name: 'Алексей Петров',
      position: 'Основатель и CEO',
      description: 'Опыт в IT и сфере услуг более 10 лет',
      avatar: 'АП',
      color: 'var(--primary-color)'
    },
    {
      name: 'Мария Иванова',
      position: 'Директор по развитию',
      description: 'Эксперт в области клиентского сервиса',
      avatar: 'МИ',
      color: 'var(--secondary-color)'
    },
    {
      name: 'Дмитрий Сидоров',
      position: 'Технический директор',
      description: 'Разработчик мобильных приложений',
      avatar: 'ДС',
      color: 'var(--accent-color)'
    }
  ];

  return (
    <div className="about-page" ref={ref}>
      {/* Hero Section */}
      <section className="about-hero section">
        <div className="container">
          <motion.div
            className="about-hero-content"
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="page-title">
              О компании <span className="highlight shimmer">НеваТех</span>
            </h1>
            <p className="page-subtitle">
              Мы создаем будущее ремонта бытовой техники, объединяя профессиональных 
              мастеров и клиентов через инновационные технологии
            </p>
          </motion.div>
        </div>
      </section>

      {/* Company Story */}
      <section className="company-story section">
        <div className="container">
          <div className="story-content">
            <motion.div
              className="story-text"
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <h2>Наша история</h2>
              <p>
                НеваТех была основана в 2023 году с простой, но амбициозной целью — 
                революционизировать сферу ремонта бытовой техники в Санкт-Петербурге. 
                Мы увидели, как сложно людям найти надежного мастера, а мастерам — 
                получить стабильный поток заказов.
              </p>
              <p>
                Наша команда разработчиков и экспертов по ремонту техники создала платформу, 
                которая решает эти проблемы. Мы объединили лучших мастеров города и 
                предоставили клиентам удобный способ получить качественный ремонт.
              </p>
            </motion.div>
            
            <motion.div
              className="story-visual"
              initial={{ opacity: 0, x: 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <div className="company-logo glass">
                <div className="logo-circle">
                  <div className="logo-gear">⚙</div>
                </div>
                <h3>НеваТех</h3>
                <p>Ремонт бытовой техники</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="company-values section">
        <div className="container">
          <motion.div
            className="section-header"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <h2 className="section-title">Наши ценности</h2>
            <p className="section-subtitle">
              Принципы, которыми мы руководствуемся в работе
            </p>
          </motion.div>

          <div className="values-grid">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                className="value-card glass subtle-hover"
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 0.6, delay: 0.8 + index * 0.1 }}
              >
                <div className="value-icon" style={{ color: value.color }}>{value.icon}</div>
                <h3 className="value-title">{value.title}</h3>
                <p className="value-description">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="company-stats section">
        <div className="container">
          <motion.div
            className="stats-content glass"
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
            transition={{ duration: 0.8, delay: 1.2 }}
          >
            <h2>НеваТех в цифрах</h2>
            <div className="stats-grid">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  className="stat-item"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.6, delay: 1.4 + index * 0.1 }}
                >
                  <div className="stat-number">{stat.number}</div>
                  <div className="stat-label">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Team */}
      <section className="company-team section">
        <div className="container">
          <motion.div
            className="section-header"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8, delay: 1.8 }}
          >
            <h2 className="section-title">Наша команда</h2>
            <p className="section-subtitle">
              Люди, которые делают НеваТех лучше каждый день
            </p>
          </motion.div>

          <div className="team-grid">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                className="team-card glass subtle-hover"
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 0.6, delay: 2 + index * 0.1 }}
              >
                <div className="member-avatar" style={{ backgroundColor: member.color, color: 'white' }}>{member.avatar}</div>
                <h3 className="member-name">{member.name}</h3>
                <p className="member-position">{member.position}</p>
                <p className="member-description">{member.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="company-mission section">
        <div className="container">
          <motion.div
            className="mission-content glass"
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
            transition={{ duration: 0.8, delay: 2.3 }}
          >
            <h2>Наша миссия</h2>
            <p>
              Сделать ремонт бытовой техники простым, быстрым и доступным для каждого. 
              Мы стремимся создать экосистему, где клиенты получают качественный сервис, 
              а мастера — стабильный доход и профессиональное развитие.
            </p>
            <div className="mission-cta">
              <a href="/#contact" className="btn btn-primary">
                Связаться с нами
              </a>
              <a href="/become-master" className="btn btn-secondary">
                Стать мастером
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;