import React, { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import './BecomeMaster.css';

const BecomeMaster = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, threshold: 0.1 });
  
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    experience: '',
    specialization: '',
    city: '',
    message: ''
  });

  const benefits = [
    {
      icon: '₽',
      title: 'Высокий доход',
      description: 'До 200,000₽ в месяц от выполнения заказов',
      color: 'var(--success-color)'
    },
    {
      icon: '⏱',
      title: 'Гибкий график',
      description: 'Работайте когда удобно, выбирайте заказы сами',
      color: 'var(--primary-color)'
    },
    {
      icon: '🔧',
      title: 'Поддержка 24/7',
      description: 'Техническая поддержка и помощь в сложных ситуациях',
      color: 'var(--secondary-color)'
    },
    {
      icon: '📋',
      title: 'Удобное приложение',
      description: 'Все заказы, навигация и общение в одном приложении',
      color: 'var(--accent-color)'
    },
    {
      icon: '●',
      title: 'Постоянные заказы',
      description: 'Стабильный поток клиентов без поиска работы',
      color: 'var(--primary-dark)'
    },
    {
      icon: '★',
      title: 'Рейтинговая система',
      description: 'Повышайте рейтинг и получайте больше заказов',
      color: 'var(--warning-color)'
    }
  ];

  const requirements = [
    'Опыт ремонта бытовой техники от 2 лет',
    'Наличие собственного инструмента',
    'Ответственность и пунктуальность',
    'Коммуникабельность и вежливость',
    'Готовность к обучению новым технологиям'
  ];

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Здесь будет логика отправки формы
  };

  return (
    <div className="become-master-page" ref={ref}>
      {/* Hero Section */}
      <section className="master-hero section">
        <div className="container">
          <motion.div
            className="master-hero-content"
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
            transition={{ duration: 0.8 }}
          >
            <div className="hero-badge glass">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" fill="var(--accent-color)"/>
              </svg>
              <span>Лучшие условия для мастеров</span>
            </div>
            
            <h1 className="master-hero-title">
              Стать мастером <span className="highlight shimmer">НеваТех</span>
            </h1>
            
            <p className="master-hero-subtitle">
              Присоединяйтесь к команде из <strong>500+ профессионалов</strong> и получайте
              <strong> стабильный доход до 200,000₽</strong> от ремонта бытовой техники
            </p>
            
            <div className="hero-stats">
              <div className="stat-item glass">
                <div className="stat-number">500+</div>
                <div className="stat-label">Мастеров</div>
              </div>
              <div className="stat-item glass">
                <div className="stat-number">98%</div>
                <div className="stat-label">Довольных клиентов</div>
              </div>
              <div className="stat-item glass">
                <div className="stat-number">24/7</div>
                <div className="stat-label">Поддержка</div>
              </div>
            </div>
            
            <div className="hero-actions">
              <a href="#master-application" className="btn btn-primary btn-large">
                <span>Подать заявку</span>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </a>
              <a href="#benefits" className="btn btn-secondary btn-large">
                <span>Узнать больше</span>
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="master-benefits section" id="benefits">
        <div className="container">
          <motion.div
            className="section-header"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h2 className="section-title">
              Преимущества работы с <span className="highlight shimmer">НеваТех</span>
            </h2>
            <p className="section-subtitle">
              Мы создали лучшие условия для профессиональных мастеров
            </p>
          </motion.div>

          <div className="benefits-grid">
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit.title}
                className="benefit-card glass subtle-hover"
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 0.6, delay: 0.1 * index }}
              >
                <div className="benefit-icon" style={{ color: benefit.color }}>{benefit.icon}</div>
                <h3 className="benefit-title">{benefit.title}</h3>
                <p className="benefit-description">{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Requirements Section */}
      <section className="master-requirements section">
        <div className="container">
          <motion.div
            className="section-header"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <h2 className="section-title">Требования к мастерам</h2>
            <p className="section-subtitle">
              Что нужно для работы в нашей команде
            </p>
          </motion.div>

          <motion.div
            className="requirements-list glass"
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            {requirements.map((requirement, index) => (
              <div key={index} className="requirement-item">
                <div className="requirement-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="12" cy="12" r="10" stroke="var(--primary-color)" strokeWidth="2" fill="var(--primary-color)"/>
                    <path d="M9 12l2 2 4-4" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <span>{requirement}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Application Form Section */}
      <section className="master-application section" id="master-application">
        <div className="container">
          <motion.div
            className="section-header"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <h2 className="section-title">Подать заявку</h2>
            <p className="section-subtitle">
              Заполните форму и мы свяжемся с вами в течение 24 часов
            </p>
          </motion.div>

          <motion.form
            className="application-form glass"
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
            transition={{ duration: 0.8, delay: 1 }}
          >
            <div className="form-grid">
              <div className="form-group">
                <label htmlFor="name">Полное имя *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="phone">Телефон *</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="experience">Опыт работы (лет) *</label>
                <select
                  id="experience"
                  name="experience"
                  value={formData.experience}
                  onChange={handleInputChange}
                  required
                >
                  <option value="">Выберите опыт</option>
                  <option value="2-5">2-5 лет</option>
                  <option value="5-10">5-10 лет</option>
                  <option value="10+">Более 10 лет</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="specialization">Специализация *</label>
                <select
                  id="specialization"
                  name="specialization"
                  value={formData.specialization}
                  onChange={handleInputChange}
                  required
                >
                  <option value="">Выберите специализацию</option>
                  <option value="washing-machines">Стиральные машины</option>
                  <option value="refrigerators">Холодильники</option>
                  <option value="dishwashers">Посудомоечные машины</option>
                  <option value="ovens">Духовые шкафы</option>
                  <option value="all">Все виды техники</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="city">Город *</label>
                <input
                  type="text"
                  id="city"
                  name="city"
                  value={formData.city}
                  onChange={handleInputChange}
                  placeholder="Санкт-Петербург"
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="message">Дополнительная информация</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                rows="4"
                placeholder="Расскажите о своем опыте, сертификатах, особых навыках..."
              ></textarea>
            </div>

            <button type="submit" className="btn btn-primary btn-large">
              Отправить заявку
            </button>
          </motion.form>
        </div>
      </section>
    </div>
  );
};

export default BecomeMaster;