// ===== FORM HANDLING =====

class FormHandler {
  constructor() {
    this.forms = {
      contact: document.getElementById('contact-form'),
      notify: document.getElementById('notify-form')
    };
    
    this.init();
  }
  
  init() {
    this.setupFormValidation();
    this.setupFormSubmission();
    this.setupInputEnhancements();
  }
  
  setupFormValidation() {
    Object.values(this.forms).forEach(form => {
      if (!form) return;
      
      const inputs = form.querySelectorAll('input, select, textarea');
      
      inputs.forEach(input => {
        // Real-time validation
        input.addEventListener('blur', () => this.validateField(input));
        input.addEventListener('input', () => this.clearFieldError(input));
        
        // Phone number formatting
        if (input.type === 'tel') {
          input.addEventListener('input', (e) => this.formatPhoneNumber(e.target));
        }
        
        // Email validation
        if (input.type === 'email') {
          input.addEventListener('input', (e) => this.validateEmail(e.target));
        }
      });
    });
  }
  
  setupFormSubmission() {
    Object.entries(this.forms).forEach(([formType, form]) => {
      if (!form) return;
      
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        this.handleFormSubmission(form, formType);
      });
    });
  }
  
  setupInputEnhancements() {
    // Add floating labels effect
    const inputs = document.querySelectorAll('.form input, .form select, .form textarea');
    
    inputs.forEach(input => {
      // Add focus/blur effects
      input.addEventListener('focus', () => {
        input.parentElement.classList.add('focused');
      });
      
      input.addEventListener('blur', () => {
        if (!input.value) {
          input.parentElement.classList.remove('focused');
        }
      });
      
      // Check if input has value on load
      if (input.value) {
        input.parentElement.classList.add('focused');
      }
    });
  }
  
  validateField(field) {
    const value = field.value.trim();
    const fieldType = field.type;
    const isRequired = field.hasAttribute('required');
    
    // Clear previous errors
    this.clearFieldError(field);
    
    // Required field validation
    if (isRequired && !value) {
      this.showFieldError(field, 'Это поле обязательно для заполнения');
      return false;
    }
    
    // Specific field validations
    switch (fieldType) {
      case 'email':
        return this.validateEmail(field);
      case 'tel':
        return this.validatePhone(field);
      default:
        return true;
    }
  }
  
  validateEmail(field) {
    const email = field.value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (email && !emailRegex.test(email)) {
      this.showFieldError(field, 'Введите корректный email адрес');
      return false;
    }
    
    return true;
  }
  
  validatePhone(field) {
    const phone = field.value.replace(/\D/g, '');
    
    if (phone && phone.length < 10) {
      this.showFieldError(field, 'Введите корректный номер телефона');
      return false;
    }
    
    return true;
  }
  
  formatPhoneNumber(field) {
    let value = field.value.replace(/\D/g, '');
    
    if (value.length > 0) {
      if (value.length <= 3) {
        value = `+7 (${value}`;
      } else if (value.length <= 6) {
        value = `+7 (${value.slice(1, 4)}) ${value.slice(4)}`;
      } else if (value.length <= 8) {
        value = `+7 (${value.slice(1, 4)}) ${value.slice(4, 7)}-${value.slice(7)}`;
      } else {
        value = `+7 (${value.slice(1, 4)}) ${value.slice(4, 7)}-${value.slice(7, 9)}-${value.slice(9, 11)}`;
      }
    }
    
    field.value = value;
  }
  
  showFieldError(field, message) {
    field.classList.add('error');
    
    // Remove existing error message
    const existingError = field.parentElement.querySelector('.error-message');
    if (existingError) {
      existingError.remove();
    }
    
    // Add new error message
    const errorElement = document.createElement('span');
    errorElement.className = 'error-message';
    errorElement.textContent = message;
    errorElement.style.cssText = `
      color: var(--error-color);
      font-size: var(--text-sm);
      margin-top: var(--space-1);
      display: block;
    `;
    
    field.parentElement.appendChild(errorElement);
  }
  
  clearFieldError(field) {
    field.classList.remove('error');
    const errorMessage = field.parentElement.querySelector('.error-message');
    if (errorMessage) {
      errorMessage.remove();
    }
  }
  
  validateForm(form) {
    const inputs = form.querySelectorAll('input[required], select[required], textarea[required]');
    let isValid = true;
    
    inputs.forEach(input => {
      if (!this.validateField(input)) {
        isValid = false;
      }
    });
    
    return isValid;
  }
  
  async handleFormSubmission(form, formType) {
    // Validate form
    if (!this.validateForm(form)) {
      this.showFormMessage(form, 'Пожалуйста, исправьте ошибки в форме', 'error');
      return;
    }
    
    // Get form data
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());
    
    // Add loading state
    const submitButton = form.querySelector('button[type="submit"]');
    const originalText = submitButton.textContent;
    submitButton.classList.add('loading');
    submitButton.disabled = true;
    
    try {
      // Simulate API call (replace with actual endpoint)
      await this.submitFormData(data, formType);
      
      // Success handling with animation
      submitButton.classList.add('success');
      this.showNotification('Спасибо! Ваша заявка отправлена. Мы свяжемся с вами в ближайшее время.', 'success');
      this.showFormMessage(form, 'Спасибо! Ваша заявка отправлена.', 'success');
      form.reset();
      
      // Clear focused states
      form.querySelectorAll('.form-group').forEach(group => {
        group.classList.remove('focused');
      });
      
      // Analytics tracking
      this.trackFormSubmission(formType, data);
      
    } catch (error) {
      console.error('Form submission error:', error);
      this.showFormMessage(form, 'Произошла ошибка. Попробуйте еще раз.', 'error');
    } finally {
      // Remove loading state
      submitButton.classList.remove('loading');
      submitButton.disabled = false;
      submitButton.textContent = originalText;
    }
  }
  
  async submitFormData(data, formType) {
    console.log(`${formType} form submitted:`, data);

    // Проверяем, доступен ли EmailJS
    if (typeof emailjs !== 'undefined') {
      try {
        // Инициализация EmailJS (замените на ваш публичный ключ)
        // emailjs.init("YOUR_PUBLIC_KEY");

        const templateParams = {
          from_name: data.name,
          from_phone: data.phone,
          from_email: data.email || '',
          message: data.message || data.description || '',
          form_type: formType,
          to_email: 'info@nevatech.ru',
          date: new Date().toLocaleString('ru-RU')
        };

        // Раскомментируйте и настройте после получения ключей EmailJS
        /*
        const response = await emailjs.send(
          'YOUR_SERVICE_ID', // Замените на ID вашего сервиса
          'YOUR_TEMPLATE_ID', // Замените на ID вашего шаблона
          templateParams
        );

        console.log('Email sent successfully:', response);
        return { success: true };
        */

        // Временная симуляция для демонстрации
        await new Promise(resolve => setTimeout(resolve, 1500));
        console.log('Email would be sent with params:', templateParams);
        return { success: true };

      } catch (error) {
        console.error('Email sending failed:', error);
        throw error;
      }
    } else {
      // Fallback: симуляция отправки
      await new Promise(resolve => setTimeout(resolve, 1500));
      console.log('EmailJS not available, using fallback');
      return { success: true };
    }
  }

  showNotification(message, type = 'success') {
    // Создаем элемент уведомления
    const notification = document.createElement('div');
    notification.className = `form-notification ${type}`;

    const icon = type === 'success'
      ? `<svg class="icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
           <circle cx="12" cy="12" r="10" stroke="var(--checkmark-border)" stroke-width="2" fill="var(--checkmark-bg)"/>
           <path class="checkmark-icon" d="M9 12l2 2 4-4" stroke="var(--checkmark-icon)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
         </svg>`
      : `<svg class="icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
           <circle cx="12" cy="12" r="10" stroke="var(--error-color)" stroke-width="2" fill="var(--error-color)"/>
           <line x1="15" y1="9" x2="9" y2="15" stroke="var(--white)" stroke-width="2.5"/>
           <line x1="9" y1="9" x2="15" y2="15" stroke="var(--white)" stroke-width="2.5"/>
         </svg>`;

    notification.innerHTML = `
      ${icon}
      <span>${message}</span>
    `;

    // Добавляем в DOM
    document.body.appendChild(notification);

    // Удаляем через 5 секунд
    setTimeout(() => {
      notification.classList.add('hide');
      setTimeout(() => {
        if (notification.parentNode) {
          notification.parentNode.removeChild(notification);
        }
      }, 300);
    }, 5000);
  }
  
  showFormMessage(form, message, type) {
    // Remove existing messages
    const existingMessage = form.querySelector('.form-message');
    if (existingMessage) {
      existingMessage.remove();
    }
    
    // Create new message
    const messageElement = document.createElement('div');
    messageElement.className = `form-message ${type}`;
    messageElement.textContent = message;
    messageElement.style.cssText = `
      padding: var(--space-4);
      border-radius: var(--radius-lg);
      margin-bottom: var(--space-4);
      font-weight: 600;
      text-align: center;
      ${type === 'success' ? `
        background: rgba(16, 185, 129, 0.1);
        color: var(--success-color);
        border: 1px solid var(--success-color);
      ` : `
        background: rgba(239, 68, 68, 0.1);
        color: var(--error-color);
        border: 1px solid var(--error-color);
      `}
    `;
    
    form.insertBefore(messageElement, form.firstChild);
    
    // Auto-remove success messages
    if (type === 'success') {
      setTimeout(() => {
        if (messageElement.parentNode) {
          messageElement.remove();
        }
      }, 5000);
    }
  }
  
  trackFormSubmission(formType, data) {
    // Analytics tracking (replace with your analytics service)
    if (typeof gtag !== 'undefined') {
      gtag('event', 'form_submit', {
        form_type: formType,
        form_data: data
      });
    }
    
    // You can also track with other services like Yandex.Metrica
    if (typeof ym !== 'undefined') {
      ym(123456789, 'reachGoal', `${formType}_form_submit`);
    }
  }
}

// ===== FORM UTILITIES =====

// Auto-resize textarea
function autoResizeTextarea(textarea) {
  textarea.style.height = 'auto';
  textarea.style.height = textarea.scrollHeight + 'px';
}

// Setup auto-resize for all textareas
document.addEventListener('DOMContentLoaded', () => {
  const textareas = document.querySelectorAll('textarea');
  textareas.forEach(textarea => {
    textarea.addEventListener('input', () => autoResizeTextarea(textarea));
    // Initial resize
    autoResizeTextarea(textarea);
  });
});

// ===== INITIALIZE FORM HANDLER =====
document.addEventListener('DOMContentLoaded', () => {
  const contactForm = document.getElementById('contact-form');
  const callbackForm = document.getElementById('callbackForm');
  const masterForm = document.getElementById('master-form');

  if (contactForm) {
    new FormHandler(contactForm, 'contact');
  }

  if (callbackForm) {
    new FormHandler(callbackForm, 'callback');
  }

  if (masterForm) {
    new FormHandler(masterForm, 'master');
  }
});

// ===== EXPORT FOR MODULE USAGE =====
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    FormHandler,
    autoResizeTextarea
  };
}
