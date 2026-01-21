// ========================================
// ZANAHOY-YA! - Navigation
// ========================================

(function() {
    'use strict';

    // ==================== ELEMENTS ====================
    const navbar = document.getElementById('navbar');
    const navMenu = document.getElementById('navMenu');
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.querySelectorAll('.nav-link');
    const body = document.body;

    // ==================== STATE ====================
    let lastScrollTop = 0;
    let isMenuOpen = false;
    let currentSection = 'hero';

    // ==================== NAVBAR SCROLL BEHAVIOR ====================
    
    function handleNavbarScroll() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        // Add/remove scrolled class
        if (scrollTop > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Hide/show navbar on scroll (optional)
        // Uncomment if you want auto-hide behavior
        /*
        if (scrollTop > lastScrollTop && scrollTop > 100) {
            navbar.style.transform = 'translateY(-100%)';
        } else {
            navbar.style.transform = 'translateY(0)';
        }
        */

        lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
    }

    // Throttled scroll handler
    const throttledScrollHandler = window.ZanahoyYa.throttle(handleNavbarScroll, 100);

    // ==================== MOBILE MENU TOGGLE ====================
    
    function toggleMenu() {
        isMenuOpen = !isMenuOpen;
        
        navMenu.classList.toggle('active');
        menuToggle.classList.toggle('active');
        body.classList.toggle('menu-open');

        // Prevent body scroll when menu is open
        if (isMenuOpen) {
            body.style.overflow = 'hidden';
        } else {
            body.style.overflow = '';
        }

        // Update aria attributes
        menuToggle.setAttribute('aria-expanded', isMenuOpen);
    }

    function closeMenu() {
        if (isMenuOpen) {
            isMenuOpen = false;
            navMenu.classList.remove('active');
            menuToggle.classList.remove('active');
            body.classList.remove('menu-open');
            body.style.overflow = '';
            menuToggle.setAttribute('aria-expanded', 'false');
        }
    }

    // ==================== SMOOTH SCROLL NAVIGATION ====================
    
    function handleNavClick(e) {
        const href = e.currentTarget.getAttribute('href');
        
        // Only handle internal links
        if (href && href.startsWith('#')) {
            e.preventDefault();
            
            const targetId = href.substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                closeMenu();
                window.ZanahoyYa.smoothScrollTo(targetElement, 800);
                
                // Update URL without triggering scroll
                history.pushState(null, null, href);
            }
        }
    }

    // ==================== ACTIVE SECTION DETECTION ====================
    
    function updateActiveSection() {
        const sections = document.querySelectorAll('section[id]');
        const scrollPosition = window.pageYOffset + 150; // Offset for navbar

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                if (currentSection !== sectionId) {
                    currentSection = sectionId;
                    updateActiveNavLink(sectionId);
                }
            }
        });
    }

    function updateActiveNavLink(sectionId) {
        navLinks.forEach(link => {
            const href = link.getAttribute('href');
            link.classList.remove('active');
            
            if (href === `#${sectionId}`) {
                link.classList.add('active');
            }
        });
    }

    // Throttled section detector
    const throttledSectionDetector = window.ZanahoyYa.throttle(updateActiveSection, 100);

    // ==================== KEYBOARD NAVIGATION ====================
    
    function handleKeyboardNav(e) {
        // Close menu on Escape
        if (e.key === 'Escape' && isMenuOpen) {
            closeMenu();
        }

        // Navigate menu items with arrow keys
        if (isMenuOpen && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) {
            e.preventDefault();
            const menuItems = Array.from(navMenu.querySelectorAll('.nav-link'));
            const currentIndex = menuItems.indexOf(document.activeElement);
            
            let nextIndex;
            if (e.key === 'ArrowDown') {
                nextIndex = currentIndex + 1;
                if (nextIndex >= menuItems.length) nextIndex = 0;
            } else {
                nextIndex = currentIndex - 1;
                if (nextIndex < 0) nextIndex = menuItems.length - 1;
            }
            
            menuItems[nextIndex].focus();
        }
    }

    // ==================== CLICK OUTSIDE TO CLOSE ====================
    
    function handleClickOutside(e) {
        if (isMenuOpen && 
            !navMenu.contains(e.target) && 
            !menuToggle.contains(e.target)) {
            closeMenu();
        }
    }

    // ==================== RESIZE HANDLER ====================
    
    function handleResize() {
        const breakpoint = window.ZanahoyYa.getCurrentBreakpoint();
        
        // Close menu on larger screens
        if ((breakpoint === 'lg' || breakpoint === 'xl' || breakpoint === 'xxl') && isMenuOpen) {
            closeMenu();
        }
    }

    const debouncedResizeHandler = window.ZanahoyYa.debounce(handleResize, 250);

    // ==================== LOGO ANIMATION ====================
    
    function animateLogo() {
        const logoIcon = document.querySelector('.logo-icon');
        if (logoIcon) {
            logoIcon.addEventListener('mouseenter', () => {
                logoIcon.style.animation = 'none';
                setTimeout(() => {
                    logoIcon.style.animation = 'bounce 0.6s ease';
                }, 10);
            });
        }
    }

    // ==================== STICKY CTA (Optional) ====================
    
    function initStickyCTA() {
        const heroCTA = document.querySelector('.hero-cta');
        const stickyCTA = document.createElement('div');
        stickyCTA.className = 'sticky-cta';
        stickyCTA.innerHTML = `
            <a href="#register" class="btn btn-primary">
                Únete Ahora
                <span class="btn-icon">→</span>
            </a>
        `;
        stickyCTA.style.cssText = `
            position: fixed;
            bottom: 20px;
            right: 20px;
            z-index: 999;
            opacity: 0;
            transform: translateY(20px);
            transition: all 0.3s ease;
            display: none;
        `;

        document.body.appendChild(stickyCTA);

        window.addEventListener('scroll', window.ZanahoyYa.throttle(() => {
            if (window.pageYOffset > window.innerHeight) {
                stickyCTA.style.display = 'block';
                setTimeout(() => {
                    stickyCTA.style.opacity = '1';
                    stickyCTA.style.transform = 'translateY(0)';
                }, 10);
            } else {
                stickyCTA.style.opacity = '0';
                stickyCTA.style.transform = 'translateY(20px)';
                setTimeout(() => {
                    stickyCTA.style.display = 'none';
                }, 300);
            }
        }, 200));

        stickyCTA.querySelector('a').addEventListener('click', handleNavClick);
    }

    // ==================== NAVIGATION BREADCRUMB ====================
    
    function updateBreadcrumb() {
        const breadcrumb = document.querySelector('.breadcrumb');
        if (breadcrumb && currentSection) {
            const sectionTitle = document.querySelector(`#${currentSection} .section-title`)?.textContent || '';
            breadcrumb.textContent = sectionTitle;
        }
    }

    // ==================== SCROLL PROGRESS INDICATOR ====================
    
    function initScrollProgress() {
        const progressBar = document.createElement('div');
        progressBar.className = 'scroll-progress';
        progressBar.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 0%;
            height: 3px;
            background: linear-gradient(90deg, #FF6B35, #F77F00);
            z-index: 9999;
            transition: width 0.1s ease;
        `;
        
        document.body.appendChild(progressBar);

        window.addEventListener('scroll', window.ZanahoyYa.throttle(() => {
            const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const scrolled = (window.pageYOffset / windowHeight) * 100;
            progressBar.style.width = scrolled + '%';
        }, 50));
    }

    // ==================== EVENT LISTENERS ====================
    
    function attachEventListeners() {
        // Scroll events
        window.addEventListener('scroll', throttledScrollHandler);
        window.addEventListener('scroll', throttledSectionDetector);

        // Menu toggle
        if (menuToggle) {
            menuToggle.addEventListener('click', toggleMenu);
        }

        // Navigation links
        navLinks.forEach(link => {
            link.addEventListener('click', handleNavClick);
        });

        // Keyboard navigation
        document.addEventListener('keydown', handleKeyboardNav);

        // Click outside to close
        document.addEventListener('click', handleClickOutside);

        // Resize handler
        window.addEventListener('resize', debouncedResizeHandler);

        // All CTA buttons
        const ctaButtons = document.querySelectorAll('a[href="#register"]');
        ctaButtons.forEach(btn => {
            btn.addEventListener('click', handleNavClick);
        });
    }

    // ==================== INITIALIZATION ====================
    
    function init() {
        console.log('🧭 Navigation initialized');
        
        attachEventListeners();
        animateLogo();
        
        // Optional features (comment out if not needed)
        // initStickyCTA();
        initScrollProgress();
        
        // Set initial active section
        updateActiveSection();

        // Handle direct navigation via URL hash
        if (window.location.hash) {
            const targetElement = document.querySelector(window.location.hash);
            if (targetElement) {
                setTimeout(() => {
                    window.ZanahoyYa.smoothScrollTo(targetElement, 800);
                }, 100);
            }
        }
    }

    // ==================== DOM READY ====================
    
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

    // ==================== EXPORTS ====================
    
    window.ZanahoyYa = window.ZanahoyYa || {};
    window.ZanahoyYa.Navigation = {
        toggleMenu,
        closeMenu,
        updateActiveSection,
        handleNavClick
    };

})();