// Mobile Menu Toggle
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const navLinks = document.querySelector('.nav-links');

mobileMenuBtn.addEventListener('click', () => {
    mobileMenuBtn.classList.toggle('active');
    navLinks.classList.toggle('active');
    
    if (navLinks.classList.contains('active')) {
        navLinks.style.display = 'flex';
        navLinks.style.flexDirection = 'column';
        navLinks.style.position = 'absolute';
        navLinks.style.top = '100%';
        navLinks.style.left = '0';
        navLinks.style.right = '0';
        navLinks.style.backgroundColor = 'var(--surface)';
        navLinks.style.padding = 'var(--space-4)';
        navLinks.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.1)';
    } else {
        navLinks.style.display = 'none';
    }
});

// FAQ Toggle
const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    
    question.addEventListener('click', () => {
        item.classList.toggle('active');
    });
});

// Form Submission
const waitlistForm = document.getElementById('waitlist-form');

waitlistForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Get form values
    const restaurantName = document.getElementById('restaurant-name').value;
    const ownerName = document.getElementById('owner-name').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    
    // Simple validation
    if (!restaurantName || !ownerName || !email || !phone) {
        alert('Please fill in all fields');
        return;
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert('Please enter a valid email address');
        return;
    }
    
    // In a real application, you would send this data to a server
    // For this example, we'll just show an alert
    alert(`Thanks for signing up, ${ownerName}! We'll be in touch soon about your early access.`);
    waitlistForm.reset();
});

// Sticky Nav on Scroll
window.addEventListener('scroll', () => {
    const nav = document.getElementById('nav');
    if (window.scrollY > 50) {
        nav.style.padding = 'var(--space-2) 0';
        nav.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.1)';
    } else {
        nav.style.padding = 'var(--space-3) 0';
        nav.style.boxShadow = 'none';
    }
});