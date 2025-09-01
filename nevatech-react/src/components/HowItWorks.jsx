import React from 'react';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import useResponsiveAnimations from '../hooks/useResponsiveAnimations';
import './HowItWorks.css';

const HowItWorks = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, threshold: 0.1 });
  const { motionVariants, staggerConfig, isMobile } = useResponsiveAnimations();

  const steps = [
    {
      number: '1',
      title: 'Опишите проблему',
      description: 'Расскажите, что случилось с техникой. Наша система подберет подходящего специалиста',
      details: ['Выберите тип техники', 'Опишите неисправность', 'Укажите удобное время']
    },
    {
      number: '2',
      title: 'Выберите мастера',
      description: 'Получите предложения от проверенных мастеров с рейтингом и отзывами',
      details: ['Проверка квалификации', 'Анализ рейтинга', 'Подтверждение доступности']
    },
    {
      number: '3',
      title: 'Отслеживайте прибытие',
      description: 'Следите за местоположением мастера в реальном времени, как в такси',
      details: ['Звонок мастера', 'GPS-отслеживание', 'Прибытие в срок']
    },
    {
      number: '4',
      title: 'Получите результат',
      description: 'Мастер починит технику, вы оплачиваете через приложение и оставляете отзыв',
      details: ['Бесплатная диагностика', 'Качественный ремонт', 'Гарантия до 2 лет']
    }
  ];

  return (
    <section className="how-it-works section" id="how-it-works" ref={ref}>
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="section-title">
            Как это <span className="highlight shimmer">работает</span>
          </h2>
          <p className="section-subtitle">
            Всего 4 простых шага до решения вашей проблемы
          </p>
        </motion.div>

        <div className="steps-container">
          <div className="steps-top-row">
            {steps.slice(0, 3).map((step, index) => (
              <motion.div
                key={step.number}
                className="step-item"
                variants={motionVariants.fadeIn}
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
                transition={{
                  ...motionVariants.fadeIn.visible.transition,
                  delay: index * staggerConfig.staggerChildren
                }}
              >
                <div className="step-card glass subtle-hover">
                  <div className="step-header">
                    <div className="step-number glass-strong">
                      {step.number}
                    </div>
                  </div>

                  <div className="step-content">
                    <h3 className="step-title">{step.title}</h3>
                    <p className="step-description">{step.description}</p>
                    
                    <div className="step-details">
                      {step.details.map((detail, detailIndex) => (
                        <div key={detail} className="detail-item glass">
                          <span className="detail-bullet">•</span>
                          {detail}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          
          <div className="steps-bottom-row">
            <motion.div
              className="step-item step-result"
              variants={motionVariants.fadeIn}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              transition={{
                ...motionVariants.fadeIn.visible.transition,
                delay: 3 * staggerConfig.staggerChildren
              }}
            >
              <div className="step-card glass subtle-hover">
                <div className="step-header">
                  <div className="step-number glass-strong">
                    {steps[3].number}
                  </div>
                </div>

                <div className="step-content">
                  <h3 className="step-title">{steps[3].title}</h3>
                  <p className="step-description">{steps[3].description}</p>
                  
                  <div className="step-details">
                    {steps[3].details.map((detail, detailIndex) => (
                      <div key={detail} className="detail-item glass">
                        <span className="detail-bullet">•</span>
                        {detail}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
            
            <motion.div
              className="process-summary glass-strong floating"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.8, delay: 1 }}
              whileHover={{ 
                scale: 1.02, 
                y: -5,
                boxShadow: "0 25px 50px rgba(52, 73, 102, 0.2)"
              }}
            >
              <div className="summary-content">
                <motion.div 
                  className="summary-icon"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                >
                  ⚡
                </motion.div>
                <div className="summary-text">
                  <h3>Среднее время выполнения</h3>
                  <motion.p
                    animate={{ 
                      color: [
                        "var(--primary-color)", 
                        "var(--secondary-color)", 
                        "var(--primary-color)"
                      ]
                    }}
                    transition={{ duration: 3, repeat: Infinity }}
                  >
                    От заявки до завершения ремонта — всего 2-4 часа
                  </motion.p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>


      </div>

      {/* Background Effects */}
      <motion.div
        className="process-decoration decoration-1"
        animate={{
          rotate: [0, 360],
          scale: [1, 1.3, 1],
          opacity: [0.3, 0.6, 0.3]
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      
      <motion.div
        className="process-decoration decoration-2"
        animate={{
          rotate: [360, 0],
          scale: [1, 1.2, 1],
          opacity: [0.2, 0.5, 0.2]
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 5
        }}
      />
    </section>
  );
};

export default HowItWorks;