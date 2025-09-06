// =====================================
// MAIN JAVASCRIPT - FUNI WEBSITE
// =====================================

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initAnimations();
    initNavigation();
    initHeroAnimations();
    initSpaceCards();
    initProductCards();
    initLazyLoading();
});

// =====================================
// GSAP ANIMATIONS SETUP
// =====================================

function initAnimations() {
    gsap.registerPlugin(ScrollTrigger);

    // Refresh ScrollTrigger when page loads
    ScrollTrigger.refresh();
}

// =====================================
// NAVIGATION
// =====================================

function initNavigation() {
    const header = document.querySelector('.header');
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('.nav-menu');

    // Header scroll behavior
    ScrollTrigger.create({
        start: "top -80",
        end: 99999,
        toggleClass: {className: "scrolled", targets: header}
    });

    // Mobile menu toggle
    if (menuToggle) {
        menuToggle.addEventListener('click', function() {
            this.classList.toggle('active');
            navMenu.classList.toggle('active');
            document.body.classList.toggle('menu-open');
        });
    }

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ 
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// =====================================
// HERO ANIMATIONS
// =====================================

function initHeroAnimations() {
    const heroTitle = document.querySelector('.hero-title');
    const heroLines = document.querySelectorAll('.hero-title .line');
    const scrollIndicator = document.querySelector('.scroll-indicator');

    if (heroLines.length > 0) {
        // Initial setup
        gsap.set(heroLines, { opacity: 0, y: 40 });
        gsap.set(scrollIndicator, { opacity: 0, y: 20 });

        // Animation timeline
        const tl = gsap.timeline({ delay: 0.5 });
        
        tl.to(heroLines, {
            opacity: 1,
            y: 0,
            duration: 1.2,
            stagger: 0.2,
            ease: "power3.out"
        })
        .to(scrollIndicator, {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power2.out"
        }, "-=0.5");
    }

    // Parallax effect for hero image
    const heroImage = document.querySelector('.hero-image');
    if (heroImage) {
        gsap.to(heroImage, {
            yPercent: -30,
            ease: "none",
            scrollTrigger: {
                trigger: ".hero",
                start: "top top",
                end: "bottom top",
                scrub: true
            }
        });
    }
}

// =====================================
// SPACE CARDS ANIMATIONS
// =====================================

function initSpaceCards() {
    const spaceCards = document.querySelectorAll('.space-card');
    
    spaceCards.forEach((card, index) => {
        gsap.set(card, { opacity: 0, y: 40 });
        
        gsap.to(card, {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power2.out",
            scrollTrigger: {
                trigger: card,
                start: "top 85%",
                toggleActions: "play none none reverse"
            }
        });

        // Hover animations
        const cardImage = card.querySelector('.space-image img');
        const cardInfo = card.querySelector('.space-info');
        
        card.addEventListener('mouseenter', function() {
            gsap.to(cardImage, {
                scale: 1.05,
                duration: 0.6,
                ease: "power2.out"
            });
            
            gsap.to(cardInfo, {
                y: 0,
                duration: 0.4,
                ease: "power2.out"
            });
        });
        
        card.addEventListener('mouseleave', function() {
            gsap.to(cardImage, {
                scale: 1,
                duration: 0.6,
                ease: "power2.out"
            });
            
            gsap.to(cardInfo, {
                y: 20,
                duration: 0.4,
                ease: "power2.out"
            });
        });
    });
}

// =====================================
// PRODUCT CARDS ANIMATIONS
// =====================================

function initProductCards() {
    const productCards = document.querySelectorAll('.product-card');
    
    productCards.forEach(card => {
        gsap.set(card, { opacity: 0, y: 30 });
        
        gsap.to(card, {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power2.out",
            scrollTrigger: {
                trigger: card,
                start: "top 90%",
                toggleActions: "play none none reverse"
            }
        });
    });
}

// =====================================
// SECTION ANIMATIONS
// =====================================

// Animate section titles
gsap.utils.toArray('.section-title').forEach(title => {
    gsap.set(title, { opacity: 0, y: 30 });
    
    gsap.to(title, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: "power2.out",
        scrollTrigger: {
            trigger: title,
            start: "top 85%",
            toggleActions: "play none none reverse"
        }
    });
});

// Brand story parallax
const storyImage = document.querySelector('.story-image img');
if (storyImage) {
    gsap.to(storyImage, {
        yPercent: -20,
        ease: "none",
        scrollTrigger: {
            trigger: ".brand-story",
            start: "top bottom",
            end: "bottom top",
            scrub: 1
        }
    });
}

// =====================================
// GALLERY ANIMATIONS
// =====================================

function initGallery() {
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    galleryItems.forEach((item, index) => {
        gsap.set(item, { opacity: 0, scale: 0.95 });
        
        gsap.to(item, {
            opacity: 1,
            scale: 1,
            duration: 0.8,
            delay: index * 0.1,
            ease: "power2.out",
            scrollTrigger: {
                trigger: item,
                start: "top 80%",
                toggleActions: "play none none reverse"
            }
        });
    });
}

// Initialize gallery if present
if (document.querySelector('.gallery-grid')) {
    initGallery();
}

// =====================================
// UTILITY FUNCTIONS
// =====================================

// Debounce function for resize events
function debounce(func, wait, immediate) {
    let timeout;
    return function executedFunction() {
        const context = this;
        const args = arguments;
        const later = function() {
            timeout = null;
            if (!immediate) func.apply(context, args);
        };
        const callNow = immediate && !timeout;
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
        if (callNow) func.apply(context, args);
    };
}

// Handle window resize
window.addEventListener('resize', debounce(() => {
    ScrollTrigger.refresh();
}, 250));

// =====================================
// LAZY LOADING OPTIMIZATION
// =====================================

function initLazyLoading() {
    // Intersection Observer for lazy loading images
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                
                // Add loaded class when image loads
                img.addEventListener('load', () => {
                    img.classList.add('loaded');
                });
                
                // If image is already cached and loaded
                if (img.complete) {
                    img.classList.add('loaded');
                }
                
                observer.unobserve(img);
            }
        });
    }, {
        rootMargin: '50px'
    });

    // Observe all lazy loading images
    const lazyImages = document.querySelectorAll('img[loading="lazy"]');
    lazyImages.forEach(img => {
        imageObserver.observe(img);
    });
    
    // Immediately show eager loading images
    const eagerImages = document.querySelectorAll('img[loading="eager"]');
    eagerImages.forEach(img => {
        img.classList.add('loaded');
    });
}

// Preload critical images
function preloadCriticalImages() {
    const criticalImages = [
        'assets/images/optimized/mainhero-web.jpg',
        'assets/images/optimized/mainhero-mobile.jpg'
    ];
    
    criticalImages.forEach(src => {
        const link = document.createElement('link');
        link.rel = 'preload';
        link.as = 'image';
        link.href = src;
        document.head.appendChild(link);
    });
}

// Initialize preloading
preloadCriticalImages();

// Loading animation
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
});