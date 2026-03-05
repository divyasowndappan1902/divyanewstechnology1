// Navbar Scroll Effect
window.addEventListener('scroll', () => {
    const nav = document.querySelector('nav');
    if (window.scrollY > 50) {
        nav.classList.add('scrolled');
    } else {
        nav.classList.remove('scrolled');
    }
});

// Mobile Mobile Menu Toggle
const mobileToggle = document.getElementById('mobile-toggle');
const navLinks = document.querySelector('.nav-links');

if (mobileToggle) {
    mobileToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        // Simple burger animate
        const spans = mobileToggle.querySelectorAll('span');
        spans[0].style.transform = navLinks.classList.contains('active') ? 'rotate(45deg) translate(6px, 6px)' : 'none';
        spans[1].style.opacity = navLinks.classList.contains('active') ? '0' : '1';
        spans[2].style.transform = navLinks.classList.contains('active') ? 'rotate(-45deg) translate(5px, -6px)' : 'none';
    });
}

// Intersection Observer for Reveal-on-Scroll with staggered delay
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.classList.add('visible');
                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";
            }, index * 100); // Stagger
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.card, .fade-in, .section-title, .stat-card').forEach((el) => {
    el.style.opacity = "0";
    el.style.transform = "translateY(30px)";
    el.style.transition = "all 0.8s cubic-bezier(0.16, 1, 0.3, 1)";
    observer.observe(el);
});

// Particle Background Generator
function createParticles() {
    const hero = document.querySelector('.hero');
    if (!hero) return;

    const container = document.createElement('div');
    container.className = 'particle-container';
    container.style.cssText = 'position:absolute;top:0;left:0;width:100%;height:100%;pointer-events:none;z-index:0;overflow:hidden;';
    hero.appendChild(container);

    for (let i = 0; i < 20; i++) {
        const particle = document.createElement('div');
        const size = Math.random() * 3 + 1;
        particle.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            background: var(--accent-color);
            border-radius: 50%;
            top: ${Math.random() * 100}%;
            left: ${Math.random() * 100}%;
            opacity: ${Math.random() * 0.5};
            box-shadow: 0 0 10px var(--accent-color);
            animation: float-particle ${Math.random() * 10 + 10}s linear infinite;
        `;
        container.appendChild(particle);
    }
}

// Add particle keyframes dynamic injection or update styles.css
document.addEventListener('DOMContentLoaded', () => {
    createParticles();

    // Stats count up trigged by observer
    const statsContainer = document.querySelector('.stat-grid');
    if (statsContainer) {
        const statsObserver = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting) {
                document.querySelectorAll('.stat-card h2').forEach(stat => {
                    const targetText = stat.innerText;
                    const target = parseFloat(targetText);
                    const isPercentage = targetText.includes('%');
                    const isK = targetText.includes('k');

                    let count = 0;
                    const updateCount = () => {
                        const increment = target / 30;
                        if (count < target) {
                            count += increment;
                            stat.innerText = (count.toFixed(isPercentage ? 1 : 0)) + (isK ? 'k' : '') + (isPercentage ? '%' : '');
                            setTimeout(updateCount, 30);
                        } else {
                            stat.innerText = targetText;
                        }
                    };
                    updateCount();
                });
                statsObserver.unobserve(statsContainer);
            }
        });
        statsObserver.observe(statsContainer);
    }
});

// Removed global button redirect to prevent unintended navigation on pagination buttons.
// Individual buttons can have explicit navigation logic as needed.

// Preloader
window.addEventListener('load', () => {
    const preloader = document.getElementById('preloader');
    if (preloader) {
        setTimeout(() => {
            preloader.classList.add('preloader-hidden');
            // Optional: after transition finishes, remove from DOM or set display none so it doesn't block clicks
            setTimeout(() => {
                preloader.style.display = 'none';
            }, 500);
        }, 2000); // 2 seconds min-display to show it if loading is too fast
    }
});
