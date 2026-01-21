// ========================================
// ZANAHOY-YA! - Forms Handler
// ========================================

(function() {
    'use strict';

    // ==================== CONSTANTS ====================
    const FORM_MESSAGES = {
        success: '✅ ¡Mensaje enviado con éxito! Te contactaremos pronto.',
        error: '❌ Hubo un error al enviar el mensaje. Por favor, intenta nuevamente.',
        validation: '⚠️ Por favor, completa todos los campos correctamente.',
        email: '📧 Por favor, ingresa un email válido.',
        required: 'Este campo es obligatorio.'
    };

    const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const PHONE_REGEX = /^(\+51)?[0-9]{9}$/;

    // ==================== FORM VALIDATION ====================
    
    function validateEmail(email) {
        return EMAIL_REGEX.test(email);
    }

    function validatePhone(phone) {
        return PHONE_REGEX.test(phone);
    }

    function validateRequired(value) {
        return value.trim() !== '';
    }

    function validateField(field) {
        const value = field.value;
        const type = field.type;
        const required = field.hasAttribute('required');
        let isValid = true;
        let message = '';

        // Clear previous errors
        clearFieldError(field);

        // Check if required
        if (required && !validateRequired(value)) {
            isValid = false;
            message = FORM_MESSAGES.required;
        }

        // Validate email
        if (type === 'email' && value && !validateEmail(value)) {
            isValid = false;
            message = FORM_MESSAGES.email;
        }

        // Validate phone
        if (field.name === 'phone' && value && !validatePhone(value)) {
            isValid = false;
            message = 'Por favor, ingresa un teléfono válido (9 dígitos).';
        }

        // Show error if invalid
        if (!isValid) {
            showFieldError(field, message);
        }

        return isValid;
    }

    function showFieldError(field, message) {
        const formGroup = field.closest('.form-group');
        if (!formGroup) return;

        // Add error class
        formGroup.classList.add('has-error');
        field.classList.add('error');

        // Create or update error message
        let errorElement = formGroup.querySelector('.error-message');
        if (!errorElement) {
            errorElement = document.createElement('span');
            errorElement.className = 'error-message';
            errorElement.style.cssText = `
                color: #dc3545;
                font-size: 0.875rem;
                margin-top: 0.25rem;
                display: block;
                animation: fadeInUp 0.3s ease;
            `;
            formGroup.appendChild(errorElement);
        }
        errorElement.textContent = message;

        // Add shake animation
        field.style.animation = 'shake 0.5s';
        setTimeout(() => {
            field.style.animation = '';
        }, 500);
    }

    function clearFieldError(field) {
        const formGroup = field.closest('.form-group');
        if (!formGroup) return;

        formGroup.classList.remove('has-error');
        field.classList.remove('error');

        const errorElement = formGroup.querySelector('.error-message');
        if (errorElement) {
            errorElement.remove();
        }
    }

    function validateForm(form) {
        const fields = form.querySelectorAll('input, select, textarea');
        let isValid = true;

        fields.forEach(field => {
            if (!validateField(field)) {
                isValid = false;
            }
        });

        return isValid;
    }

    // ==================== FORM SUBMISSION ====================
    
    function showFormMessage(form, message, type = 'success') {
        const messageContainer = document.createElement('div');
        messageContainer.className = `form-message form-message-${type}`;
        messageContainer.textContent = message;
        messageContainer.style.cssText = `
            padding: 1rem;
            margin-bottom: 1rem;
            border-radius: 8px;
            font-weight: 500;
            animation: fadeInDown 0.3s ease;
            ${type === 'success' ? 'background: #d4edda; color: #155724; border: 1px solid #c3e6cb;' : ''}
            ${type === 'error' ? 'background: #f8d7da; color: #721c24; border: 1px solid #f5c6cb;' : ''}
            ${type === 'warning' ? 'background: #fff3cd; color: #856404; border: 1px solid #ffeaa7;' : ''}
        `;

        // Remove existing message
        const existingMessage = form.querySelector('.form-message');
        if (existingMessage) {
            existingMessage.remove();
        }

        form.insertBefore(messageContainer, form.firstChild);

        // Auto remove after 5 seconds
        setTimeout(() => {
            messageContainer.style.animation = 'fadeOut 0.3s ease';
            setTimeout(() => messageContainer.remove(), 300);
        }, 5000);
    }

    async function handleFormSubmit(e) {
        e.preventDefault();
        
        const form = e.target;
        const submitButton = form.querySelector('button[type="submit"]');
        const originalButtonText = submitButton.innerHTML;

        // Validate form
        if (!validateForm(form)) {
            showFormMessage(form, FORM_MESSAGES.validation, 'warning');
            return;
        }

        // Disable submit button
        submitButton.disabled = true;
        submitButton.innerHTML = `
            <span class="spinner"></span>
            <span>Enviando...</span>
        `;
        submitButton.classList.add('loading');

        // Get form data
        const formData = new FormData(form);
        const data = Object.fromEntries(formData.entries());

        try {
            // Simulate API call (replace with actual API endpoint)
            await simulateAPICall(data);

            // Show success message
            showFormMessage(form, FORM_MESSAGES.success, 'success');

            // Reset form
            form.reset();

            // Track conversion (Google Analytics)
            if (typeof gtag !== 'undefined') {
                gtag('event', 'form_submission', {
                    event_category: 'Contact',
                    event_label: 'Contact Form',
                    value: 1
                });
            }

            // Optional: Redirect to thank you page
            // setTimeout(() => {
            //     window.location.href = '/gracias';
            // }, 2000);

        } catch (error) {
            console.error('Form submission error:', error);
            showFormMessage(form, FORM_MESSAGES.error, 'error');
        } finally {
            // Re-enable submit button
            submitButton.disabled = false;
            submitButton.innerHTML = originalButtonText;
            submitButton.classList.remove('loading');
        }
    }

    function simulateAPICall(data) {
        return new Promise((resolve, reject) => {
            // Simulate network delay
            setTimeout(() => {
                // Simulate success (90% of the time)
                if (Math.random() > 0.1) {
                    console.log('Form submitted:', data);
                    resolve({ success: true });
                } else {
                    reject(new Error('Simulated error'));
                }
            }, 1500);
        });
    }

    // ==================== REAL-TIME VALIDATION ====================
    
    function initRealtimeValidation(form) {
        const fields = form.querySelectorAll('input, select, textarea');

        fields.forEach(field => {
            // Validate on blur
            field.addEventListener('blur', () => {
                if (field.value) {
                    validateField(field);
                }
            });

            // Clear error on input
            field.addEventListener('input', () => {
                if (field.classList.contains('error')) {
                    clearFieldError(field);
                }
            });

            // Add success indicator
            field.addEventListener('input', window.ZanahoyYa.debounce(() => {
                if (field.value && validateField(field)) {
                    field.classList.add('valid');
                } else {
                    field.classList.remove('valid');
                }
            }, 300));
        });
    }

    // ==================== INPUT FORMATTING ====================
    
    function formatPhoneInput(input) {
        input.addEventListener('input', (e) => {
            let value = e.target.value.replace(/\D/g, '');
            
            // Limit to 9 digits
            if (value.length > 9) {
                value = value.slice(0, 9);
            }

            e.target.value = value;
        });
    }

    function formatNameInput(input) {
        input.addEventListener('input', (e) => {
            // Capitalize first letter of each word
            const words = e.target.value.split(' ');
            const capitalized = words.map(word => {
                return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
            });
            e.target.value = capitalized.join(' ');
        });
    }

    // ==================== CHARACTER COUNTER ====================
    
    function addCharacterCounter(textarea, maxLength = 500) {
        const formGroup = textarea.closest('.form-group');
        if (!formGroup) return;

        const counter = document.createElement('div');
        counter.className = 'character-counter';
        counter.style.cssText = `
            text-align: right;
            font-size: 0.875rem;
            color: #6C757D;
            margin-top: 0.25rem;
        `;

        function updateCounter() {
            const remaining = maxLength - textarea.value.length;
            counter.textContent = `${textarea.value.length} / ${maxLength}`;
            
            if (remaining < 50) {
                counter.style.color = '#dc3545';
            } else if (remaining < 100) {
                counter.style.color = '#ffc107';
            } else {
                counter.style.color = '#6C757D';
            }
        }

        textarea.setAttribute('maxlength', maxLength);
        textarea.addEventListener('input', updateCounter);
        formGroup.appendChild(counter);
        updateCounter();
    }

    // ==================== AUTO-RESIZE TEXTAREA ====================
    
    function autoResizeTextarea(textarea) {
        function resize() {
            textarea.style.height = 'auto';
            textarea.style.height = textarea.scrollHeight + 'px';
        }

        textarea.addEventListener('input', resize);
        resize();
    }

    // ==================== FORM ACCESSIBILITY ====================
    
    function enhanceFormAccessibility(form) {
        const fields = form.querySelectorAll('input, select, textarea');

        fields.forEach(field => {
            const label = form.querySelector(`label[for="${field.id}"]`);
            
            // Add aria-required
            if (field.hasAttribute('required')) {
                field.setAttribute('aria-required', 'true');
                
                // Add asterisk to label
                if (label && !label.querySelector('.required-indicator')) {
                    const asterisk = document.createElement('span');
                    asterisk.className = 'required-indicator';
                    asterisk.textContent = ' *';
                    asterisk.style.color = '#dc3545';
                    label.appendChild(asterisk);
                }
            }

            // Add aria-invalid for errors
            field.addEventListener('invalid', () => {
                field.setAttribute('aria-invalid', 'true');
            });

            field.addEventListener('input', () => {
                if (field.validity.valid) {
                    field.setAttribute('aria-invalid', 'false');
                }
            });
        });
    }

    // ==================== NEWSLETTER FORM ====================
    
    function initNewsletterForm() {
        const newsletterForms = document.querySelectorAll('.newsletter-form');

        newsletterForms.forEach(form => {
            form.addEventListener('submit', async (e) => {
                e.preventDefault();

                const emailInput = form.querySelector('input[type="email"]');
                const submitButton = form.querySelector('button[type="submit"]');
                const email = emailInput.value;

                if (!validateEmail(email)) {
                    showFieldError(emailInput, FORM_MESSAGES.email);
                    return;
                }

                submitButton.disabled = true;
                submitButton.textContent = 'Suscribiendo...';

                try {
                    // Simulate API call
                    await simulateAPICall({ email });

                    // Show success
                    form.innerHTML = `
                        <div style="text-align: center; padding: 1rem; color: #28a745;">
                            ✅ ¡Gracias por suscribirte!
                        </div>
                    `;

                    // Track subscription
                    if (typeof gtag !== 'undefined') {
                        gtag('event', 'newsletter_subscription', {
                            event_category: 'Newsletter',
                            event_label: 'Footer Newsletter'
                        });
                    }

                } catch (error) {
                    submitButton.disabled = false;
                    submitButton.textContent = 'Suscribirse';
                    showFieldError(emailInput, FORM_MESSAGES.error);
                }
            });
        });
    }

    // ==================== REGISTER REDIRECT ====================
    
    function initRegisterButtons() {
        const registerButtons = document.querySelectorAll('a[href*="forms.gle"]');

        registerButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                // Track click
                if (typeof gtag !== 'undefined') {
                    gtag('event', 'register_click', {
                        event_category: 'Registration',
                        event_label: button.textContent.trim()
                    });
                }
            });
        });
    }

    // ==================== FORM AUTOSAVE ====================
    
    function initFormAutosave(form) {
        const fields = form.querySelectorAll('input, select, textarea');
        const formId = form.id || 'contact-form';

        // Load saved data
        fields.forEach(field => {
            const savedValue = localStorage.getItem(`${formId}-${field.name}`);
            if (savedValue && !field.value) {
                field.value = savedValue;
            }
        });

        // Save on input
        fields.forEach(field => {
            field.addEventListener('input', window.ZanahoyYa.debounce(() => {
                localStorage.setItem(`${formId}-${field.name}`, field.value);
            }, 500));
        });

        // Clear on successful submit
        form.addEventListener('submit', (e) => {
            if (validateForm(form)) {
                fields.forEach(field => {
                    localStorage.removeItem(`${formId}-${field.name}`);
                });
            }
        });
    }

    // ==================== HONEYPOT SPAM PROTECTION ====================
    
    function addHoneypot(form) {
        const honeypot = document.createElement('input');
        honeypot.type = 'text';
        honeypot.name = 'website';
        honeypot.tabIndex = -1;
        honeypot.autocomplete = 'off';
        honeypot.style.cssText = `
            position: absolute;
            left: -9999px;
            width: 1px;
            height: 1px;
        `;

        form.appendChild(honeypot);

        form.addEventListener('submit', (e) => {
            if (honeypot.value) {
                e.preventDefault();
                console.warn('Spam detected');
                return false;
            }
        });
    }

    // ==================== INITIALIZATION ====================
    
    function init() {
        console.log('📝 Forms initialized');

        // Contact Form
        const contactForm = document.getElementById('contactForm');
        if (contactForm) {
            contactForm.addEventListener('submit', handleFormSubmit);
            initRealtimeValidation(contactForm);
            enhanceFormAccessibility(contactForm);
            addHoneypot(contactForm);
            // initFormAutosave(contactForm); // Optional

            // Format specific fields
            const phoneInput = contactForm.querySelector('input[name="phone"]');
            if (phoneInput) {
                formatPhoneInput(phoneInput);
            }

            const nameInput = contactForm.querySelector('input[name="name"]');
            if (nameInput) {
                formatNameInput(nameInput);
            }

            const messageTextarea = contactForm.querySelector('textarea[name="message"]');
            if (messageTextarea) {
                addCharacterCounter(messageTextarea, 500);
                autoResizeTextarea(messageTextarea);
            }
        }

        // Newsletter forms
        initNewsletterForm();

        // Register buttons
        initRegisterButtons();

        // Add CSS for form enhancements
        addFormStyles();
    }

    // ==================== DYNAMIC STYLES ====================
    
    function addFormStyles() {
        const style = document.createElement('style');
        style.textContent = `
            .form-group input.valid,
            .form-group select.valid,
            .form-group textarea.valid {
                border-color: #28a745;
            }

            .form-group input.error,
            .form-group select.error,
            .form-group textarea.error {
                border-color: #dc3545;
            }

            .spinner {
                display: inline-block;
                width: 16px;
                height: 16px;
                border: 2px solid rgba(255, 255, 255, 0.3);
                border-top-color: white;
                border-radius: 50%;
                animation: spin 0.6s linear infinite;
                margin-right: 0.5rem;
            }

            @keyframes spin {
                to { transform: rotate(360deg); }
            }

            @keyframes shake {
                0%, 100% { transform: translateX(0); }
                10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
                20%, 40%, 60%, 80% { transform: translateX(5px); }
            }

            @keyframes fadeInDown {
                from {
                    opacity: 0;
                    transform: translateY(-20px);
                }
                to {
                    opacity: 1;
                    transform: translateY(0);
                }
            }

            @keyframes fadeOut {
                to {
                    opacity: 0;
                    transform: translateY(-10px);
                }
            }
        `;
        document.head.appendChild(style);
    }

    // ==================== DOM READY ====================
    
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

    // ==================== EXPORTS ====================
    
    window.ZanahoyYa = window.ZanahoyYa || {};
    window.ZanahoyYa.Forms = {
        validateEmail,
        validatePhone,
        validateForm,
        showFormMessage
    };

})();