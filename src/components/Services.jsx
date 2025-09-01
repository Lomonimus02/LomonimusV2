import React from 'react';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import './Services.css';

const Services = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, threshold: 0.1 });

  const services = [
    {
      title: 'Стиральные машины',
      description: 'Ремонт любых неисправностей стиральных машин всех брендов',
      price: 'от 1500 ₽',
      features: ['Замена подшипников', 'Ремонт электроники', 'Чистка и профилактика']
    },
    {
      title: 'Холодильники',
      description: 'Восстановление работы холодильного оборудования на дому',
      price: 'от 2000 ₽',
      features: ['Заправка фреоном', 'Замена компрессора', 'Ремонт терморегулятора']
    },
    {
      title: 'Плиты и духовки',
      description: 'Ремонт газовых и электрических плит, встраиваемых духовок',
      price: 'от 1200 ₽',
      features: ['Замена конфорок', 'Ремонт духовки', 'Настройка газа']
    },
    {
      title: 'Посудомоечные машины',
      description: 'Устранение неисправностей посудомоечного оборудования',
      price: 'от 1800 ₽',
      features: ['Замена насоса', 'Чистка форсунок', 'Ремонт электроники']
    },
    {
      title: 'Пылесосы',
      description: 'Восстановление всех типов пылесосов и моющих агрегатов',
      price: 'от 800 ₽',
      features: ['Замена фильтров', 'Ремонт двигателя', 'Замена шлангов']
    },
    {
      title: 'Телевизоры',
      description: 'Диагностика и ремонт ЖК, LED, OLED телевизоров',
      price: 'от 2500 ₽',
      features: ['Замена матрицы', 'Ремонт блока питания', 'Настройка изображения']
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 15
      }
    }
  };

  return (
    <section className="services section" id="services" ref={ref}>
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, type: "spring", stiffness: 100, damping: 20 }}
        >
          <h2 className="section-title">
            Что мы <span className="highlight shimmer">ремонтируем</span>
          </h2>
          <p className="section-subtitle">
            Наши мастера работают со всеми видами бытовой техники
          </p>
        </motion.div>

        <motion.div
          className="services-grid"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {services.map((service, index) => (
            <div key={service.title} className="service-card glass subtle-hover">
              <div className="service-icon">
                <div className="icon-placeholder">●</div>
              </div>
              
              <div className="service-content">
                <h3 className="service-title">{service.title}</h3>
                <p className="service-description">{service.description}</p>
                
                <div className="service-features">
                  {service.features.map((feature, featureIndex) => (
                    <span key={feature} className="feature-tag glass">
                      {feature}
                    </span>
                  ))}
                </div>
              </div>
              
              <div className="service-footer">
                <div className="service-price">
                  {service.price}
                </div>
                
                <button className="service-button glass">
                  Заказать
                </button>
              </div>
            </div>
          ))}
        </motion.div>

        <motion.div
          className="services-cta"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <div className="cta-card glass-strong subtle-hover">
            <h3>Не нашли нужную услугу?</h3>
            <p>Мы ремонтируем любую бытовую технику. Свяжитесь с нами для консультации!</p>
            <button className="btn btn-primary">
              Получить консультацию
            </button>
          </div>
        </motion.div>
      </div>


    </section>
  );
};

export default Services;