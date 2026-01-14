// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', () => {
    // Initialize Barba
    initBarba();
    
    // Initialize animations
    initAnimations();
    
    // Handle loader
    handleLoader();
    
    // Initialize mobile navigation
    initMobileNavigation();
});

// Handle the loading screen
function handleLoader() {
    const loader = document.querySelector('.loader');
    
    window.addEventListener('load', () => {
        setTimeout(() => {
            loader.style.opacity = 0;
            setTimeout(() => {
                loader.style.display = 'none';
            }, 500);
        }, 1000);
    });
}

// Initialize Barba.js for page transitions
function initBarba() {
    console.log('Initializing Barba.js...');
    
    barba.init({
        transitions: [{
            name: 'fade-transition',
            leave(data) {
                console.log('Barba: Leaving page', data.current.namespace);
                return gsap.to(data.current.container, {
                    opacity: 0,
                    y: -50,
                    duration: 0.5
                });
            },
            enter(data) {
                console.log('Barba: Entering page', data.next.namespace);
                return gsap.from(data.next.container, {
                    opacity: 0,
                    y: 50,
                    duration: 0.5
                });
            }
        }]
    });
    
    // Before entering a new page, ensure mobile menu is closed
    barba.hooks.beforeEnter(() => {
        console.log('Barba: beforeEnter hook triggered');
        const mobileNavMenu = document.getElementById('mobileNavMenu');
        const hamburgerBtn = document.querySelector('.hamburger-btn');
        
        if (mobileNavMenu) {
            mobileNavMenu.classList.remove('active');
        }
        if (hamburgerBtn) {
            hamburgerBtn.classList.remove('active');
        }
        document.body.style.overflow = '';
    });
    
    // After each page transition, reinitialize animations and mobile navigation
    barba.hooks.after(() => {
        console.log('Barba: after hook triggered');
        initAnimations();
        initMobileNavigation();
    });
}

// Initialize GSAP animations
function initAnimations() {
    // Register ScrollTrigger plugin
    gsap.registerPlugin(ScrollTrigger);
    
    // Animate the hero circle background
    animateCircleBg();
    
    // Animate the speaker cards on scroll
    animateSpeakerCards();
    
    // Animate the navigation on scroll
    animateNavigation();
    
    // Animate the register form
    animateRegisterForm();

    // Initialize FAQ accordion
    initFaqAccordion();
}

// Animate the circle background in hero section
function animateCircleBg() {
    const circleBg = document.querySelector('.circle-bg');
    
    if (circleBg) {
        gsap.to(circleBg, {
            scale: 1.2,
            duration: 10,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut"
        });
    }
}

// Animate speaker cards on scroll
function animateSpeakerCards() {
    const speakerCards = document.querySelectorAll('.speaker-card');
    
    if (speakerCards.length > 0) {
        gsap.from(speakerCards, {
            y: 100,
            opacity: 0,
            stagger: 0.1,
            duration: 0.8,
            ease: "power2.out",
            scrollTrigger: {
                trigger: ".speakers",
                start: "top 70%",
                toggleActions: "play none none none"
            }
        });
    }
}

// Animate navigation on scroll
function animateNavigation() {
    const nav = document.querySelector('.main-nav');
    
    if (nav) {
        // Change navigation background opacity based on scroll position
        ScrollTrigger.create({
            start: "top -100",
            end: 99999,
            toggleClass: {
                className: 'nav-scrolled',
                targets: '.main-nav'
            }
        });
    }
}

// Animate register form
function animateRegisterForm() {
    const formGroups = document.querySelectorAll('.form-group');
    const submitBtn = document.querySelector('.btn-submit');
    
    if (formGroups.length > 0 && submitBtn) {
        gsap.from(formGroups, {
            y: 30,
            opacity: 0,
            stagger: 0.1,
            duration: 0.6,
            ease: "power2.out",
            scrollTrigger: {
                trigger: ".register",
                start: "top 70%",
                toggleActions: "play none none none"
            }
        });
        
        gsap.from(submitBtn, {
            y: 30,
            opacity: 0,
            duration: 0.6,
            delay: 0.4,
            ease: "power2.out",
            scrollTrigger: {
                trigger: ".register",
                start: "top 70%",
                toggleActions: "play none none none"
            }
        });
    }
}

// Handle smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// Parallax effect for hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroSection = document.querySelector('.hero');
    
    if (heroSection) {
        heroSection.style.transform = `translateY(${scrolled * 0.3}px)`;
    }
});

// Add nav-scrolled class on page load if page is already scrolled
window.addEventListener('DOMContentLoaded', () => {
    if (window.scrollY > 100) {
        document.querySelector('.main-nav').classList.add('nav-scrolled');
    }
});

// Rotating text effect for the subtitle
function initRotatingText() {
    const subtitles = [
        "The Future of Work, Now.",
        "Transform Your HR Strategy.",
        "AI-Powered People Management.",
        "Innovate. Adapt. Lead."
    ];
    
    const subtitle = document.querySelector('.subtitle');
    
    if (subtitle) {
        let counter = 1;
        
        setInterval(() => {
            subtitle.style.opacity = 0;
            
            setTimeout(() => {
                subtitle.textContent = subtitles[counter];
                subtitle.style.opacity = 1;
                counter = (counter + 1) % subtitles.length;
            }, 500);
        }, 5000);
    }
}

// Initialize rotating text effect
setTimeout(initRotatingText, 2000);

// Initialize FAQ accordion
function initFaqAccordion() {
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');
        const icon = item.querySelector('i');

        question.addEventListener('click', () => {
            const isOpen = !answer.classList.contains('hidden');

            // Close all other answers
            faqItems.forEach(otherItem => {
                otherItem.querySelector('.faq-answer').classList.add('hidden');
                otherItem.querySelector('i').classList.remove('fa-minus');
                otherItem.querySelector('i').classList.add('fa-plus');
            });

            // Open the clicked answer if it was closed
            if (!isOpen) {
                answer.classList.remove('hidden');
                icon.classList.remove('fa-plus');
                icon.classList.add('fa-minus');
            }
        });
    });
}

// Initialize mobile navigation functionality
function initMobileNavigation() {
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const mobileNavMenu = document.getElementById('mobileNavMenu');
    const hamburgerBtn = document.querySelector('.hamburger-btn');
    const mobileDropdowns = document.querySelectorAll('.mobile-dropdown');
    
    // Debug logging
    console.log('Mobile Navigation Debug:');
    console.log('mobileMenuToggle:', mobileMenuToggle);
    console.log('mobileNavMenu:', mobileNavMenu);
    console.log('hamburgerBtn:', hamburgerBtn);
    console.log('mobileDropdowns count:', mobileDropdowns.length);
    
    // Toggle mobile menu
    if (mobileMenuToggle && mobileNavMenu) {
        mobileMenuToggle.addEventListener('click', () => {
            console.log('Mobile menu toggle clicked');
            mobileNavMenu.classList.toggle('active');
            hamburgerBtn.classList.toggle('active');
            
            // Prevent body scroll when menu is open
            if (mobileNavMenu.classList.contains('active')) {
                document.body.style.overflow = 'hidden';
            } else {
                document.body.style.overflow = '';
            }
        });
    } else {
        console.error('Mobile navigation elements not found!');
    }
    
    // Handle mobile dropdown toggles
    mobileDropdowns.forEach(dropdown => {
        const dropdownLink = dropdown.querySelector('.mobile-nav-link');
        const dropdownMenu = dropdown.querySelector('.mobile-dropdown-menu');
        
        if (dropdownLink && dropdownMenu) {
            dropdownLink.addEventListener('click', (e) => {
                e.preventDefault();
                
                // Close other dropdowns
                mobileDropdowns.forEach(otherDropdown => {
                    if (otherDropdown !== dropdown) {
                        const otherMenu = otherDropdown.querySelector('.mobile-dropdown-menu');
                        if (otherMenu) {
                            otherMenu.classList.remove('active');
                        }
                    }
                });
                
                // Toggle current dropdown
                dropdownMenu.classList.toggle('active');
            });
        }
    });
    
    // Close mobile menu when clicking outside
    document.addEventListener('click', (e) => {
        if (mobileNavMenu && mobileNavMenu.classList.contains('active')) {
            if (!mobileNavMenu.contains(e.target) && !mobileMenuToggle.contains(e.target)) {
                mobileNavMenu.classList.remove('active');
                hamburgerBtn.classList.remove('active');
                document.body.style.overflow = '';
            }
        }
    });
    
    // Close mobile menu when clicking on a link
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-link, .mobile-dropdown-menu a');
    mobileNavLinks.forEach(link => {
        link.addEventListener('click', () => {
            // Only close if it's not a dropdown toggle
            if (!link.parentElement.classList.contains('mobile-dropdown') || 
                !link.classList.contains('mobile-nav-link')) {
                mobileNavMenu.classList.remove('active');
                hamburgerBtn.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    });
    
    // Handle window resize
    window.addEventListener('resize', () => {
        if (window.innerWidth > 768) {
            mobileNavMenu.classList.remove('active');
            hamburgerBtn.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
    
    // Add touch support for mobile dropdowns
    let touchStartY = 0;
    let touchEndY = 0;
    
    mobileDropdowns.forEach(dropdown => {
        const dropdownLink = dropdown.querySelector('.mobile-nav-link');
        
        if (dropdownLink) {
            dropdownLink.addEventListener('touchstart', (e) => {
                touchStartY = e.touches[0].clientY;
            });
            
            dropdownLink.addEventListener('touchend', (e) => {
                touchEndY = e.changedTouches[0].clientY;
                
                // If it's a tap (not a scroll), toggle the dropdown
                if (Math.abs(touchStartY - touchEndY) < 10) {
                    e.preventDefault();
                    const dropdownMenu = dropdown.querySelector('.mobile-dropdown-menu');
                    if (dropdownMenu) {
                        dropdownMenu.classList.toggle('active');
                    }
                }
            });
        }
    });
} 