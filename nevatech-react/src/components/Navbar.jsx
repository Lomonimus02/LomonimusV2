import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    // Закрываем мобильное меню сразу для лучшего UX
    setIsMobileMenuOpen(false);

    const performScroll = () => {
      const element = document.getElementById(sectionId);
      if (element) {
        const navbarHeight = 80;
        const targetPosition = element.offsetTop - navbarHeight;

        // Используем более надежный метод скроллинга
        element.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
          inline: 'nearest'
        });

        // Fallback для старых браузеров
        setTimeout(() => {
          window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
          });
        }, 50);
      } else {
        console.warn(`Element with id "${sectionId}" not found`);
      }
    };

    // Если мы не на главной странице, сначала переходим на неё
    if (location.pathname !== '/') {
      navigate('/');
      // Увеличиваем задержку для надежности
      setTimeout(performScroll, 300);
    } else {
      // Если уже на главной странице, скроллим сразу
      performScroll();
    }
  };

  const navItems = [
    { id: 'about', label: 'О нас' },
    { id: 'services', label: 'Услуги' },
    { id: 'how-it-works', label: 'Как работаем' },
    { id: 'app-preview', label: 'Приложение' },
    { id: 'contact', label: 'Контакты' }
  ];

  const dropdownItems = [
    { href: '/become-master', label: 'Стать мастером' },
    { href: '/master-dashboard', label: 'Личный кабинет' }
  ];

  return (
    <motion.nav
      className={`navbar ${isScrolled ? 'scrolled' : ''}`}
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="navbar-container">
        {/* Logo */}
        <Link to="/" className="navbar-logo">
          <div className="logo-icon">
            <div className="logo-symbol">⚙</div>
          </div>
          <span className="logo-text">НеваТех</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="navbar-menu desktop-menu">
          {navItems.map((item, index) => (
            <motion.button
              key={item.id}
              className="nav-link"
              onClick={() => scrollToSection(item.id)}
              whileHover={{ scale: 1.01, y: -1 }}
              whileTap={{ scale: 0.99 }}
              initial={{ opacity: 0, y: -15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: index * 0.08 + 0.2,
                type: "spring",
                stiffness: 300,
                damping: 30
              }}
            >
              <span className="nav-link-text">{item.label}</span>
              <div className="nav-link-ripple" />
            </motion.button>
          ))}
          
          {/* Dropdown */}
          <div 
            className="nav-dropdown"
            onMouseEnter={() => setIsDropdownOpen(true)}
            onMouseLeave={() => setIsDropdownOpen(false)}
          >
            <motion.button
              className="nav-link dropdown-trigger"
              whileHover={{ scale: 1.01, y: -1 }}
              whileTap={{ scale: 0.99 }}
              initial={{ opacity: 0, y: -15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: navItems.length * 0.08 + 0.2,
                type: "spring",
                stiffness: 300,
                damping: 30
              }}
            >
              <span className="nav-link-text">Для мастеров</span>
              <motion.span 
                className="dropdown-arrow"
                animate={{ rotate: isDropdownOpen ? 180 : 0 }}
                transition={{ duration: 0.3 }}
              >
                ▼
              </motion.span>
              <div className="nav-link-ripple" />
            </motion.button>
            
            <AnimatePresence>
              {isDropdownOpen && (
                <motion.div
                  className="dropdown-menu"
                  initial={{ opacity: 0, y: -10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                >
                  {dropdownItems.map((item, index) => (
                    <motion.div key={item.href}>
                      <Link
                        to={item.href}
                        className="dropdown-link"
                        onClick={() => setIsDropdownOpen(false)}
                      >
                        <motion.div
                          whileHover={{ x: 5, backgroundColor: 'rgba(255, 255, 255, 0.1)' }}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.05 }}
                          style={{ padding: '8px 16px', borderRadius: '8px' }}
                        >
                          {item.label}
                        </motion.div>
                      </Link>
                    </motion.div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Mobile Menu Button */}
        <motion.button
          className={`mobile-menu-button ${isMobileMenuOpen ? 'active' : ''}`}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            delay: 0.3,
            type: "spring",
            stiffness: 400,
            damping: 25
          }}
        >
          <span className="hamburger-line" />
          <span className="hamburger-line" />
          <span className="hamburger-line" />
        </motion.button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            className="mobile-menu"
            initial={{ opacity: 0, height: 0, y: -20 }}
            animate={{ opacity: 1, height: 'auto', y: 0 }}
            exit={{ opacity: 0, height: 0, y: -20 }}
            transition={{
              duration: 0.25,
              type: "spring",
              stiffness: 300,
              damping: 30
            }}
          >
            <div className="mobile-menu-content">
              {navItems.map((item, index) => (
                <motion.button
                  key={item.id}
                  className="mobile-nav-link"
                  onClick={() => scrollToSection(item.id)}
                  initial={{ opacity: 0, x: -15 }}
                  animate={{ opacity: 1, x: 0 }}
                  whileHover={{ x: 3, scale: 1.005 }}
                  whileTap={{ scale: 0.995 }}
                  transition={{
                    delay: index * 0.06,
                    type: "spring",
                    stiffness: 400,
                    damping: 25
                  }}
                >
                  {item.label}
                </motion.button>
              ))}
              
              <div className="mobile-dropdown">
                <div className="mobile-dropdown-label">Для мастеров</div>
                {dropdownItems.map((item, index) => (
                  <motion.div key={item.href}>
                    <Link
                      to={item.href}
                      className="mobile-dropdown-link"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      <motion.div
                        initial={{ opacity: 0, x: -15 }}
                        animate={{ opacity: 1, x: 0 }}
                        whileHover={{ x: 5, scale: 1.005 }}
                        whileTap={{ scale: 0.995 }}
                        transition={{
                          delay: (navItems.length + index) * 0.06,
                          type: "spring",
                          stiffness: 400,
                          damping: 25
                        }}
                      >
                        {item.label}
                      </motion.div>
                    </Link>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;