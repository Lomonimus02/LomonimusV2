import React from 'react';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import './About.css';

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, threshold: 0.2 });

  const features = [
    {
      title: 'Проверенные мастера с рейтингом',
      description: 'Все специалисты проходят строгую проверку и имеют подтвержденную квалификацию',
      footnote: 3
    },
    {
      title: 'Прозрачное ценообразование',
      description: 'Фиксированные цены без скрытых доплат. Вы знаете стоимость заранее',
      footnote: 4
    },
    {
      title: 'Отслеживание заказа в реальном времени',
      description: 'Следите за статусом заказа и местоположением мастера через приложение',
      footnote: 5
    },
    {
      title: 'Гарантия на все виды работ',
      description: 'Предоставляем гарантию до 2 лет на выполненные работы и запчасти',
      footnote: 6
    }
  ];

  const techItems = [
    {
      title: 'Мобильное приложение',
      icon: (
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="5" y="2" width="14" height="20" rx="2" stroke="currentColor" strokeWidth="2"/>
          <path d="M12 18h.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      )
    },
    {
      title: 'GPS отслеживание',
      icon: (
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" stroke="currentColor" strokeWidth="2"/>
          <circle cx="12" cy="10" r="3" stroke="currentColor" strokeWidth="2"/>
        </svg>
      )
    },
    {
      title: 'Система рейтингов',
      icon: (
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <polygon points="12,2 15.09,8.26 22,9 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9 8.91,8.26" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
        </svg>
      )
    },
    {
      title: 'Безопасные платежи',
      icon: (
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="1" y="3" width="15" height="13" rx="2" stroke="currentColor" strokeWidth="2"/>
          <path d="M16 8l2-2 2 2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M20 6v7a2 2 0 0 1-2 2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M7 7h4M7 11h2" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        </svg>
      )
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 12
      }
    }
  };

  const textVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  };

  const visualVariants = {
    hidden: { opacity: 0, x: 50, scale: 0.8 },
    visible: {
      opacity: 1,
      x: 0,
      scale: 1,
      transition: {
        duration: 1,
        ease: "easeOut",
        delay: 0.3
      }
    }
  };

  return (
    <section className="about section" id="about" ref={ref}>
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
        >
          <motion.h2 
            className="section-title"
            animate={isInView ? {
              backgroundPosition: ['0% 50%', '100% 50%', '0% 50%']
            } : {}}
            transition={{ duration: 4, repeat: Infinity }}
          >
            Революция в мире <span className="highlight shimmer">ремонта</span>
          </motion.h2>
          <p className="section-subtitle">
            Мы создаем экосистему, где клиенты и мастера находят друг друга
            быстро и безопасно
          </p>
        </motion.div>

        <div className="about-content">
          <motion.div
            className="about-text"
            variants={textVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
          >
            <div className="text-card glass subtle-hover">
              <h3>Будущее уже здесь</h3>
              <p>
                НеваТех — это не просто сервис ремонта. Это платформа нового поколения,
                которая объединяет лучших мастеров города с теми, кому нужна помощь<sup><a href="#footnote-1" className="footnote-link">1</a></sup>.
              </p>
              <p>
                Скоро запустим мобильное приложение, которое сделает вызов мастера
                таким же простым, как заказ такси<sup><a href="#footnote-2" className="footnote-link">2</a></sup>.
              </p>
              <ul className="feature-list">
                <li>Проверенные мастера с рейтингом<sup><a href="#footnote-3" className="footnote-link">3</a></sup></li>
                <li>Прозрачное ценообразование<sup><a href="#footnote-4" className="footnote-link">4</a></sup></li>
                <li>Отслеживание заказа в реальном времени<sup><a href="#footnote-5" className="footnote-link">5</a></sup></li>
                <li>Гарантия на все виды работ<sup><a href="#footnote-6" className="footnote-link">6</a></sup></li>
              </ul>
            </div>


          </motion.div>

          <motion.div
            className="about-visual"
            variants={visualVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
          >
            <div className="tech-grid">
              {techItems.map((item, index) => (
                <motion.div
                  key={item.title}
                  className="tech-item glass subtle-hover"
                  variants={itemVariants}
                  initial="hidden"
                  animate={isInView ? "visible" : "hidden"}
                  transition={{ delay: 0.4 + index * 0.1 }}
                >
                  <div className="tech-icon">
                    {item.icon}
                  </div>
                  <span className="tech-title">{item.title}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>


    </section>
  );
};

export default About;