// Mobile navigation toggle
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');

if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        navToggle.classList.toggle('active');
    });

    // Close menu when clicking a link
    navMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
        });
    });
}

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const headerOffset = 80;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Navbar background on scroll
const navbar = document.querySelector('.navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 50) {
        navbar.style.background = 'rgba(10, 10, 15, 0.95)';
    } else {
        navbar.style.background = 'rgba(10, 10, 15, 0.8)';
    }

    lastScroll = currentScroll;
});

// Intersection Observer for fade-in animations
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe sections and cards
document.querySelectorAll('.section, .project-card, .research-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Add visible styles
const style = document.createElement('style');
style.textContent = `
    .visible {
        opacity: 1 !important;
        transform: translateY(0) !important;
    }
`;
document.head.appendChild(style);

// Typing effect for code block (optional enhancement)
const codeBlock = document.querySelector('.code-block code');
if (codeBlock) {
    const originalHTML = codeBlock.innerHTML;
    const lines = originalHTML.split('\n');
    let currentLine = 0;
    let currentChar = 0;
    let displayedHTML = '';

    // Only run typing effect if user prefers motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!prefersReducedMotion && window.innerWidth > 768) {
        codeBlock.innerHTML = '';
        codeBlock.style.minHeight = '200px';

        const typeCode = () => {
            if (currentLine < lines.length) {
                if (currentChar < lines[currentLine].length) {
                    displayedHTML += lines[currentLine][currentChar];
                    codeBlock.innerHTML = displayedHTML;
                    currentChar++;
                    setTimeout(typeCode, 15);
                } else {
                    displayedHTML += '\n';
                    currentLine++;
                    currentChar = 0;
                    setTimeout(typeCode, 50);
                }
            }
        };

        // Start typing when hero is visible
        const heroObserver = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting) {
                setTimeout(typeCode, 500);
                heroObserver.disconnect();
            }
        }, { threshold: 0.5 });

        heroObserver.observe(document.querySelector('.hero'));
    }
}

// Hide scroll indicator after scrolling
const scrollIndicator = document.querySelector('.scroll-indicator');
if (scrollIndicator) {
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 100) {
            scrollIndicator.style.opacity = '0';
            scrollIndicator.style.pointerEvents = 'none';
        } else {
            scrollIndicator.style.opacity = '1';
            scrollIndicator.style.pointerEvents = 'auto';
        }
    }, { passive: true });
}

// Console greeting
console.log('%c Brandon Pennington ', 'background: #6366f1; color: white; padding: 8px 16px; font-size: 14px; border-radius: 4px;');
console.log('%c Quantitative Finance | Reinforcement Learning ', 'color: #818cf8; font-size: 12px;');
