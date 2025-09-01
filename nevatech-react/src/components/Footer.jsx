import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    services: [
      'Ремонт стиральных машин',
      'Ремонт холодильников',
      'Ремонт плит и духовок',
      'Ремонт посудомоечных машин'
    ],
    company: [
      { text: 'О компании', link: '/about' },
      { text: 'Наши мастера', link: '/#about' },
      { text: 'Отзывы клиентов', link: '/#contact' },
      { text: 'Вакансии', link: '/become-master' }
    ],
    support: [
      { text: 'Часто задаваемые вопросы', link: '/faq' },
      { text: 'Стать мастером', link: '/become-master' },
      { text: 'Личный кабинет', link: '/master-dashboard' },
      { text: 'Техническая поддержка', link: '#contact' }
    ]
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <motion.div
            className="footer-brand"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="footer-logo">
              <div className="logo-icon glass">⚙</div>
              <span className="logo-text">НеваТех</span>
            </div>
            <p className="footer-description">
              Современный сервис ремонта бытовой техники. 
              Быстро, качественно, с гарантией.
            </p>
            <div className="social-links">
              <a href="#" className="social-link glass">●</a>
              <a href="#" className="social-link glass">●</a>
              <a href="#" className="social-link glass">●</a>
            </div>
          </motion.div>

          <motion.div
            className="footer-links"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15, type: "spring", stiffness: 100, damping: 20 }}
            viewport={{ once: true }}
          >
            <div className="link-column">
              <h4>Услуги</h4>
              <ul>
                {footerLinks.services.map((link, index) => (
                  <motion.li 
                    key={link}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.08, type: "spring", stiffness: 150, damping: 20 }}
                    viewport={{ once: true }}
                  >
                    <motion.a 
                      href="#"
                      whileHover={{ x: 3, color: "var(--primary-color)" }}
                      transition={{ type: "spring", stiffness: 300, damping: 25 }}
                    >
                      {link}
                    </motion.a>
                  </motion.li>
                ))}
              </ul>
            </div>

            <div className="link-column">
              <h4>Компания</h4>
              <ul>
                {footerLinks.company.map((link, index) => (
                  <motion.li 
                    key={link.text}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.08, type: "spring", stiffness: 150, damping: 20 }}
                    viewport={{ once: true }}
                  >
                    {link.link.startsWith('/') ? (
                      <Link to={link.link}>
                        <motion.div
                          whileHover={{ x: 3, color: "var(--primary-color)" }}
                      transition={{ type: "spring", stiffness: 300, damping: 25 }}
                        >
                          {link.text}
                        </motion.div>
                      </Link>
                    ) : (
                      <motion.a 
                        href={link.link}
                        whileHover={{ x: 3, color: "var(--primary-color)" }}
                      transition={{ type: "spring", stiffness: 300, damping: 25 }}
                      >
                        {link.text}
                      </motion.a>
                    )}
                  </motion.li>
                ))}
              </ul>
            </div>

            <div className="link-column">
              <h4>Поддержка</h4>
              <ul>
                {footerLinks.support.map((link, index) => (
                  <motion.li 
                    key={link.text}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.08, type: "spring", stiffness: 150, damping: 20 }}
                    viewport={{ once: true }}
                  >
                    {link.link.startsWith('/') ? (
                      <Link to={link.link}>
                        <motion.div
                          whileHover={{ x: 3, color: "var(--primary-color)" }}
                      transition={{ type: "spring", stiffness: 300, damping: 25 }}
                        >
                          {link.text}
                        </motion.div>
                      </Link>
                    ) : (
                      <motion.a 
                        href={link.link}
                        whileHover={{ x: 3, color: "var(--primary-color)" }}
                      transition={{ type: "spring", stiffness: 300, damping: 25 }}
                      >
                        {link.text}
                      </motion.a>
                    )}
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>

          <motion.div
            className="footer-contact glass liquid-morph"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.02, y: -5 }}
          >
            <h4>Контакты</h4>
            <div className="contact-item">
              <a href="tel:+78121234567">+7 (812) 123-45-67</a>
            </div>
            <div className="contact-item">
              <a href="mailto:info@nevatech.ru">info@nevatech.ru</a>
            </div>
            <div className="contact-item">
              <span>Санкт-Петербург</span>
            </div>
            <div className="contact-item">
              <span>24/7 без выходных</span>
            </div>
          </motion.div>
        </div>

        <motion.div
          className="footer-bottom glass"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="footer-bottom-content">
            <p>&copy; {currentYear} НеваТех. Все права защищены.</p>
            <div className="footer-bottom-links">
              <motion.a 
                href="#"
                whileHover={{ color: "var(--primary-color)" }}
              >
                Политика конфиденциальности
              </motion.a>
              <motion.a 
                href="#"
                whileHover={{ color: "var(--primary-color)" }}
              >
                Пользовательское соглашение
              </motion.a>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Background Decoration */}
      <motion.div
        className="footer-decoration"
        animate={{
          rotate: [0, 360],
          scale: [1, 1.1, 1],
          opacity: [0.1, 0.3, 0.1]
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
    </footer>
  );
};

export default Footer;