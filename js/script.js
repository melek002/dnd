// Basic JavaScript functionality for D&D World
document.addEventListener('DOMContentLoaded', function() {
    console.log('D&D World script loaded successfully');
    
    // Mobile menu toggle functionality
    const menuIcon = document.querySelector('.icon-menu');
    const menuBody = document.querySelector('.menu__body');
    
    console.log('Mobile menu elements found:', { menuIcon, menuBody });
    
    if (menuIcon && menuBody) {
        menuIcon.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            console.log('Menu icon clicked');
            document.body.classList.toggle('menu-open');
            this.classList.toggle('active');
            console.log('Menu state:', document.body.classList.contains('menu-open') ? 'open' : 'closed');
        });
        
        // Close menu when clicking on menu links
        const menuLinks = document.querySelectorAll('.menu__link');
        menuLinks.forEach(link => {
            link.addEventListener('click', function() {
                console.log('Menu link clicked, closing menu');
                closeMobileMenu();
            });
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!menuIcon.contains(e.target) && !menuBody.contains(e.target)) {
                if (document.body.classList.contains('menu-open')) {
                    console.log('Clicking outside menu, closing');
                    closeMobileMenu();
                }
            }
        });
        
        // Close menu on escape key
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && document.body.classList.contains('menu-open')) {
                console.log('Escape key pressed, closing menu');
                closeMobileMenu();
            }
        });
    } else {
        console.error('Mobile menu elements not found:', { menuIcon, menuBody });
    }
    
    // Add smooth scrolling to all links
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
    
    // Add loading animation to buttons
    document.querySelectorAll('.button, .main__button, .actions-header__button').forEach(button => {
        button.addEventListener('click', function(e) {
            // Add a subtle click effect
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
        });
    });
    
    // Add parallax effect to main sections
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('.main');
        
        parallaxElements.forEach(element => {
            const speed = 0.5;
            element.style.transform = `translateY(${scrolled * speed}px)`;
        });
    });
    
    // Add fade-in animation to elements as they come into view
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Only observe sections for animation if not on rules.html
    if (!window.location.pathname.includes('rules.html')) {
        document.querySelectorAll('section').forEach(section => {
            section.style.opacity = '0';
            section.style.transform = 'translateY(30px)';
            section.style.transition = 'all 0.8s ease-out';
            observer.observe(section);
        });
    }
    
    // Initialize classes page if we're on it
    if (window.location.pathname.includes('classes.html')) {
        console.log('Classes page detected, initializing class renderer...');
        initializeClassesPage();
    }
});

// Function to initialize the classes page
function initializeClassesPage() {
    console.log('Initializing classes page...');
    
    // Check if the classes container exists
    const classesContainer = document.getElementById('classes-container');
    if (!classesContainer) {
        console.error('Classes container not found');
        return;
    }
    
    // Check if classes.js is loaded
    if (typeof ClassDataRenderer === 'undefined') {
        console.error('ClassDataRenderer not found, classes.js may not be loaded');
        classesContainer.innerHTML = `
            <div class="error-message">
                <h3>Error Loading Classes</h3>
                <p>The classes data could not be loaded. Please refresh the page or check the console for errors.</p>
                <button onclick="location.reload()" class="button">Reload Page</button>
            </div>
        `;
        return;
    }
    
    // Initialize the class renderer
    try {
        const renderer = new ClassDataRenderer();
        renderer.loadClassData().then(() => {
            renderer.renderClasses();
        }).catch(error => {
            console.error('Error loading class data:', error);
            classesContainer.innerHTML = `
                <div class="error-message">
                    <h3>Error Loading Classes</h3>
                    <p>There was an error loading the class data: ${error.message}</p>
                    <button onclick="location.reload()" class="button">Reload Page</button>
                </div>
            `;
        });
    } catch (error) {
        console.error('Error initializing class renderer:', error);
        classesContainer.innerHTML = `
            <div class="error-message">
                <h3>Error Initializing Classes</h3>
                <p>There was an error initializing the class system: ${error.message}</p>
                <button onclick="location.reload()" class="button">Reload Page</button>
            </div>
        `;
    }
}

// Global function to manually initialize classes (for debugging)
window.initializeClassesPage = initializeClassesPage;

// Global function to close mobile menu
function closeMobileMenu() {
    document.body.classList.remove('menu-open');
    const menuIcon = document.querySelector('.icon-menu');
    if (menuIcon) {
        menuIcon.classList.remove('active');
    }
    console.log('Mobile menu closed');
}

// Make closeMobileMenu available globally
window.closeMobileMenu = closeMobileMenu;
