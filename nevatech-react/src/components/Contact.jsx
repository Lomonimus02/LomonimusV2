import React, { useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import './Contact.css';

const Contact = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, threshold: 0.1 });
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: '',
    description: ''
  });

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Handle form submission
  };

  const contactInfo = [
    {
      title: 'Телефон',
      value: '+7 (812) 123-45-67',
      description: 'Круглосуточная поддержка'
    },
    {
      title: 'Email',
      value: 'info@nevatech.ru',
      description: 'Ответим в течение часа'
    },
    {
      title: 'Адрес',
      value: 'Санкт-Петербург',
      description: 'Работаем по всему городу'
    },
    {
      title: 'Режим работы',
      value: '24/7',
      description: 'Без выходных и праздников'
    }
  ];

  return (
    <section className="contact section" id="contact" ref={ref}>
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, type: "spring", stiffness: 100, damping: 20 }}
        >
          <h2 className="section-title">
            Свяжитесь <span className="highlight shimmer">с нами</span>
          </h2>
          <p className="section-subtitle">
            Готовы помочь с ремонтом вашей техники прямо сейчас
          </p>
        </motion.div>

        <div className="contact-content">
          <motion.div
            className="contact-form-container"
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.6, delay: 0.15, type: "spring", stiffness: 120, damping: 20 }}
          >
            <motion.form 
              className="contact-form glass liquid-morph"
              onSubmit={handleSubmit}
              whileHover={{ scale: 1.005, y: -1 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
            >
              <h3>Оставить заявку</h3>
              
              <div className="form-group">
                <input
                  type="text"
                  name="name"
                  placeholder="Ваше имя"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="form-input glass"
                  required
                />
              </div>

              <div className="form-group">
                <input
                  type="tel"
                  name="phone"
                  placeholder="Телефон"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="form-input glass"
                  required
                />
              </div>

              <div className="form-group">
                <select
                  name="service"
                  value={formData.service}
                  onChange={handleInputChange}
                  className="form-input glass"
                  required
                >
                  <option value="">Выберите услугу</option>
                  <option value="washing-machine">Ремонт стиральных машин</option>
                  <option value="refrigerator">Ремонт холодильников</option>
                  <option value="stove">Ремонт плит и духовок</option>
                  <option value="dishwasher">Ремонт посудомоечных машин</option>
                  <option value="vacuum">Ремонт пылесосов</option>
                  <option value="tv">Ремонт телевизоров</option>
                </select>
              </div>

              <div className="form-group">
                <textarea
                  name="description"
                  placeholder="Опишите проблему"
                  value={formData.description}
                  onChange={handleInputChange}
                  className="form-input glass"
                  rows="4"
                />
              </div>

              <button
                type="submit"
                className="btn btn-primary"
              >
                Отправить заявку
              </button>
            </motion.form>
          </motion.div>

          <motion.div
            className="contact-info"
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <div className="info-grid">
              {contactInfo.map((info, index) => (
                <div key={info.title} className="info-card glass subtle-hover">
                  <div className="info-content">
                    <h4>{info.title}</h4>
                    <p className="info-value">{info.value}</p>
                    <p className="info-description">{info.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="emergency-contact glass-strong">
              <div className="emergency-content">
                <h4>Экстренный вызов</h4>
                <p>Для срочного ремонта звоните:</p>
                <a href="tel:+78121234567" className="emergency-phone">
                  +7 (812) 123-45-67
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;