// ===== SCROLL ANIMATIONS =====

class ScrollAnimations {
  constructor() {
    this.observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };
    
    this.init();
  }
  
  init() {
    // Check if Intersection Observer is supported
    if ('IntersectionObserver' in window) {
      this.setupIntersectionObserver();
    } else {
      // Fallback for older browsers
      this.setupScrollListener();
    }
    
    // Initialize other animations
    this.initParallaxEffects();
    this.initCounterAnimations();
  }
  
  setupIntersectionObserver() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const delay = entry.target.dataset.delay || 0;
          // Максимальная задержка 50мс для мгновенного отклика
          const reducedDelay = Math.min(parseInt(delay), 50);
          setTimeout(() => {
            this.animateElement(entry.target);
          }, reducedDelay);
        } else {
          // Убираем анимацию при выходе из области видимости
          entry.target.classList.remove('animate');
        }
      });
    }, {
      threshold: 0.01, // Минимальный порог для максимально раннего срабатывания
      rootMargin: '150px 0px 0px 0px' // Большая область предзагрузки
    });

    // Observe all elements with animation classes
    const animatedElements = document.querySelectorAll('.animate-on-scroll, .animate-from-left, .animate-from-right, .animate-scale');
    animatedElements.forEach(el => observer.observe(el));
  }
  
  setupScrollListener() {
    // Fallback for browsers without Intersection Observer
    let ticking = false;
    
    const checkScroll = () => {
      const animatedElements = document.querySelectorAll('.animate-on-scroll:not(.animate)');
      
      animatedElements.forEach(el => {
        if (this.isElementInViewport(el)) {
          this.animateElement(el);
        }
      });
      
      ticking = false;
    };
    
    window.addEventListener('scroll', () => {
      if (!ticking) {
        requestAnimationFrame(checkScroll);
        ticking = true;
      }
    });
    
    // Initial check
    checkScroll();
  }
  
  isElementInViewport(el) {
    const rect = el.getBoundingClientRect();
    return (
      rect.top >= 0 &&
      rect.left >= 0 &&
      rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
      rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
  }
  
  animateElement(element) {
    // Add a small delay for staggered animations
    const delay = element.dataset.delay || 0;
    
    setTimeout(() => {
      element.classList.add('animate');
      
      // Trigger custom animation events
      element.dispatchEvent(new CustomEvent('animated', {
        detail: { element }
      }));
    }, delay);
  }
  
  // Floating elements removed for more serious design
  
  initParallaxEffects() {
    const parallaxElements = document.querySelectorAll('.parallax');
    
    if (parallaxElements.length === 0) return;
    
    let ticking = false;
    
    const updateParallax = () => {
      const scrollTop = window.pageYOffset;
      
      parallaxElements.forEach(element => {
        const speed = element.dataset.speed || 0.5;
        const yPos = -(scrollTop * speed);
        element.style.transform = `translateY(${yPos}px)`;
      });
      
      ticking = false;
    };
    
    window.addEventListener('scroll', () => {
      if (!ticking) {
        requestAnimationFrame(updateParallax);
        ticking = true;
      }
    });
  }
  
  initCounterAnimations() {
    const counters = document.querySelectorAll('.stat-number');
    
    counters.forEach(counter => {
      const target = parseInt(counter.textContent.replace(/\D/g, ''));
      const suffix = counter.textContent.replace(/\d/g, '');
      
      counter.addEventListener('animated', () => {
        this.animateCounter(counter, 0, target, suffix, 2000);
      });
    });
  }
  
  animateCounter(element, start, end, suffix, duration) {
    const startTime = performance.now();
    
    const updateCounter = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Easing function for smooth animation
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      const current = Math.floor(start + (end - start) * easeOutQuart);
      
      element.textContent = current + suffix;
      
      if (progress < 1) {
        requestAnimationFrame(updateCounter);
      }
    };
    
    requestAnimationFrame(updateCounter);
  }
}

// ===== APP SCREEN CAROUSEL =====
class AppScreenCarousel {
  constructor() {
    this.screens = document.querySelectorAll('.app-screen');
    this.currentIndex = 0;
    this.intervalId = null;
    
    if (this.screens.length > 1) {
      this.init();
    }
  }
  
  init() {
    this.startCarousel();
    
    // Pause on hover
    const container = document.querySelector('.app-mockup');
    if (container) {
      container.addEventListener('mouseenter', () => this.pauseCarousel());
      container.addEventListener('mouseleave', () => this.startCarousel());
    }
  }
  
  startCarousel() {
    this.intervalId = setInterval(() => {
      this.nextScreen();
    }, 3000);
  }
  
  pauseCarousel() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }
  
  nextScreen() {
    this.screens[this.currentIndex].classList.remove('active');
    this.currentIndex = (this.currentIndex + 1) % this.screens.length;
    this.screens[this.currentIndex].classList.add('active');
  }
}

// ===== NAVBAR SCROLL EFFECT =====
class NavbarScrollEffect {
  constructor() {
    this.navbar = document.getElementById('navbar');
    this.lastScrollTop = 0;
    this.init();
  }
  
  init() {
    if (!this.navbar) return;
    
    let ticking = false;
    
    window.addEventListener('scroll', () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          this.handleScroll();
          ticking = false;
        });
        ticking = true;
      }
    });
  }
  
  handleScroll() {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    // Add/remove scrolled class
    if (scrollTop > 50) {
      this.navbar.classList.add('scrolled');
    } else {
      this.navbar.classList.remove('scrolled');
    }
    
    // Hide/show navbar on scroll
    if (scrollTop > this.lastScrollTop && scrollTop > 100) {
      // Scrolling down
      this.navbar.style.transform = 'translateY(-100%)';
    } else {
      // Scrolling up
      this.navbar.style.transform = 'translateY(0)';
    }
    
    this.lastScrollTop = scrollTop;
  }
}

// ===== SMOOTH SCROLL FOR ANCHOR LINKS =====
class SmoothScroll {
  constructor() {
    this.init();
  }
  
  init() {
    // Handle anchor links
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      
      e.preventDefault();
      
      const targetId = link.getAttribute('href').substring(1);
      const targetElement = document.getElementById(targetId);
      
      if (targetElement) {
        this.scrollToElement(targetElement);
      }
    });
  }
  
  scrollToElement(element) {
    const navbarHeight = document.getElementById('navbar')?.offsetHeight || 0;
    const targetPosition = element.offsetTop - navbarHeight - 20;
    
    window.scrollTo({
      top: targetPosition,
      behavior: 'smooth'
    });
  }
}

// ===== LOADING ANIMATIONS =====
class LoadingAnimations {
  constructor() {
    this.init();
  }
  
  init() {
    // Add loading states to buttons
    document.addEventListener('click', (e) => {
      const button = e.target.closest('.btn');
      if (button && button.type === 'submit') {
        this.addLoadingState(button);
      }
    });
  }
  
  addLoadingState(button) {
    const originalText = button.textContent;
    button.classList.add('loading');
    button.disabled = true;
    
    // Remove loading state after form submission
    setTimeout(() => {
      this.removeLoadingState(button, originalText);
    }, 2000);
  }
  
  removeLoadingState(button, originalText) {
    button.classList.remove('loading');
    button.disabled = false;
    button.textContent = originalText;
  }
}

// ===== INITIALIZE ALL ANIMATIONS =====
document.addEventListener('DOMContentLoaded', () => {
  // Initialize all animation classes
  new ScrollAnimations();
  new AppScreenCarousel();
  new NavbarScrollEffect();
  new SmoothScroll();
  new LoadingAnimations();
  
  // Add stagger animation to grids
  const grids = document.querySelectorAll('.services-grid, .benefits-grid');
  grids.forEach(grid => {
    grid.classList.add('stagger-animation');
    
    const items = grid.querySelectorAll('.animate-on-scroll');
    items.forEach((item, index) => {
      item.dataset.delay = index * 100;
    });
  });
  
  // Performance optimization: reduce animations on low-end devices
  if (navigator.hardwareConcurrency && navigator.hardwareConcurrency < 4) {
    document.body.classList.add('reduced-animations');
  }
});

// ===== EXPORT FOR MODULE USAGE =====
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    ScrollAnimations,
    AppScreenCarousel,
    NavbarScrollEffect,
    SmoothScroll,
    LoadingAnimations
  };
}
