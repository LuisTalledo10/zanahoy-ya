// ========================================
// ZANAHOY-YA! - Main JavaScript
// ========================================

(function() {
    'use strict';

    // ==================== CONSTANTS ====================
    const BREAKPOINTS = {
        xs: 0,
        sm: 576,
        md: 768,
        lg: 992,
        xl: 1200,
        xxl: 1400
    };

    const SCROLL_THRESHOLD = 100;
    const DEBOUNCE_DELAY = 150;

    // ==================== UTILITY FUNCTIONS ====================
    
    /**
     * Debounce function to limit function calls
     */
    function debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }

    /**
     * Throttle function to limit function calls
     */
    function throttle(func, limit) {
        let inThrottle;
        return function(...args) {
            if (!inThrottle) {
                func.apply(this, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    }

    /**
     * Check if element is in viewport
     */
    function isInViewport(element, offset = 0) {
        const rect = element.getBoundingClientRect();
        return (
            rect.top >= 0 - offset &&
            rect.left >= 0 &&
            rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) + offset &&
            rect.right <= (window.innerWidth || document.documentElement.clientWidth)
        );
    }

    /**
     * Get current breakpoint
     */
    function getCurrentBreakpoint() {
        const width = window.innerWidth;
        if (width < BREAKPOINTS.sm) return 'xs';
        if (width < BREAKPOINTS.md) return 'sm';
        if (width < BREAKPOINTS.lg) return 'md';
        if (width < BREAKPOINTS.xl) return 'lg';
        if (width < BREAKPOINTS.xxl) return 'xl';
        return 'xxl';
    }

    /**
     * Smooth scroll to element
     */
    function smoothScrollTo(target, duration = 1000) {
        const targetPosition = target.getBoundingClientRect().top + window.pageYOffset;
        const startPosition = window.pageYOffset;
        const distance = targetPosition - startPosition - 80; // 80px offset for navbar
        const startTime = performance.now();

        function animation(currentTime) {
            const timeElapsed = currentTime - startTime;
            const progress = Math.min(timeElapsed / duration, 1);
            const ease = easeInOutCubic(progress);
            
            window.scrollTo(0, startPosition + distance * ease);
            
            if (timeElapsed < duration) {
                requestAnimationFrame(animation);
            }
        }

        function easeInOutCubic(t) {
            return t < 0.5 
                ? 4 * t * t * t 
                : (t - 1) * (2 * t - 2) * (2 * t - 2) + 1;
        }

        requestAnimationFrame(animation);
    }

    /**
     * Add class with delay
     */
    function addClassWithDelay(element, className, delay) {
        setTimeout(() => {
            element.classList.add(className);
        }, delay);
    }

    /**
     * Create ripple effect
     */
    function createRipple(event, element) {
        const ripple = document.createElement('span');
        const rect = element.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = event.clientX - rect.left - size / 2;
        const y = event.clientY - rect.top - size / 2;

        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple');

        element.appendChild(ripple);

        setTimeout(() => {
            ripple.remove();
        }, 600);
    }

    // ==================== SCROLL REVEAL ANIMATIONS ====================
    
    function initScrollReveal() {
        const revealElements = document.querySelectorAll('.scroll-reveal, .scroll-reveal-left, .scroll-reveal-right, .scroll-reveal-scale');
        
        const observerOptions = {
            threshold: 0.15,
            rootMargin: '0px 0px -100px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        revealElements.forEach(element => {
            observer.observe(element);
        });
    }

    // ==================== STAGGER ANIMATIONS ====================
    
    function initStaggerAnimations() {
        const staggerGroups = document.querySelectorAll('.profiles-grid, .mission-grid, .services-showcase');
        
        const observerOptions = {
            threshold: 0.2
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const items = entry.target.querySelectorAll('.profile-card, .mission-card, .service-item');
                    items.forEach((item, index) => {
                        item.classList.add('stagger-item');
                        addClassWithDelay(item, 'animate', index * 100);
                    });
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        staggerGroups.forEach(group => {
            observer.observe(group);
        });
    }

    // ==================== LAZY LOADING IMAGES ====================
    
    function initLazyLoading() {
        const lazyImages = document.querySelectorAll('img[data-src]');
        
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    imageObserver.unobserve(img);
                }
            });
        });

        lazyImages.forEach(img => {
            imageObserver.observe(img);
        });
    }

    // ==================== PERFORMANCE MONITORING ====================
    
    function logPerformance() {
        if ('performance' in window) {
            window.addEventListener('load', () => {
                setTimeout(() => {
                    const perfData = window.performance.timing;
                    const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
                    const connectTime = perfData.responseEnd - perfData.requestStart;
                    const renderTime = perfData.domComplete - perfData.domLoading;

                    console.log('📊 Performance Metrics:');
                    console.log(`⏱️ Page Load Time: ${pageLoadTime}ms`);
                    console.log(`🔌 Connect Time: ${connectTime}ms`);
                    console.log(`🎨 Render Time: ${renderTime}ms`);
                }, 0);
            });
        }
    }

    // ==================== INITIALIZATION ====================
    
    function init() {
        console.log('🚀 Zanahoy-ya! initialized');
        
        // Initialize scroll animations
        initScrollReveal();
        initStaggerAnimations();
        
        // Initialize lazy loading
        initLazyLoading();
        
        // Log performance metrics
        if (process.env.NODE_ENV === 'development') {
            logPerformance();
        }
        
        // Add loaded class to body
        document.body.classList.add('loaded');
    }

    // ==================== DOM READY ====================
    
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

    // ==================== EXPORTS ====================
    
    window.ZanahoyYa = {
        debounce,
        throttle,
        isInViewport,
        getCurrentBreakpoint,
        smoothScrollTo,
        createRipple
    };

})();