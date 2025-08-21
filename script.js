/* ===== MOBILE NAVIGATION ===== */
const navMenu = document.getElementById('nav-menu'),
      navToggle = document.getElementById('nav-toggle'),
      navClose = document.getElementById('nav-close'),
      navLinks = document.querySelectorAll('.nav__link');

/* Show menu */
if (navToggle) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.add('show-menu');
    });
}

/* Hide menu */
if (navClose) {
    navClose.addEventListener('click', () => {
        navMenu.classList.remove('show-menu');
    });
}

/* Remove menu mobile when clicking on nav links */
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('show-menu');
    });
});

/* ===== SCROLL SECTIONS ACTIVE LINK ===== */
const sections = document.querySelectorAll('section[id]');

function scrollActive() {
    const scrollY = window.pageYOffset;

    sections.forEach(current => {
        const sectionHeight = current.offsetHeight;
        const sectionTop = current.offsetTop - 50;
        const sectionId = current.getAttribute('id');
        
        const navLink = document.querySelector('.nav__menu a[href*=' + sectionId + ']');
        if (navLink) {
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLink.classList.add('active-link');
            } else {
                navLink.classList.remove('active-link');
            }
        }
    });
}

window.addEventListener('scroll', scrollActive);

/* ===== HEADER SCROLL EFFECT ===== */
const header = document.getElementById('header');

function scrollHeader() {
    if (window.scrollY >= 80) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
}

window.addEventListener('scroll', scrollHeader);

/* ===== SCROLL UP BUTTON ===== */
const scrollUp = document.getElementById('scroll-up');

function scrollUpFunction() {
    if (window.scrollY >= 350) {
        scrollUp.classList.add('show-scroll');
    } else {
        scrollUp.classList.remove('show-scroll');
    }
}

window.addEventListener('scroll', scrollUpFunction);

/* ===== SMOOTH SCROLLING FOR ANCHOR LINKS ===== */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        
        if (target) {
            const header = document.querySelector('.header');
            const headerHeight = header ? header.offsetHeight : 0;
            const targetPosition = target.offsetTop - headerHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

/* ===== SCROLL REVEAL ANIMATIONS ===== */
function revealOnScroll() {
    const elements = document.querySelectorAll('.feature__card, .testimonial__card, .pricing__card');
    
    elements.forEach(element => {
        if (element && element.getBoundingClientRect) {
            const elementTop = element.getBoundingClientRect().top;
            const elementVisible = 150;
            
            if (elementTop < window.innerHeight - elementVisible) {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }
        }
    });
}

// Initialize scroll reveal
window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);

/* ===== INTERSECTION OBSERVER FOR ANIMATIONS ===== */
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.feature__card, .testimonial__card, .pricing__card');
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

/* ===== PARALLAX EFFECT FOR HERO SECTION ===== */
function parallaxEffect() {
    const scrolled = window.pageYOffset;
    const heroImage = document.querySelector('.hero__image');
    
    if (heroImage && heroImage.style) {
        const rate = scrolled * -0.5;
        heroImage.style.transform = `translateY(${rate}px)`;
    }
}

window.addEventListener('scroll', parallaxEffect);

/* ===== COUNTER ANIMATION ===== */
function animateCounters() {
    const counters = document.querySelectorAll('.hero__stat-number');
    
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target') || counter.textContent);
        const increment = target / 100;
        let current = 0;
        
        const updateCounter = () => {
            if (current < target) {
                current += increment;
                counter.textContent = Math.ceil(current);
                setTimeout(updateCounter, 20);
            } else {
                counter.textContent = target;
            }
        };
        
        updateCounter();
    });
}

/* ===== FORM VALIDATION (if forms are added later) ===== */
function validateForm(form) {
    const inputs = form.querySelectorAll('input[required], textarea[required]');
    let isValid = true;
    
    inputs.forEach(input => {
        if (!input.value.trim()) {
            input.classList.add('error');
            isValid = false;
        } else {
            input.classList.remove('error');
        }
    });
    
    return isValid;
}

/* ===== LAZY LOADING FOR IMAGES ===== */
function lazyLoadImages() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

/* ===== MOBILE MENU CLOSE ON OUTSIDE CLICK ===== */
document.addEventListener('click', (e) => {
    if (navMenu && navMenu.classList.contains('show-menu')) {
        if (!navMenu.contains(e.target) && !navToggle.contains(e.target)) {
            navMenu.classList.remove('show-menu');
        }
    }
});

/* ===== KEYBOARD NAVIGATION ===== */
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navMenu && navMenu.classList.contains('show-menu')) {
        navMenu.classList.remove('show-menu');
    }
});

/* ===== PERFORMANCE OPTIMIZATION ===== */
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

// Debounce scroll events for better performance
const debouncedScrollHandler = debounce(() => {
    scrollActive();
    scrollHeader();
    scrollUpFunction();
    parallaxEffect();
}, 10);

window.addEventListener('scroll', debouncedScrollHandler);

/* ===== ACCESSIBILITY IMPROVEMENTS ===== */
function improveAccessibility() {
    try {
        // Add skip to main content link
        const skipLink = document.createElement('a');
        skipLink.href = '#main';
        skipLink.textContent = 'Skip to main content';
        skipLink.className = 'skip-link';
        skipLink.style.cssText = `
            position: absolute;
            top: -40px;
            left: 6px;
            background: var(--primary-color);
            color: white;
            padding: 8px;
            text-decoration: none;
            border-radius: 4px;
            z-index: 10000;
        `;
        
        skipLink.addEventListener('focus', () => {
            skipLink.style.top = '6px';
        });
        
        skipLink.addEventListener('blur', () => {
            skipLink.style.top = '-40px';
        });
        
        if (document.body) {
            document.body.insertBefore(skipLink, document.body.firstChild);
        }
        
        // Add main landmark
        const main = document.querySelector('main');
        if (main && !main.id) {
            main.id = 'main';
        }
    } catch (error) {
        console.error('Error in accessibility improvements:', error);
    }
}

/* ===== INITIALIZE ALL FUNCTIONALITY ===== */
document.addEventListener('DOMContentLoaded', () => {
    try {
        improveAccessibility();
        lazyLoadImages();
        
        // Add loading animation
        if (document.body) {
            document.body.classList.add('loaded');
        }
        
        // Initialize any additional features
        console.log('ChronoSync Landing Page Loaded Successfully! 🚀');
    } catch (error) {
        console.error('Error during page initialization:', error);
    }
});

/* ===== ERROR HANDLING ===== */
window.addEventListener('error', (e) => {
    console.error('Page Error:', e.error);
});

/* ===== RESIZE HANDLER ===== */
let resizeTimer;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
        // Handle resize events
        if (window.innerWidth > 768 && navMenu) {
            navMenu.classList.remove('show-menu');
        }
    }, 250);
});

/* ===== TOUCH SUPPORT FOR MOBILE ===== */
if ('ontouchstart' in window) {
    document.body.classList.add('touch-device');
    
    // Add touch-specific event handlers if needed
    document.addEventListener('touchstart', () => {}, {passive: true});
}

/* ===== SERVICE WORKER REGISTRATION (for PWA features) ===== */
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // Register service worker for offline functionality
        // navigator.serviceWorker.register('/sw.js');
    });
}

/* ===== ANALYTICS AND TRACKING (placeholder) ===== */
function trackEvent(eventName, eventData = {}) {
    // Placeholder for analytics tracking
    console.log('Event tracked:', eventName, eventData);
    
    // Example: track button clicks
    if (eventName === 'button_click') {
        // Send to analytics service
        // gtag('event', 'click', { event_category: 'button', event_label: eventData.label });
    }
}

// Track CTA button clicks
document.addEventListener('click', (e) => {
    if (e.target.closest('.button')) {
        const button = e.target.closest('.button');
        const buttonText = button.textContent.trim();
        trackEvent('button_click', { label: buttonText, section: button.closest('section')?.id || 'unknown' });
    }
});

/* ===== PERFORMANCE MONITORING ===== */
function measurePerformance() {
    if ('performance' in window) {
        window.addEventListener('load', () => {
            setTimeout(() => {
                const perfData = performance.getEntriesByType('navigation')[0];
                if (perfData) {
                    console.log('Page Load Time:', perfData.loadEventEnd - perfData.loadEventStart, 'ms');
                }
            }, 0);
        });
    }
}

measurePerformance();
