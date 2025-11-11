// Smooth scrolling for navigation links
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

// Carousel functionality for properties, testimonials, and FAQs
function initCarousel(containerSelector, cardSelector) {
    const container = document.querySelector(containerSelector);
    if (!container) return;

    const cards = container.querySelectorAll(cardSelector);
    const navArrows = container.parentElement.querySelectorAll('.nav-arrow');
    const pageIndicator = container.parentElement.querySelector('.carousel-nav span');
    
    if (!navArrows.length || !pageIndicator) return;

    let currentPage = 0;
    const itemsPerPage = 3;
    const totalPages = Math.ceil(cards.length / itemsPerPage);

    function updateCarousel() {
        cards.forEach((card, index) => {
            const page = Math.floor(index / itemsPerPage);
            if (page === currentPage) {
                card.style.display = 'block';
                card.style.animation = 'fadeIn 0.5s ease';
            } else {
                card.style.display = 'none';
            }
        });

        if (pageIndicator) {
            pageIndicator.textContent = `${currentPage + 1} of ${totalPages}`;
        }

        // Update arrow states
        navArrows[0].style.opacity = currentPage === 0 ? '0.5' : '1';
        navArrows[0].style.cursor = currentPage === 0 ? 'not-allowed' : 'pointer';
        navArrows[1].style.opacity = currentPage === totalPages - 1 ? '0.5' : '1';
        navArrows[1].style.cursor = currentPage === totalPages - 1 ? 'not-allowed' : 'pointer';
    }

    navArrows[0].addEventListener('click', () => {
        if (currentPage > 0) {
            currentPage--;
            updateCarousel();
        }
    });

    navArrows[1].addEventListener('click', () => {
        if (currentPage < totalPages - 1) {
            currentPage++;
            updateCarousel();
        }
    });

    updateCarousel();
}

// Initialize carousels
document.addEventListener('DOMContentLoaded', () => {
    initCarousel('.properties-grid', '.property-card');
    initCarousel('.testimonials-grid', '.testimonial-card');
    initCarousel('.faq-grid', '.faq-card');
});

// Add fade-in animation
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeIn {
        from {
            opacity: 0;
            transform: translateY(20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(style);

// Header scroll effect
let lastScroll = 0;
const header = document.querySelector('.header');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.3)';
    } else {
        header.style.boxShadow = 'none';
    }
    
    lastScroll = currentScroll;
});

// Email subscription
const emailInput = document.querySelector('.footer-email input');
const sendButton = document.querySelector('.btn-send');

if (sendButton && emailInput) {
    sendButton.addEventListener('click', (e) => {
        e.preventDefault();
        const email = emailInput.value.trim();
        
        if (email && email.includes('@')) {
            alert('Thank you for subscribing! We\'ll keep you updated.');
            emailInput.value = '';
        } else {
            alert('Please enter a valid email address.');
        }
    });

    emailInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            sendButton.click();
        }
    });
}

// Intersection Observer for fade-in animations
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

// Observe sections for animation
document.querySelectorAll('section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(30px)';
    section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(section);
});

