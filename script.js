document.addEventListener('DOMContentLoaded', () => {
    // Selectors
    const menuToggle = document.getElementById('menu-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // ==========================================================================
    // MOBILE NAVIGATION TOGGLE
    // ==========================================================================
    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            const isActive = navMenu.classList.contains('active');
            
            if (isActive) {
                navMenu.classList.remove('active');
                menuToggle.setAttribute('aria-expanded', 'false');
            } else {
                navMenu.classList.add('active');
                menuToggle.setAttribute('aria-expanded', 'true');
            }
        });

        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (navMenu.classList.contains('active') && !navMenu.contains(e.target) && !menuToggle.contains(e.target)) {
                navMenu.classList.remove('active');
                menuToggle.setAttribute('aria-expanded', 'false');
            }
        });
    }

    // Close mobile menu when a nav link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu && navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                if (menuToggle) {
                    menuToggle.setAttribute('aria-expanded', 'false');
                }
            }
        });
    });

    // ==========================================================================
    // SCROLL SPY - ACTIVE STATE TRACKING
    // ==========================================================================
    const sections = document.querySelectorAll('section[id]');
    
    const observerOptions = {
        root: null, // viewport
        rootMargin: '-30% 0px -60% 0px', // focused in the middle-top area of screen
        threshold: 0
    };

    const observerCallback = (entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const sectionId = entry.target.getAttribute('id');
                const targetLink = document.getElementById(`nav-link-${sectionId}`);
                
                if (targetLink) {
                    // Remove active class from all links
                    navLinks.forEach(link => link.classList.remove('active'));
                    // Add active class to matched link
                    targetLink.classList.add('active');
                }
            }
        });
    };

    // ==========================================================================
    // WHATSAPP CHAT BOX FORM HANDLER
    // ==========================================================================
    const chatForm = document.getElementById('whatsapp-chat-form');
    const chatInput = document.getElementById('whatsapp-chat-input');

    if (chatForm && chatInput) {
        chatForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const message = chatInput.value.trim();
            if (message) {
                const encodedMsg = encodeURIComponent(message);
                const waUrl = `https://wa.me/919876543210?text=${encodedMsg}`;
                window.open(waUrl, '_blank', 'noopener,noreferrer');
                chatInput.value = ''; // clear input after sending
            }
        });
    }

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    sections.forEach(section => observer.observe(section));
});
