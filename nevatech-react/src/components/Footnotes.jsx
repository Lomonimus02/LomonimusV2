import React from 'react';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import './Footnotes.css';

const Footnotes = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, threshold: 0.1 });

  const footnotes = [
    {
      id: 1,
      text: 'Платформа находится в стадии разработки. Планируемый запуск — Q2 2024.'
    },
    {
      id: 2,
      text: 'Мобильное приложение будет доступно для iOS и Android. Бета-тестирование начнется в марте 2024.'
    },
    {
      id: 3,
      text: 'Все мастера проходят проверку документов, квалификации и получают рейтинг на основе отзывов клиентов.'
    },
    {
      id: 4,
      text: 'Цены формируются на основе сложности работы, времени выполнения и рыночных тарифов. Без скрытых доплат.'
    },
    {
      id: 5,
      text: 'GPS-трекинг мастера, уведомления о статусе заказа, примерное время прибытия — как в службах такси.'
    },
    {
      id: 6,
      text: 'Гарантия на выполненные работы от 30 дней до 1 года в зависимости от типа ремонта.'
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
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  return (
    <section className="footnotes section" id="footnotes" ref={ref}>
      <div className="container">
        <motion.div
          className="footnotes-content"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
        >
          <h3 className="footnotes-title">Примечания</h3>
          
          <motion.div
            className="footnotes-list"
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
          >
            {footnotes.map((footnote) => (
              <motion.div
                key={footnote.id}
                className="footnote-item glass subtle-hover"
                variants={itemVariants}
                id={`footnote-${footnote.id}`}
              >
                <span className="footnote-number">{footnote.id}</span>
                <p className="footnote-text">{footnote.text}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Footnotes;