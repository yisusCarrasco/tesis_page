// Initialize Lucide icons
document.addEventListener('DOMContentLoaded', function() {
    lucide.createIcons();
    initializeNavigation();
    initializeContactForm();
    initializeScrollBehavior();
});

// Navigation functionality
function initializeNavigation() {
    // Update active navigation on scroll
    window.addEventListener('scroll', updateActiveNavigation);
    
    // Add click handlers to navigation links
    const navLinks = document.querySelectorAll('.nav-link, .nav-mobile-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const section = this.getAttribute('data-section') || this.getAttribute('href').substring(1);
            scrollToSection(section);
            closeMobileMenu();
        });
    });
}

// Mobile menu functionality
function toggleMobileMenu() {
    const mobileNav = document.getElementById('mobileNav');
    const menuIcon = document.querySelector('.menu-icon');
    const closeIcon = document.querySelector('.close-icon');
    
    if (mobileNav.style.display === 'flex') {
        closeMobileMenu();
    } else {
        mobileNav.style.display = 'flex';
        menuIcon.style.display = 'none';
        closeIcon.style.display = 'block';
    }
}

function closeMobileMenu() {
    const mobileNav = document.getElementById('mobileNav');
    const menuIcon = document.querySelector('.menu-icon');
    const closeIcon = document.querySelector('.close-icon');
    
    mobileNav.style.display = 'none';
    menuIcon.style.display = 'block';
    closeIcon.style.display = 'none';
}

// Smooth scroll functionality
function scrollToSection(sectionId) {
    if (sectionId === 'inicio') {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
        return;
    }
    
    const element = document.getElementById(sectionId);
    if (element) {
        const headerHeight = 64; // Height of fixed header
        const elementPosition = element.offsetTop - headerHeight;
        
        window.scrollTo({
            top: elementPosition,
            behavior: 'smooth'
        });
    }
}

// Update active navigation based on scroll position
function updateActiveNavigation() {
    const sections = ['nosotros', 'servicios', 'contactanos'];
    const scrollY = window.scrollY;
    const windowHeight = window.innerHeight;
    
    // Remove active class from all nav links
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => link.classList.remove('active'));
    
    // If at top of page, highlight "Inicio"
    if (scrollY < windowHeight / 2) {
        const inicioLink = document.querySelector('.nav-link[data-section="inicio"]');
        if (inicioLink) inicioLink.classList.add('active');
        return;
    }
    
    // Check which section is currently in view
    for (const sectionId of sections) {
        const element = document.getElementById(sectionId);
        if (element) {
            const rect = element.getBoundingClientRect();
            if (rect.top <= windowHeight / 2 && rect.bottom >= windowHeight / 2) {
                const activeLink = document.querySelector(`.nav-link[data-section="${sectionId}"]`);
                if (activeLink) activeLink.classList.add('active');
                break;
            }
        }
    }
}

// Contact form functionality
function initializeContactForm() {
    const contactForm = document.getElementById('contactForm');
    const successMessage = document.getElementById('successMessage');
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(contactForm);
        const data = Object.fromEntries(formData);
        
        // Basic validation
        if (!data.name || !data.email || !data.message) {
            alert('Por favor, completa todos los campos requeridos.');
            return;
        }
        
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(data.email)) {
            alert('Por favor, ingresa un email válido.');
            return;
        }
        
        // Simulate form submission
        console.log('Datos del formulario enviados:', data);
        
        // Show success message
        contactForm.style.display = 'none';
        successMessage.style.display = 'block';
        
        // Reset form after 5 seconds
        setTimeout(() => {
            contactForm.style.display = 'block';
            successMessage.style.display = 'none';
            contactForm.reset();
        }, 5000);
        
        // In a real implementation, you would send the data to your server
        // Example:
        // fetch('/api/contact', {
        //     method: 'POST',
        //     headers: { 'Content-Type': 'application/json' },
        //     body: JSON.stringify(data)
        // }).then(response => response.json())
        //   .then(result => console.log('Success:', result))
        //   .catch(error => console.error('Error:', error));
    });
}

// Scroll behavior and animations
function initializeScrollBehavior() {
    // Add smooth scrolling to all anchor links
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
    
    // Intersection Observer for animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    const animatedElements = document.querySelectorAll('.card, .value-card, .team-card, .service-card, .stat-card');
    animatedElements.forEach(el => observer.observe(el));
}

// Utility functions
function showAlert(message, type = 'info') {
    // Simple alert function - in production, you might want to use a toast library
    alert(message);
}

function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function formatPhoneNumber(phone) {
    // Simple phone number formatting for Ecuador
    const cleaned = phone.replace(/\D/g, '');
    if (cleaned.length === 10) {
        return `+593 ${cleaned.substring(1, 3)} ${cleaned.substring(3, 6)} ${cleaned.substring(6)}`;
    }
    return phone;
}

// Handle form input formatting
document.addEventListener('input', function(e) {
    if (e.target.type === 'tel') {
        e.target.value = formatPhoneNumber(e.target.value);
    }
});

// Header background opacity on scroll
window.addEventListener('scroll', function() {
    const header = document.querySelector('.header');
    if (window.scrollY > 50) {
        header.style.backgroundColor = 'rgba(248, 250, 252, 0.98)';
    } else {
        header.style.backgroundColor = 'rgba(248, 250, 252, 0.95)';
    }
});

// Add loading states to buttons
function addLoadingState(button, duration = 2000) {
    const originalText = button.innerHTML;
    button.innerHTML = '<span>Enviando...</span>';
    button.disabled = true;
    
    setTimeout(() => {
        button.innerHTML = originalText;
        button.disabled = false;
    }, duration);
}

// Performance optimization: Debounce scroll events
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

// Apply debounce to scroll handler
const debouncedScrollHandler = debounce(updateActiveNavigation, 10);
window.removeEventListener('scroll', updateActiveNavigation);
window.addEventListener('scroll', debouncedScrollHandler);

// Console message for developers
console.log('🎓 TesisExpert - Sitio web desarrollado con HTML, CSS y JavaScript puros');
console.log('📞 Contacto: info@tesisexpert.com');
console.log('🚀 Para más información sobre nuestros servicios, completa el formulario de contacto');