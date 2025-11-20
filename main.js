// Typing Animation - Word by Word
document.addEventListener('DOMContentLoaded', () => {
    const typingElement = document.querySelector('.typed-text');
    const cursorElement = document.querySelector('.cursor');
    const typingContainer = document.querySelector('.typing-text');
    
    if (!typingElement || !cursorElement || !typingContainer) {
        console.error('Typing elements not found!');
        return;
    }
    
    // Ensure elements are visible
    typingContainer.style.opacity = '1';
    typingElement.style.opacity = '1';
    cursorElement.style.opacity = '1';
    
    const fullText = "I am an undergraduate Computer Science student at Yatsi Madani University.";
    const words = fullText.split(' ');
    let wordIndex = 0;
    let displayedText = '';
    let wordSpeed = 150; // Delay between each word appearing (milliseconds)
    
    function typeWordByWord() {
        if (wordIndex < words.length) {
            // Add current word with space (except for last word)
            displayedText += words[wordIndex];
            if (wordIndex < words.length - 1) {
                displayedText += ' ';
            }
            
            typingElement.textContent = displayedText;
            wordIndex++;
            
            // Continue to next word
            setTimeout(typeWordByWord, wordSpeed);
        } else {
            // Animation complete, keep cursor but make it less prominent
            setTimeout(() => {
                cursorElement.style.animation = 'blink 1.5s infinite';
                cursorElement.style.opacity = '0.7';
            }, 500);
        }
    }
    
    // Start typing animation after a short delay
    setTimeout(() => {
        typeWordByWord();
    }, 1500); // Delay before starting animation (1.5 seconds after page load)
});

// Menu Toggle untuk Mobile
const menuToggle = document.getElementById('menu-toggle');
const navbar = document.getElementById('navbar');

if (menuToggle && navbar) {
    // Function to close menu
    const closeMenu = () => {
        navbar.classList.remove('active');
        menuToggle.classList.remove('active');
        document.body.style.overflow = '';
    };
    
    // Function to open menu
    const openMenu = () => {
        navbar.classList.add('active');
        menuToggle.classList.add('active');
        document.body.style.overflow = 'hidden';
    };
    
    // Toggle menu on button click
    menuToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        if (navbar.classList.contains('active')) {
            closeMenu();
        } else {
            openMenu();
        }
    });

    // Close menu ketika klik link
    const navLinks = navbar.querySelectorAll('a');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            closeMenu();
        });
    });
    
    // Close menu ketika klik overlay (area di luar navbar)
    document.addEventListener('click', (e) => {
        if (navbar.classList.contains('active') && 
            !navbar.contains(e.target) && 
            !menuToggle.contains(e.target)) {
            closeMenu();
        }
    });
    
    // Close menu dengan ESC key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && navbar.classList.contains('active')) {
            closeMenu();
        }
    });
    
    // Prevent menu from closing when clicking inside navbar
    navbar.addEventListener('click', (e) => {
        e.stopPropagation();
    });
}

// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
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

// Active Navigation on Scroll
const sections = document.querySelectorAll('section[id], #portfolio');
const navLinks = document.querySelectorAll('.navbar a');

function activeNavigation() {
    let scrollY = window.pageYOffset + 150;

    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop;
        const sectionId = section.getAttribute('id');

        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                const href = link.getAttribute('href');
                if (href === `#${sectionId}` || 
                    (scrollY < 300 && href === '#') ||
                    (sectionId === 'portfolio' && href === '#portfolio')) {
                    link.classList.add('active');
                }
            });
        }
    });
    
    // Set home as active if at top
    if (scrollY < 200) {
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#') {
                link.classList.add('active');
            }
        });
    }
}

window.addEventListener('scroll', activeNavigation);
activeNavigation(); // Call once on load

// Scroll Reveal Animation
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements untuk animasi
document.addEventListener('DOMContentLoaded', () => {
    const animateElements = document.querySelectorAll('.services-list div, .row, .experience-item, .contact-form');
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// Progress Bar Animation on Scroll
const progressBars = document.querySelectorAll('.progress-line span');
const radialBars = document.querySelectorAll('.radial-bar');

const progressObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const progressBar = entry.target;
            const width = progressBar.style.width || getComputedStyle(progressBar.parentElement).getPropertyValue('--progress-width');
            if (!progressBar.classList.contains('animated')) {
                progressBar.classList.add('animated');
                progressBar.style.animation = 'animate 1s 0.5s cubic-bezier(1, 0, 0.5, 1) forwards';
            }
        }
    });
}, { threshold: 0.5 });

progressBars.forEach(bar => progressObserver.observe(bar));
radialBars.forEach(bar => progressObserver.observe(bar));

// Back to Top Button
const topButton = document.querySelector('.top');
if (topButton) {
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            topButton.classList.add('show');
        } else {
            topButton.classList.remove('show');
        }
    });

    topButton.addEventListener('click', (e) => {
        e.preventDefault();
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Form Interaction
const contactForm = document.querySelector('.contact-form form');
if (contactForm) {
    const inputs = contactForm.querySelectorAll('input, textarea');
    
    inputs.forEach(input => {
        input.addEventListener('focus', () => {
            input.style.border = '2px solid #0ef';
            input.style.boxShadow = '0 0 10px rgba(0, 238, 255, 0.3)';
        });

        input.addEventListener('blur', () => {
            input.style.border = 'none';
            input.style.boxShadow = 'none';
        });
    });

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Simple validation
        let isValid = true;
        inputs.forEach(input => {
            if (input.hasAttribute('required') && !input.value.trim()) {
                isValid = false;
                input.style.border = '2px solid #ff004f';
                setTimeout(() => {
                    input.style.border = 'none';
                }, 2000);
            }
        });

        if (isValid) {
            // Show success message
            const submitBtn = contactForm.querySelector('.send');
            const originalText = submitBtn.value;
            submitBtn.value = 'Message Sent!';
            submitBtn.style.background = '#00ff00';
            
            setTimeout(() => {
                submitBtn.value = originalText;
                submitBtn.style.background = '#0ef';
                contactForm.reset();
            }, 3000);
        }
    });
}

// Parallax Effect untuk Home Section (disederhanakan)
window.addEventListener('scroll', () => {
    const homeSection = document.querySelector('.home');
    if (homeSection && window.pageYOffset < window.innerHeight) {
        const scrolled = window.pageYOffset;
        const parallax = scrolled * 0.3;
        homeSection.style.transform = `translateY(${parallax}px)`;
    }
});

// Image Lazy Loading Animation
const portfolioImages = document.querySelectorAll('.row img');
const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '0';
            entry.target.style.transform = 'scale(0.8)';
            entry.target.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            
            setTimeout(() => {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'scale(1)';
            }, 100);
            
            imageObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.1 });

portfolioImages.forEach(img => imageObserver.observe(img));

// Add hover effect to services cards
document.querySelectorAll('.services-list div').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px) scale(1.02)';
        this.style.boxShadow = '1px 1px 30px #012290f7, 1px 1px 50px #0053b8f7';
    });

    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
        this.style.boxShadow = '1px 1px 20px #012290f7, 1px 1px 40px #0053b8f7';
    });
});

// Enhanced Interactive Elements
document.addEventListener('DOMContentLoaded', () => {
    // Add ripple effect to buttons
    const buttons = document.querySelectorAll('.btn-box, .navbar a');
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.classList.add('ripple');
            
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
    
    // Add touch feedback for mobile
    const interactiveElements = document.querySelectorAll('a, button, .cert-item, .bar, .row');
    interactiveElements.forEach(element => {
        element.addEventListener('touchstart', function() {
            this.style.transform = 'scale(0.98)';
        });
        element.addEventListener('touchend', function() {
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
        });
    });
    
    // Smooth reveal on scroll for all sections
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    document.querySelectorAll('section').forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        revealObserver.observe(section);
    });
});

// Social Media Icons Animation
document.querySelectorAll('.home-sci a, .contact-icons a').forEach(icon => {
    icon.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-5px) rotate(5deg)';
        this.style.transition = 'transform 0.3s ease';
    });

    icon.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) rotate(0deg)';
    });
});

console.log('Portfolio website loaded successfully!');


// Header Scroll Effect
let lastScroll = 0;
window.addEventListener('scroll', () => {
    const header = document.querySelector('.header');
    const currentScroll = window.pageYOffset;
    
    if (header) {
        if (currentScroll > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    }
    
    lastScroll = currentScroll;
});

// Smooth reveal animation for sections
const revealSections = document.querySelectorAll('section');
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
});

revealSections.forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(30px)';
    section.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    revealObserver.observe(section);
});

// Parallax effect for background shapes (subtle)
window.addEventListener('scroll', () => {
    const shapes = document.querySelectorAll('.bg-animation .shape');
    const scrolled = window.pageYOffset;
    
    shapes.forEach((shape, index) => {
        const speed = 0.2 + (index * 0.05);
        const yPos = -(scrolled * speed);
        // Combine with existing float animation
        shape.style.transform = `translate(${yPos * 0.1}px, ${yPos}px)`;
    });
});

