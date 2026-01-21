// ========================================
// ZANAHOY-YA! - Animations
// ========================================

(function() {
    'use strict';

    // ==================== CONSTANTS ====================
    const ANIMATION_DELAY = 100;
    const PARTICLE_COUNT = 50;

    // ==================== INTERSECTION OBSERVER ====================
    
    function createObserver(callback, options = {}) {
        const defaultOptions = {
            threshold: 0.1,
            rootMargin: '0px'
        };

        return new IntersectionObserver(callback, { ...defaultOptions, ...options });
    }

    // ==================== HERO ANIMATIONS ====================
    
    function initHeroAnimations() {
        const heroText = document.querySelector('.hero-text');
        const heroVisual = document.querySelector('.hero-visual');
        const heroStats = document.querySelectorAll('.stat-item');

        if (heroText) {
            heroText.style.opacity = '0';
            heroText.style.transform = 'translateY(30px)';
            
            setTimeout(() => {
                heroText.style.transition = 'all 0.8s ease-out';
                heroText.style.opacity = '1';
                heroText.style.transform = 'translateY(0)';
            }, 100);
        }

        if (heroVisual) {
            heroVisual.style.opacity = '0';
            heroVisual.style.transform = 'translateY(30px)';
            
            setTimeout(() => {
                heroVisual.style.transition = 'all 0.8s ease-out';
                heroVisual.style.opacity = '1';
                heroVisual.style.transform = 'translateY(0)';
            }, 300);
        }

        heroStats.forEach((stat, index) => {
            stat.style.opacity = '0';
            stat.style.transform = 'translateY(20px)';
            
            setTimeout(() => {
                stat.style.transition = 'all 0.6s ease-out';
                stat.style.opacity = '1';
                stat.style.transform = 'translateY(0)';
            }, 600 + (index * 100));
        });
    }

    // ==================== COUNTER ANIMATIONS ====================
    
    function animateCounter(element, target, duration = 2000) {
        const start = 0;
        const increment = target / (duration / 16); // 60fps
        let current = start;

        const timer = setInterval(() => {
            current += increment;
            
            if (current >= target) {
                element.textContent = target;
                clearInterval(timer);
            } else {
                element.textContent = Math.floor(current);
            }
        }, 16);
    }

    function initCounterAnimations() {
        const counters = document.querySelectorAll('.stat-number');
        
        const observer = createObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const target = entry.target;
                    const text = target.textContent.trim();
                    
                    // Extract number from text (e.g., "500+" -> 500)
                    const match = text.match(/\d+/);
                    if (match) {
                        const number = parseInt(match[0]);
                        const suffix = text.replace(/\d+/, '');
                        
                        target.textContent = '0' + suffix;
                        animateCounter(target, number, 2000);
                        
                        // Add suffix back
                        const checkInterval = setInterval(() => {
                            const current = target.textContent;
                            if (!current.includes(suffix)) {
                                target.textContent = current + suffix;
                            } else {
                                clearInterval(checkInterval);
                            }
                        }, 100);
                    }
                    
                    observer.unobserve(target);
                }
            });
        }, { threshold: 0.5 });

        counters.forEach(counter => {
            observer.observe(counter);
        });
    }

    // ==================== PARALLAX EFFECTS ====================
    
    function initParallax() {
        const parallaxElements = document.querySelectorAll('.animated-shapes .shape');
        
        window.addEventListener('scroll', window.ZanahoyYa.throttle(() => {
            const scrolled = window.pageYOffset;
            
            parallaxElements.forEach((element, index) => {
                const speed = 0.5 + (index * 0.2);
                const yPos = -(scrolled * speed);
                element.style.transform = `translateY(${yPos}px)`;
            });
        }, 16));
    }

    // ==================== MOUSE PARALLAX ====================
    
    function initMouseParallax() {
        const hero = document.querySelector('.hero');
        const shapes = document.querySelectorAll('.animated-shapes .shape');
        
        if (hero && shapes.length > 0) {
            hero.addEventListener('mousemove', window.ZanahoyYa.throttle((e) => {
                const { clientX, clientY } = e;
                const { innerWidth, innerHeight } = window;
                
                const xPercent = (clientX / innerWidth - 0.5) * 2;
                const yPercent = (clientY / innerHeight - 0.5) * 2;
                
                shapes.forEach((shape, index) => {
                    const speed = 10 + (index * 5);
                    const x = xPercent * speed;
                    const y = yPercent * speed;
                    
                    shape.style.transform = `translate(${x}px, ${y}px)`;
                });
            }, 16));
        }
    }

    // ==================== CARD HOVER EFFECTS ====================
    
    function initCardHoverEffects() {
        const cards = document.querySelectorAll('.profile-card, .mission-card');
        
        cards.forEach(card => {
            card.addEventListener('mouseenter', function() {
                this.style.transform = 'translateY(-8px) scale(1.02)';
            });
            
            card.addEventListener('mouseleave', function() {
                this.style.transform = 'translateY(0) scale(1)';
            });
        });
    }

    // ==================== RIPPLE EFFECT ====================
    
    function initRippleEffect() {
        const buttons = document.querySelectorAll('.btn');
        
        buttons.forEach(button => {
            button.classList.add('btn-ripple');
            
            button.addEventListener('click', function(e) {
                const ripple = document.createElement('span');
                const rect = this.getBoundingClientRect();
                const size = Math.max(rect.width, rect.height);
                const x = e.clientX - rect.left - size / 2;
                const y = e.clientY - rect.top - size / 2;

                ripple.style.width = ripple.style.height = size + 'px';
                ripple.style.left = x + 'px';
                ripple.style.top = y + 'px';
                ripple.classList.add('ripple-effect');
                ripple.style.cssText += `
                    position: absolute;
                    border-radius: 50%;
                    background: rgba(255, 255, 255, 0.6);
                    pointer-events: none;
                    animation: ripple 0.6s ease-out;
                `;

                this.style.position = 'relative';
                this.style.overflow = 'hidden';
                this.appendChild(ripple);

                setTimeout(() => ripple.remove(), 600);
            });
        });
    }

    // ==================== FLOATING ELEMENTS ====================
    
    function initFloatingElements() {
        const floatingElements = document.querySelectorAll('.floating-element');
        
        floatingElements.forEach((element, index) => {
            const duration = 3 + (index * 0.5);
            const delay = index * 0.3;
            
            element.style.animation = `float ${duration}s ease-in-out ${delay}s infinite`;
        });
    }

    // ==================== TYPING EFFECT ====================
    
    function typeWriter(element, text, speed = 50, callback) {
        let i = 0;
        element.textContent = '';
        
        function type() {
            if (i < text.length) {
                element.textContent += text.charAt(i);
                i++;
                setTimeout(type, speed);
            } else if (callback) {
                callback();
            }
        }
        
        type();
    }

    function initTypingEffect() {
        const typingElements = document.querySelectorAll('[data-typing]');
        
        const observer = createObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const element = entry.target;
                    const text = element.dataset.typing || element.textContent;
                    const speed = parseInt(element.dataset.typingSpeed) || 50;
                    
                    typeWriter(element, text, speed);
                    observer.unobserve(element);
                }
            });
        }, { threshold: 0.8 });

        typingElements.forEach(element => {
            observer.observe(element);
        });
    }

    // ==================== GRADIENT ANIMATION ====================
    
    function initGradientAnimation() {
        const gradientTexts = document.querySelectorAll('.gradient-text');
        
        gradientTexts.forEach(text => {
            text.style.backgroundSize = '200% 200%';
            text.style.animation = 'gradient 3s ease infinite';
        });
    }

    // ==================== PARTICLE SYSTEM (Optional) ====================
    
    function createParticle(container) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        const size = Math.random() * 5 + 2;
        const startX = Math.random() * container.offsetWidth;
        const startY = container.offsetHeight + 10;
        const duration = Math.random() * 3 + 2;
        const delay = Math.random() * 2;
        
        particle.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            background: rgba(255, 107, 53, 0.6);
            border-radius: 50%;
            left: ${startX}px;
            top: ${startY}px;
            pointer-events: none;
            animation: particleFloat ${duration}s ease-in ${delay}s infinite;
        `;
        
        return particle;
    }

    function initParticleSystem() {
        const heroSection = document.querySelector('.hero');
        if (!heroSection) return;
        
        const particleContainer = document.createElement('div');
        particleContainer.className = 'particle-container';
        particleContainer.style.cssText = `
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            overflow: hidden;
            pointer-events: none;
            z-index: 1;
        `;
        
        heroSection.appendChild(particleContainer);
        
        for (let i = 0; i < PARTICLE_COUNT; i++) {
            const particle = createParticle(particleContainer);
            particleContainer.appendChild(particle);
        }

        // Add CSS animation
        const style = document.createElement('style');
        style.textContent = `
            @keyframes particleFloat {
                0% {
                    transform: translateY(0) rotate(0deg);
                    opacity: 0;
                }
                10% {
                    opacity: 1;
                }
                90% {
                    opacity: 1;
                }
                100% {
                    transform: translateY(-100vh) rotate(360deg);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }

    // ==================== SCROLL ANIMATIONS ====================
    
    function initScrollAnimations() {
        const elements = document.querySelectorAll('.animate-on-scroll');
        
        const observer = createObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.15, rootMargin: '0px 0px -100px 0px' });

        elements.forEach(element => {
            observer.observe(element);
        });
    }

    // ==================== PRELOADER ====================
    
    function initPreloader() {
        const preloader = document.createElement('div');
        preloader.className = 'preloader';
        preloader.innerHTML = `
            <div class="preloader-content">
                <div class="logo-icon" style="font-size: 4rem; animation: pulse 1s infinite;">🥕</div>
                <div class="spinner"></div>
            </div>
        `;
        preloader.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: white;
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 99999;
            transition: opacity 0.5s ease, visibility 0.5s ease;
        `;
        
        document.body.appendChild(preloader);
        
        window.addEventListener('load', () => {
            setTimeout(() => {
                preloader.style.opacity = '0';
                preloader.style.visibility = 'hidden';
                setTimeout(() => preloader.remove(), 500);
            }, 500);
        });
    }

    // ==================== INITIALIZATION ====================
    
    function init() {
        console.log('✨ Animations initialized');
        
        // Initialize all animations
        initHeroAnimations();
        initCounterAnimations();
        initParallax();
        initMouseParallax();
        initCardHoverEffects();
        initRippleEffect();
        initFloatingElements();
        initTypingEffect();
        initGradientAnimation();
        initScrollAnimations();
        
        // Optional: Comment out if not needed
        // initParticleSystem();
        // initPreloader();
    }

    // ==================== DOM READY ====================
    
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

    // ==================== EXPORTS ====================
    
    window.ZanahoyYa = window.ZanahoyYa || {};
    window.ZanahoyYa.Animations = {
        animateCounter,
        typeWriter,
        createParticle
    };

})();