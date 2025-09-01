import React, { useState, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import './FAQ.css';

const FAQ = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, threshold: 0.1 });
  
  const [openItems, setOpenItems] = useState(new Set());

  const faqData = [
    {
      id: 1,
      question: 'Как быстро приедет мастер?',
      answer: 'Обычно мастер связывается с вами в течение 15 минут после подачи заявки и может приехать в тот же день. В экстренных случаях возможен выезд в течение 2-3 часов.'
    },
    {
      id: 2,
      question: 'Сколько стоят услуги?',
      answer: 'Стоимость зависит от типа техники и сложности ремонта. Диагностика стоит от 500 рублей, которые засчитываются в стоимость ремонта при его выполнении. Точную цену мастер озвучит после осмотра.'
    },
    {
      id: 3,
      question: 'Какая гарантия на ремонт?',
      answer: 'Мы предоставляем гарантию от 6 месяцев до 2 лет в зависимости от типа работ и замененных деталей. Гарантия распространяется как на работу мастера, так и на установленные запчасти.'
    },
    {
      id: 4,
      question: 'Как выбираются мастера?',
      answer: 'Все мастера проходят строгий отбор: проверяем опыт работы (минимум 5 лет), квалификацию, отзывы предыдущих клиентов. Каждый мастер имеет рейтинг, который формируется на основе качества работы.'
    },
    {
      id: 5,
      question: 'Какие способы оплаты доступны?',
      answer: 'Вы можете оплатить наличными мастеру, банковской картой или через мобильное приложение. Также доступна оплата по QR-коду и через системы быстрых платежей.'
    },
    {
      id: 6,
      question: 'Что делать, если техника не заработала после ремонта?',
      answer: 'Если в течение гарантийного периода возникли проблемы, связанные с выполненным ремонтом, мастер бесплатно устранит неисправность. Обратитесь в службу поддержки, и мы организуем повторный визит.'
    },
    {
      id: 7,
      question: 'Работаете ли вы в выходные и праздники?',
      answer: 'Да, наши мастера работают 7 дней в неделю, включая выходные и праздники. Служба поддержки также доступна круглосуточно для приема заявок.'
    },
    {
      id: 8,
      question: 'Нужно ли покупать запчасти самостоятельно?',
      answer: 'Нет, мастер привозит с собой наиболее распространенные запчасти. Если нужна редкая деталь, мастер закажет ее и приедет повторно. Все запчасти оригинальные с гарантией.'
    },
    {
      id: 9,
      question: 'Можно ли отменить заявку?',
      answer: 'Да, вы можете отменить заявку бесплатно до выезда мастера. Если мастер уже в пути, может взиматься компенсация за выезд согласно тарифам.'
    },
    {
      id: 10,
      question: 'Как отследить статус заказа?',
      answer: 'После подачи заявки вы получите SMS с номером заказа. В мобильном приложении можно отслеживать статус заказа в реальном времени, видеть местоположение мастера и время прибытия.'
    }
  ];

  const toggleItem = (id) => {
    const newOpenItems = new Set(openItems);
    if (newOpenItems.has(id)) {
      newOpenItems.delete(id);
    } else {
      newOpenItems.add(id);
    }
    setOpenItems(newOpenItems);
  };

  return (
    <div className="faq-page" ref={ref}>
      {/* Hero Section */}
      <section className="faq-hero section">
        <div className="container">
          <motion.div
            className="faq-hero-content"
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
            transition={{ duration: 0.6, type: "spring", stiffness: 100, damping: 20 }}
          >
            <h1 className="page-title">
              Часто задаваемые <span className="highlight shimmer">вопросы</span>
            </h1>
            <p className="page-subtitle">
              Найдите ответы на самые популярные вопросы о нашем сервисе
            </p>
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="faq-content section">
        <div className="container">
          <div className="faq-container">
            {faqData.map((item, index) => (
              <motion.div
                key={item.id}
                className="faq-item glass"
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 0.5, delay: index * 0.08, type: "spring", stiffness: 150, damping: 20 }}
              >
                <button
                  className="faq-question"
                  onClick={() => toggleItem(item.id)}
                  aria-expanded={openItems.has(item.id)}
                >
                  <h3>{item.question}</h3>
                  <motion.span
                    className="faq-toggle"
                    animate={{ rotate: openItems.has(item.id) ? 45 : 0 }}
                    transition={{ duration: 0.2, type: "spring", stiffness: 300, damping: 25 }}
                  >
                    +
                  </motion.span>
                </button>
                
                <AnimatePresence>
                  {openItems.has(item.id) && (
                    <motion.div
                      className="faq-answer"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                    >
                      <div className="faq-answer-content">
                        <p>{item.answer}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>

          {/* Contact CTA */}
          <motion.div
            className="faq-cta glass"
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            <h3>Не нашли ответ на свой вопрос?</h3>
            <p>Свяжитесь с нами, и мы поможем решить любую проблему</p>
            <div className="cta-actions">
              <a href="tel:+78123456789" className="btn btn-primary">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                Позвонить
              </a>
              <a href="/#contact" className="btn btn-secondary">
                Написать нам
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default FAQ;