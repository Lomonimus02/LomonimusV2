import React from 'react';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import './Benefits.css';

const Benefits = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, threshold: 0.1 });

  const benefitsColumn1 = [
    {
      title: 'Быстрый отклик',
      description: 'Мастер свяжется с вами в течение 15 минут'
    },
    {
      title: 'Проверенные мастера',
      description: 'Все специалисты имеют опыт работы от 5 лет'
    },
    {
      title: 'Гарантия качества',
      description: 'До 2 лет гарантии на выполненные работы'
    },
    {
      title: 'Честные цены',
      description: 'Прозрачное ценообразование без скрытых доплат'
    }
  ];

  const benefitsColumn2 = [
    {
      title: 'Поддержка 24/7',
      description: 'Круглосуточная служба поддержки клиентов'
    },
    {
      title: 'Безналичный расчет',
      description: 'Оплата картой или через мобильное приложение'
    },
    {
      title: 'Оригинальные запчасти',
      description: 'Используем только качественные комплектующие'
    },
    {
      title: 'Выезд в день обращения',
      description: 'Мастер приедет в удобное для вас время'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.5,
        type: "spring",
        stiffness: 150,
        damping: 20
      }
    }
  };

  const itemVariantsRight = {
    hidden: { opacity: 0, x: 30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.5,
        type: "spring",
        stiffness: 150,
        damping: 20
      }
    }
  };

  return (
    <section className="benefits section" id="benefits" ref={ref}>
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, type: "spring", stiffness: 100, damping: 20 }}
        >
          <h2 className="section-title">
            Почему выбирают <span className="highlight shimmer">НеваТех</span>
          </h2>
          <p className="section-subtitle">
            Преимущества нашего сервиса ремонта техники
          </p>
        </motion.div>

        <div className="checklist-container">
          <motion.div
            className="checklist-column"
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
          >
            {benefitsColumn1.map((benefit, index) => (
              <motion.div
                key={benefit.title}
                className="checklist-item glass subtle-hover"
                variants={itemVariants}
              >
                <div className="check-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="12" cy="12" r="10" stroke="var(--primary-color)" strokeWidth="2" fill="var(--primary-color)"/>
                    <path d="M9 12l2 2 4-4" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <div className="check-content">
                  <h4>{benefit.title}</h4>
                  <p>{benefit.description}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            className="checklist-column"
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
          >
            {benefitsColumn2.map((benefit, index) => (
              <motion.div
                key={benefit.title}
                className="checklist-item glass subtle-hover"
                variants={itemVariantsRight}
              >
                <div className="check-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="12" cy="12" r="10" stroke="var(--primary-color)" strokeWidth="2" fill="var(--primary-color)"/>
                    <path d="M9 12l2 2 4-4" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <div className="check-content">
                  <h4>{benefit.title}</h4>
                  <p>{benefit.description}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Benefits;