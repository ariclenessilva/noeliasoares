// ===================================
// Intersection Observer for Scroll Animations
// ===================================

/**
 * Observes elements and adds 'visible' class when they enter viewport
 * This triggers CSS animations for fade-in effects
 */
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            // Optional: stop observing after animation triggers
            // observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// ===================================
// Initialize Animations on Page Load
// ===================================

document.addEventListener('DOMContentLoaded', () => {
    
    // Observe all affirmation text paragraphs
    const affirmationTexts = document.querySelectorAll('.affirmation-text');
    affirmationTexts.forEach((text, index) => {
        // Add staggered delay for sequential animation
        text.style.transitionDelay = `${index * 0.2}s`;
        observer.observe(text);
    });
    
    // Observe nursing cards
    const nursingCards = document.querySelectorAll('.nursing-card');
    nursingCards.forEach((card, index) => {
        card.style.transitionDelay = `${index * 0.15}s`;
        observer.observe(card);
    });
    
    // Observe gallery items
    const galleryItems = document.querySelectorAll('.gallery-item');
    galleryItems.forEach((item, index) => {
        item.style.transitionDelay = `${index * 0.1}s`;
        observer.observe(item);
    });
    
    // Observe mimo cards
    const mimoCards = document.querySelectorAll('.mimo-card');
    mimoCards.forEach((card, index) => {
        card.style.transitionDelay = `${index * 0.08}s`;
        observer.observe(card);
    });
    
    // Initialize smooth scroll for any internal links
    initSmoothScroll();
    
    // Add parallax effect to hero section
    initParallaxEffect();
    
    // Handle image loading errors gracefully
    handleImageErrors();
});

// ===================================
// Smooth Scroll for Internal Links
// ===================================

function initSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// ===================================
// Parallax Effect for Hero Section
// ===================================

function initParallaxEffect() {
    const hero = document.querySelector('.hero');
    
    if (!hero) return;
    
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const heroContent = hero.querySelector('.hero-content');
        
        if (heroContent && scrolled < window.innerHeight) {
            // Subtle parallax effect - moves content slower than scroll
            heroContent.style.transform = `translateY(${scrolled * 0.3}px)`;
            heroContent.style.opacity = 1 - (scrolled / window.innerHeight) * 0.5;
        }
    });
}

// ===================================
// Handle Image Loading Errors
// ===================================

function handleImageErrors() {
    const images = document.querySelectorAll('.gallery-item img');
    
    images.forEach(img => {
        img.addEventListener('error', function() {
            // Create a beautiful placeholder if image fails to load
            const placeholder = document.createElement('div');
            placeholder.style.cssText = `
                width: 100%;
                height: 100%;
                background: linear-gradient(135deg, #FFB6C1 0%, #E6E6FA 100%);
                display: flex;
                align-items: center;
                justify-content: center;
                font-family: 'Poppins', sans-serif;
                color: white;
                font-size: 1.2rem;
                text-align: center;
                padding: 2rem;
            `;
            placeholder.innerHTML = '❤️<br>Momento Especial';
            
            // Replace image with placeholder
            this.parentElement.innerHTML = '';
            this.parentElement.appendChild(placeholder);
        });
    });
}

// ===================================
// Add Floating Hearts Animation (Optional)
// ===================================

function createFloatingHeart() {
    const heart = document.createElement('div');
    heart.innerHTML = '❤️';
    heart.style.cssText = `
        position: fixed;
        font-size: ${Math.random() * 20 + 10}px;
        left: ${Math.random() * 100}vw;
        bottom: -50px;
        pointer-events: none;
        z-index: 9999;
        opacity: 0.6;
        animation: floatUp ${Math.random() * 3 + 4}s linear forwards;
    `;
    
    document.body.appendChild(heart);
    
    // Remove heart after animation completes
    setTimeout(() => {
        heart.remove();
    }, 7000);
}

// Add floating hearts keyframe animation dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes floatUp {
        0% {
            transform: translateY(0) rotate(0deg);
            opacity: 0.6;
        }
        100% {
            transform: translateY(-100vh) rotate(360deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Optional: Create floating hearts periodically (uncomment to enable)
// setInterval(createFloatingHeart, 3000);

// ===================================
// Add Typing Effect to Hero Subtitle (Optional Enhancement)
// ===================================

function typeWriter(element, text, speed = 50) {
    let i = 0;
    element.textContent = '';
    
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Optional: Enable typing effect for hero subtitle
// Uncomment the following lines to activate:
/*
window.addEventListener('load', () => {
    const subtitle = document.querySelector('.hero-subtitle');
    if (subtitle) {
        const originalText = subtitle.textContent;
        typeWriter(subtitle, originalText, 60);
    }
});
*/

// ===================================
// Performance: Reduce animations on low-end devices
// ===================================

// Detect if user prefers reduced motion
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    // Disable complex animations
    document.documentElement.style.setProperty('--transition-smooth', 'none');
    document.documentElement.style.setProperty('--transition-slow', 'none');
}

// ===================================
// Console Message (Easter Egg)
// ===================================

console.log('%c❤️ Feito com amor para Noelia ❤️', 
    'color: #FF69B4; font-size: 20px; font-weight: bold; font-family: "Playfair Display", serif;');
console.log('%cVocê é incrível! 💕', 
    'color: #E6E6FA; font-size: 16px; font-family: "Poppins", sans-serif;');
