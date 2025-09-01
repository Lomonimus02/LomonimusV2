import { useState, useEffect } from 'react';

/**
 * Hook для адаптивных анимаций в зависимости от размера экрана
 * Возвращает оптимизированные параметры анимаций для разных устройств
 */
export const useResponsiveAnimations = () => {
  const [isMobile, setIsMobile] = useState(false);
  const [isTablet, setIsTablet] = useState(false);
  const [isLowEndDevice, setIsLowEndDevice] = useState(false);

  useEffect(() => {
    const checkDevice = () => {
      const width = window.innerWidth;
      const isMobileDevice = width <= 768;
      const isTabletDevice = width > 768 && width <= 1024;
      
      // Определяем слабое устройство по количеству ядер процессора
      const isLowEnd = navigator.hardwareConcurrency && navigator.hardwareConcurrency < 4;
      
      setIsMobile(isMobileDevice);
      setIsTablet(isTabletDevice);
      setIsLowEndDevice(isLowEnd);
    };

    checkDevice();
    window.addEventListener('resize', checkDevice);
    
    return () => window.removeEventListener('resize', checkDevice);
  }, []);

  // Базовые параметры анимаций для разных устройств
  const getAnimationConfig = () => {
    if (isLowEndDevice) {
      return {
        duration: 0.2,
        stiffness: 400,
        damping: 40,
        scale: { hover: 1.01, tap: 0.99 },
        blur: 'blur(2px)',
        reducedMotion: true
      };
    }

    if (isMobile) {
      return {
        duration: 0.6,
        stiffness: 200,
        damping: 20,
        scale: { hover: 1.01, tap: 0.99 },
        blur: 'blur(5px)',
        reducedMotion: false
      };
    }

    if (isTablet) {
      return {
        duration: 0.7,
        stiffness: 180,
        damping: 18,
        scale: { hover: 1.02, tap: 0.98 },
        blur: 'blur(10px)',
        reducedMotion: false
      };
    }

    // Desktop
    return {
      duration: 0.8,
      stiffness: 160,
      damping: 16,
      scale: { hover: 1.03, tap: 0.97 },
      blur: 'blur(20px)',
      reducedMotion: false
    };
  };

  // Специальные варианты анимаций для Framer Motion
  const getMotionVariants = () => {
    const config = getAnimationConfig();
    
    return {
      // Появление элементов
      fadeIn: {
        hidden: { opacity: 0, y: isMobile ? 15 : 30 },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: config.duration,
            type: "spring",
            stiffness: config.stiffness,
            damping: config.damping
          }
        }
      },

      // Появление слева
      slideInLeft: {
        hidden: { opacity: 0, x: isMobile ? -20 : -50 },
        visible: {
          opacity: 1,
          x: 0,
          transition: {
            duration: config.duration,
            type: "spring",
            stiffness: config.stiffness,
            damping: config.damping
          }
        }
      },

      // Появление справа
      slideInRight: {
        hidden: { opacity: 0, x: isMobile ? 20 : 50 },
        visible: {
          opacity: 1,
          x: 0,
          transition: {
            duration: config.duration,
            type: "spring",
            stiffness: config.stiffness,
            damping: config.damping
          }
        }
      },

      // Масштабирование
      scaleIn: {
        hidden: { opacity: 0, scale: 0.9 },
        visible: {
          opacity: 1,
          scale: 1,
          transition: {
            duration: config.duration,
            type: "spring",
            stiffness: config.stiffness,
            damping: config.damping
          }
        }
      },

      // Hover эффекты
      hover: {
        scale: config.scale.hover,
        transition: { duration: 0.2 }
      },

      // Tap эффекты
      tap: {
        scale: config.scale.tap,
        transition: { duration: 0.1 }
      }
    };
  };

  // Параметры для staggered анимаций
  const getStaggerConfig = () => {
    const baseDelay = isMobile ? 0.15 : 0.2;
    return {
      delayChildren: isMobile ? 0.3 : 0.4,
      staggerChildren: baseDelay
    };
  };

  return {
    isMobile,
    isTablet,
    isLowEndDevice,
    animationConfig: getAnimationConfig(),
    motionVariants: getMotionVariants(),
    staggerConfig: getStaggerConfig()
  };
};

export default useResponsiveAnimations;
