// =====================================
// SPACES PAGE JAVASCRIPT - SIMPLIFIED
// =====================================

// Initialize space-specific functionality when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initSpaceAnimations();
    initGallery();
});

// =====================================
// SPACE-SPECIFIC ANIMATIONS
// =====================================

function initSpaceAnimations() {
    // Door opening animation on page load
    animateEntranceTransition();
    
    // Product detail animations
    animateProductDetails();
    
    // Space navigation cards
    animateSpaceNavigation();
}

function animateEntranceTransition() {
    const doorLeft = document.querySelector('.door-left');
    const doorRight = document.querySelector('.door-right');
    const spaceContent = document.querySelector('.space-intro-content');
    
    if (!doorLeft || !doorRight) return;
    
    // Initial state - doors closed
    gsap.set([doorLeft, doorRight], { x: 0 });
    gsap.set(spaceContent, { opacity: 0, scale: 0.95 });
    
    // Animation timeline
    const tl = gsap.timeline({ delay: 0.3 });
    
    tl.to([doorLeft, doorRight], {
        x: (i) => i === 0 ? '-100%' : '100%',
        duration: 1.2,
        ease: "power3.inOut"
    })
    .to(spaceContent, {
        opacity: 1,
        scale: 1,
        duration: 0.8,
        ease: "back.out(1.7)"
    }, "-=0.6");
}

function animateProductDetails() {
    const productDetails = document.querySelectorAll('.product-detail');
    
    productDetails.forEach((detail, index) => {
        const image = detail.querySelector('.product-image');
        const info = detail.querySelector('.product-info');
        
        gsap.set([image, info], { opacity: 0, y: 40 });
        
        ScrollTrigger.create({
            trigger: detail,
            start: "top 75%",
            onEnter: () => {
                const tl = gsap.timeline();
                
                tl.to([image, info], {
                    opacity: 1,
                    y: 0,
                    duration: 0.8,
                    stagger: 0.2,
                    ease: "power2.out"
                });
            }
        });
    });
}

function animateSpaceNavigation() {
    const spaceNavCards = document.querySelectorAll('.space-nav-card');
    
    spaceNavCards.forEach((card, index) => {
        gsap.set(card, { opacity: 0, y: 30, scale: 0.95 });
        
        ScrollTrigger.create({
            trigger: card,
            start: "top 85%",
            onEnter: () => {
                gsap.to(card, {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    duration: 0.6,
                    delay: index * 0.1,
                    ease: "back.out(1.7)"
                });
            }
        });
        
        // Enhanced hover effects
        card.addEventListener('mouseenter', function() {
            gsap.to(this, {
                y: -8,
                scale: 1.02,
                duration: 0.4,
                ease: "power2.out"
            });
        });
        
        card.addEventListener('mouseleave', function() {
            gsap.to(this, {
                y: 0,
                scale: 1,
                duration: 0.4,
                ease: "power2.out"
            });
        });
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
            delay: index * 0.15,
            ease: "power2.out",
            scrollTrigger: {
                trigger: item,
                start: "top 80%",
                toggleActions: "play none none reverse"
            }
        });
        
        // Hover effect
        item.addEventListener('mouseenter', function() {
            gsap.to(this.querySelector('img'), {
                scale: 1.05,
                duration: 0.6,
                ease: "power2.out"
            });
        });
        
        item.addEventListener('mouseleave', function() {
            gsap.to(this.querySelector('img'), {
                scale: 1,
                duration: 0.6,
                ease: "power2.out"
            });
        });
    });
}