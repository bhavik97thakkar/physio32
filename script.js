// Enhanced Mobile Navigation
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
    document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : 'auto';
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
        document.body.style.overflow = 'auto';
    });
});

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
    if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
});

// Enhanced Navbar scroll effects
let lastScrollY = window.scrollY;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    const currentScrollY = window.scrollY;
    
    // Add/remove scrolled class
    if (currentScrollY > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    
    // Hide/show navbar on scroll
    if (currentScrollY > lastScrollY && currentScrollY > 200) {
        navbar.style.transform = 'translateY(-100%)';
    } else {
        navbar.style.transform = 'translateY(0)';
    }
    
    lastScrollY = currentScrollY;
});

// Enhanced Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -10% 0px'
};

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            // Add staggered animation delay
            setTimeout(() => {
                entry.target.classList.add('revealed');
                entry.target.classList.add('aos-animate');
            }, index * 100);
        }
    });
}, observerOptions);

// Smooth scrolling for anchor links with offset
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 80; // Account for fixed navbar
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Enhanced Contact Form Handler
class ContactFormHandler {
    constructor() {
        this.form = document.getElementById('contactForm');
        this.init();
    }
    
    init() {
        if (!this.form) return;
        
        this.form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleSubmit();
        });
        
        // Real-time validation
        this.form.querySelectorAll('input, select, textarea').forEach(field => {
            field.addEventListener('blur', () => this.validateField(field));
            field.addEventListener('input', () => this.clearErrors(field));
        });
    }
    
    validateField(field) {
        const value = field.value.trim();
        let isValid = true;
        let errorMessage = '';
        
        // Remove existing error styles
        this.clearErrors(field);
        
        if (field.hasAttribute('required') && !value) {
            isValid = false;
            errorMessage = 'This field is required';
        } else if (field.type === 'email' && value && !this.isValidEmail(value)) {
            isValid = false;
            errorMessage = 'Please enter a valid email address';
        } else if (field.type === 'tel' && value && !this.isValidPhone(value)) {
            isValid = false;
            errorMessage = 'Please enter a valid phone number';
        }
        
        if (!isValid) {
            this.showFieldError(field, errorMessage);
        }
        
        return isValid;
    }
    
    isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
    
    isValidPhone(phone) {
        const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
        return phoneRegex.test(phone.replace(/[\s\-\(\)]/g, ''));
    }
    
    showFieldError(field, message) {
        field.style.borderColor = '#ef4444';
        field.style.boxShadow = '0 0 0 3px rgba(239, 68, 68, 0.1)';
        
        // Create error message element
        const errorElement = document.createElement('span');
        errorElement.className = 'field-error';
        errorElement.textContent = message;
        errorElement.style.cssText = `
            color: #ef4444;
            font-size: 0.875rem;
            margin-top: 0.25rem;
            display: block;
        `;
        
        field.parentNode.appendChild(errorElement);
    }
    
    clearErrors(field) {
        field.style.borderColor = '';
        field.style.boxShadow = '';
        
        const errorElement = field.parentNode.querySelector('.field-error');
        if (errorElement) {
            errorElement.remove();
        }
    }
    
    async handleSubmit() {
        const formData = new FormData(this.form);
        const submitButton = this.form.querySelector('button[type="submit"]');
        
        // Validate all fields
        let isFormValid = true;
        this.form.querySelectorAll('input, select, textarea').forEach(field => {
            if (!this.validateField(field)) {
                isFormValid = false;
            }
        });
        
        if (!isFormValid) {
            this.showNotification('Please fix the errors above', 'error');
            return;
        }
        
        // Show loading state
        this.addLoadingState(submitButton);
        
        try {
            // Simulate API call
            await this.simulateFormSubmission(formData);
            
            // Show success message
            this.showNotification('Thank you! We\'ll get back to you within 24 hours.', 'success');
            this.form.reset();
            
        } catch (error) {
            console.error('Form submission error:', error);
            this.showNotification('Something went wrong. Please try again or call us directly.', 'error');
        } finally {
            this.removeLoadingState(submitButton);
        }
    }
    
    async simulateFormSubmission(formData) {
        // Simulate network delay
        return new Promise((resolve) => {
            setTimeout(() => {
                console.log('Form data:', Object.fromEntries(formData));
                resolve();
            }, 2000);
        });
    }
    
    addLoadingState(button) {
        button.disabled = true;
        button.classList.add('loading');
        button.innerHTML = `
            <span style="opacity: 0.7;">Sending...</span>
        `;
    }
    
    removeLoadingState(button) {
        button.disabled = false;
        button.classList.remove('loading');
        button.innerHTML = `
            <span class="btn-text">Send Message</span>
            <span class="btn-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <line x1="22" y1="2" x2="11" y2="13"></line>
                    <polygon points="22,2 15,22 11,13 2,9"></polygon>
                </svg>
            </span>
        `;
    }
    
    showNotification(message, type = 'info') {
        // Remove existing notifications
        document.querySelectorAll('.notification').forEach(n => n.remove());
        
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#3b82f6'};
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 12px;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
            z-index: 9999;
            transform: translateX(100%);
            transition: transform 0.4s ease;
            max-width: 400px;
            font-weight: 500;
        `;
        
        notification.textContent = message;
        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);
        
        // Auto remove
        setTimeout(() => {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => notification.remove(), 400);
        }, 5000);
    }
}

// Enhanced loading states for buttons
function addLoadingState(button, originalText, duration = 2000) {
    if (button.classList.contains('loading')) return;
    
    button.classList.add('loading');
    button.disabled = true;
    button.style.pointerEvents = 'none';
    
    const originalHTML = button.innerHTML;
    button.innerHTML = `
        <span style="opacity: 0.7;">Loading...</span>
    `;
    
    setTimeout(() => {
        button.classList.remove('loading');
        button.disabled = false;
        button.style.pointerEvents = 'auto';
        button.innerHTML = originalHTML;
        
        // Show success feedback
        button.style.background = 'linear-gradient(135deg, #10B981, #34D399)';
        button.innerHTML = '✓ Success!';
        
        setTimeout(() => {
            button.style.background = '';
            button.innerHTML = originalHTML;
        }, 1500);
    }, duration);
}

// Enhanced CTA button interactions
document.querySelectorAll('.btn, .action-btn').forEach(button => {
    if (button.textContent.includes('Book Appointment') || button.textContent.includes('Call Now')) {
        button.addEventListener('click', (e) => {
            if (!button.href || button.href.includes('#')) {
                e.preventDefault();
                const originalText = button.innerHTML;
                addLoadingState(button, originalText);
            }
        });
    }
});

// Click-to-copy functionality with enhanced feedback
document.querySelectorAll('.info-card').forEach(card => {
    const content = card.querySelector('.info-content p');
    if (content && (content.textContent.includes('@') || content.textContent.includes('+91'))) {
        card.style.cursor = 'pointer';
        card.title = 'Click to copy';
        
        card.addEventListener('click', async (e) => {
            e.preventDefault();
            
            try {
                await navigator.clipboard.writeText(content.textContent.trim());
                
                // Enhanced success feedback
                const originalText = content.textContent;
                const originalColor = content.style.color;
                
                content.textContent = '✓ Copied!';
                content.style.color = 'var(--primary-color)';
                content.style.fontWeight = '600';
                card.style.transform = 'translateY(-5px) translateX(5px) scale(1.02)';
                
                setTimeout(() => {
                    content.textContent = originalText;
                    content.style.color = originalColor;
                    content.style.fontWeight = '';
                    card.style.transform = '';
                }, 2000);
            } catch (err) {
                console.error('Failed to copy text: ', err);
                // Fallback for older browsers
                const textArea = document.createElement('textarea');
                textArea.value = content.textContent.trim();
                document.body.appendChild(textArea);
                textArea.select();
                document.execCommand('copy');
                document.body.removeChild(textArea);
                
                content.textContent = '✓ Copied!';
                setTimeout(() => {
                    content.textContent = originalText;
                }, 2000);
            }
        });
    }
});

// Enhanced lazy loading with fade-in effect
const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const img = entry.target;
            
            // Add loading placeholder
            img.style.opacity = '0';
            img.style.transition = 'opacity 0.6s ease';
            img.style.filter = 'blur(5px)';
            
            img.onload = () => {
                img.style.opacity = '1';
                img.style.filter = 'blur(0px)';
            };
            
            // Handle error case
            img.onerror = () => {
                img.style.opacity = '0.5';
                img.style.filter = 'blur(0px)';
            };
            
            imageObserver.unobserve(img);
        }
    });
}, { rootMargin: '50px' });

// Parallax effect for hero section
function updateParallax() {
    const scrolled = window.pageYOffset;
    const heroImage = document.querySelector('.hero-image');
    
    if (heroImage && scrolled < window.innerHeight) {
        const rate = scrolled * -0.5;
        heroImage.style.transform = `translate3d(0, ${rate}px, 0) scale(1.05)`;
    }
}

// Throttled scroll handler for parallax
let ticking = false;
function requestTick() {
    if (!ticking) {
        requestAnimationFrame(updateParallax);
        ticking = true;
        setTimeout(() => { ticking = false; }, 16); // ~60fps
    }
}

// Add floating action button
function createFloatingButton() {
    const floatingBtn = document.createElement('a');
    floatingBtn.href = '#contact';
    floatingBtn.className = 'floating-btn';
    floatingBtn.innerHTML = `
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
        </svg>
    `;
    floatingBtn.title = 'Quick Contact';
    
    // Show/hide based on scroll position
    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            floatingBtn.style.opacity = '1';
            floatingBtn.style.visibility = 'visible';
        } else {
            floatingBtn.style.opacity = '0';
            floatingBtn.style.visibility = 'hidden';
        }
    });
    
    document.body.appendChild(floatingBtn);
}

// Enhanced Stats Counter Animation
class StatsCounter {
    constructor() {
        this.stats = document.querySelectorAll('.stat-number');
        this.init();
    }
    
    init() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.animateCounter(entry.target);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        
        this.stats.forEach(stat => observer.observe(stat));
    }
    
    animateCounter(element) {
        const target = element.textContent.replace(/[^\d.]/g, '');
        const isDecimal = target.includes('.');
        const finalValue = parseFloat(target);
        const suffix = element.textContent.replace(/[\d.]/g, '');
        
        let current = 0;
        const increment = finalValue / 60; // 60 frames for 1 second at 60fps
        
        const updateCounter = () => {
            current += increment;
            if (current >= finalValue) {
                element.textContent = isDecimal ? 
                    `${finalValue.toFixed(1)}${suffix}` : 
                    `${Math.round(finalValue)}${suffix}`;
                return;
            }
            
            element.textContent = isDecimal ? 
                `${current.toFixed(1)}${suffix}` : 
                `${Math.round(current)}${suffix}`;
            
            requestAnimationFrame(updateCounter);
        };
        
        element.textContent = isDecimal ? `0.0${suffix}` : `0${suffix}`;
        requestAnimationFrame(updateCounter);
    }
}

// Enhanced accessibility improvements
function enhanceAccessibility() {
    // Add skip to content link
    const skipLink = document.createElement('a');
    skipLink.href = '#main-content';
    skipLink.textContent = 'Skip to main content';
    skipLink.style.cssText = `
        position: absolute;
        left: -9999px;
        z-index: 999;
        padding: 1em;
        background: var(--primary-color);
        color: white;
        text-decoration: none;
        border-radius: 0 0 8px 0;
    `;
    skipLink.addEventListener('focus', () => {
        skipLink.style.left = '0';
        skipLink.style.top = '0';
    });
    skipLink.addEventListener('blur', () => {
        skipLink.style.left = '-9999px';
    });
    
    document.body.insertBefore(skipLink, document.body.firstChild);
    
    // Add main content landmark
    const heroSection = document.querySelector('.hero');
    if (heroSection) {
        heroSection.id = 'main-content';
    }
    
    // Enhance button labels
    document.querySelectorAll('.hamburger').forEach(button => {
        button.setAttribute('aria-label', 'Toggle navigation menu');
        button.setAttribute('aria-expanded', 'false');
    });
    
    // Update aria-expanded for mobile menu
    hamburger.addEventListener('click', () => {
        const isExpanded = navMenu.classList.contains('active');
        hamburger.setAttribute('aria-expanded', isExpanded);
    });
    
    // Add aria-labels to social links
    document.querySelectorAll('.social-links a').forEach(link => {
        const platform = link.href.includes('instagram') ? 'Instagram' : 'Social media';
        link.setAttribute('aria-label', `Visit our ${platform} page (opens in new tab)`);
    });
    
    // Add proper form labels
    document.querySelectorAll('.form-group').forEach(group => {
        const label = group.querySelector('label');
        const input = group.querySelector('input, select, textarea');
        if (label && input) {
            const id = input.id || `field-${Math.random().toString(36).substr(2, 9)}`;
            input.id = id;
            label.setAttribute('for', id);
        }
    });
}

// Performance monitoring
function initPerformanceMonitoring() {
    // Monitor Core Web Vitals
    if ('web-vital' in window) {
        // This would integrate with actual web vitals library
        console.log('Web Vitals monitoring initialized');
    }
    
    // Monitor page load time
    window.addEventListener('load', () => {
        const loadTime = performance.timing.loadEventEnd - performance.timing.navigationStart;
        console.log('Page load time:', loadTime + 'ms');
        
        // Log to analytics if needed
        if (loadTime > 3000) {
            console.warn('Page load time is slower than recommended');
        }
    });
}

// Enhanced Form Field Animations
function addFormFieldAnimations() {
    document.querySelectorAll('.form-group input, .form-group select, .form-group textarea').forEach(field => {
        field.addEventListener('focus', () => {
            field.parentNode.style.transform = 'translateY(-2px)';
            field.parentNode.style.transition = 'transform 0.2s ease';
        });
        
        field.addEventListener('blur', () => {
            field.parentNode.style.transform = '';
        });
    });
}

// Scroll-triggered animations for testimonials
function initTestimonialAnimations() {
    const testimonialCards = document.querySelectorAll('.testimonial-card');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 200);
            }
        });
    }, { threshold: 0.2 });
    
    testimonialCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'all 0.6s ease';
        observer.observe(card);
    });
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Initialize contact form handler
    new ContactFormHandler();
    
    // Initialize stats counter
    new StatsCounter();
    
    // Setup intersection observer for animations
    document.querySelectorAll('.value-card, .service-card, .choose-item, .info-card').forEach(el => {
        el.classList.add('section-reveal');
        revealObserver.observe(el);
    });
    
    // Setup image lazy loading
    document.querySelectorAll('img[src]').forEach(img => {
        imageObserver.observe(img);
    });
    
    // Add floating button
    createFloatingButton();
    
    // Enhance accessibility
    enhanceAccessibility();
    
    // Initialize performance monitoring
    initPerformanceMonitoring();
    
    // Add form field animations
    addFormFieldAnimations();
    
    // Initialize testimonial animations
    initTestimonialAnimations();
    
    // Add parallax effect if user prefers motion
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        window.addEventListener('scroll', requestTick);
    }
    
    // Add smooth reveal animations with stagger
    setTimeout(() => {
        document.querySelectorAll('.section-reveal').forEach((el, index) => {
            setTimeout(() => {
                el.style.transitionDelay = `${index * 100}ms`;
            }, 100);
        });
    }, 500);
});

// Handle reduced motion preferences
const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
mediaQuery.addListener((e) => {
    if (e.matches) {
        document.body.style.setProperty('--animation-duration', '0.01ms');
        document.body.style.setProperty('--transition-duration', '0.01ms');
    } else {
        document.body.style.removeProperty('--animation-duration');
        document.body.style.removeProperty('--transition-duration');
    }
});

// Service Worker registration for offline support
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then((registration) => {
                console.log('SW registered: ', registration);
            })
            .catch((registrationError) => {
                console.log('SW registration failed: ', registrationError);
            });
    });
}

// Add error boundary for JavaScript errors
window.addEventListener('error', (e) => {
    console.error('JavaScript error:', e.error);
    // Could send to analytics here
});

// Add unhandled promise rejection handler
window.addEventListener('unhandledrejection', (e) => {
    console.error('Unhandled promise rejection:', e.reason);
    // Could send to analytics here
});

// Enhanced map interaction
function enhanceMapInteraction() {
    const mapContainer = document.querySelector('.map-container');
    if (mapContainer) {
        mapContainer.addEventListener('click', () => {
            const map = mapContainer.querySelector('.map');
            map.style.pointerEvents = 'auto';
            
            // Reset pointer events after 3 seconds
            setTimeout(() => {
                map.style.pointerEvents = 'none';
            }, 3000);
        });
    }
}

// Initialize map interaction enhancement
document.addEventListener('DOMContentLoaded', enhanceMapInteraction);
