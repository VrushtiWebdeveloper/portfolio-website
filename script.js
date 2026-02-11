// Custom JavaScript for Vrushti Chaudhary Portfolio

document.addEventListener('DOMContentLoaded', function() {
    
    // Navbar scroll effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
    
    // Typing effect (only on home page)
    const typingText = document.querySelector('.typing-text');
    if (typingText) {
        const texts = ['Fresher', 'Developer', 'Designer', 'Problem Solver'];
        let textIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        let isPaused = false;
        
        function typeEffect() {
            if (isPaused) return;
            
            const currentText = texts[textIndex];
            
            if (isDeleting) {
                // Deleting characters
                typingText.textContent = currentText.substring(0, charIndex - 1);
                charIndex--;
            } else {
                // Adding characters
                typingText.textContent = currentText.substring(0, charIndex + 1);
                charIndex++;
            }
            
            if (!isDeleting && charIndex === currentText.length) {
                // Pause at the end of typing
                isDeleting = true;
                isPaused = true;
                setTimeout(() => {
                    isPaused = false;
                    setTimeout(typeEffect, 100);
                }, 1500);
            } else if (isDeleting && charIndex === 0) {
                // Move to next text after deleting
                isDeleting = false;
                textIndex = (textIndex + 1) % texts.length;
                isPaused = true;
                setTimeout(() => {
                    isPaused = false;
                    setTimeout(typeEffect, 500);
                }, 500);
            } else {
                // Continue typing or deleting
                const speed = isDeleting ? 50 : 100;
                setTimeout(typeEffect, speed);
            }
        }
        
        // Start typing effect after page loads
        setTimeout(typeEffect, 1000);
    }
    
    // Back to top button
    const backToTopButton = document.getElementById('backToTop');
    
    if (backToTopButton) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 300) {
                backToTopButton.classList.add('show');
            } else {
                backToTopButton.classList.remove('show');
            }
        });
        
        backToTopButton.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
    
    // Animate elements on scroll
    function animateOnScroll() {
        const elements = document.querySelectorAll('.animate__animated');
        
        elements.forEach(element => {
            const elementPosition = element.getBoundingClientRect().top;
            const screenPosition = window.innerHeight / 1.2;
            
            if (elementPosition < screenPosition) {
                const animationClass = element.getAttribute('data-animation');
                if (animationClass) {
                    element.classList.add(animationClass);
                }
            }
        });
    }
    
    // Initial animation check
    animateOnScroll();
    
    // Check on scroll
    window.addEventListener('scroll', animateOnScroll);
    
    // Animate progress bars when they come into view (skills page)
    function animateProgressBars() {
        const progressBars = document.querySelectorAll('.progress-bar');
        
        progressBars.forEach(bar => {
            const width = bar.style.width;
            bar.style.width = '0';
            
            setTimeout(() => {
                bar.style.width = width;
            }, 300);
        });
    }
    
    // Intersection Observer for progress bars
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateProgressBars();
            }
        });
    }, { threshold: 0.5 });
    
    const skillsSection = document.getElementById('skills');
    if (skillsSection) {
        observer.observe(skillsSection);
    }
    
    // Form validation (contact page)
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            // Client-side validation
            const name = this.querySelector('#name');
            const email = this.querySelector('#email');
            const subject = this.querySelector('#subject');
            const message = this.querySelector('#message');
            
            let isValid = true;
            
            // Reset previous error states
            [name, email, subject, message].forEach(field => {
                field.classList.remove('is-invalid');
                const errorFeedback = field.nextElementSibling;
                if (errorFeedback && errorFeedback.classList.contains('invalid-feedback')) {
                    errorFeedback.remove();
                }
            });
            
            // Validate name
            if (!name.value.trim()) {
                showError(name, 'Please enter your name');
                isValid = false;
            } else if (name.value.trim().length < 2) {
                showError(name, 'Name must be at least 2 characters');
                isValid = false;
            }
            
            // Validate email
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!email.value.trim()) {
                showError(email, 'Please enter your email');
                isValid = false;
            } else if (!emailPattern.test(email.value)) {
                showError(email, 'Please enter a valid email address');
                isValid = false;
            }
            
            // Validate subject
            if (!subject.value.trim()) {
                showError(subject, 'Please enter a subject');
                isValid = false;
            } else if (subject.value.trim().length < 5) {
                showError(subject, 'Subject must be at least 5 characters');
                isValid = false;
            }
            
            // Validate message
            if (!message.value.trim()) {
                showError(message, 'Please enter your message');
                isValid = false;
            } else if (message.value.trim().length < 10) {
                showError(message, 'Message should be at least 10 characters long');
                isValid = false;
            }
            
            if (!isValid) {
                e.preventDefault();
            }
        });
    }
    
    function showError(input, errorMsg) {
        input.classList.add('is-invalid');
        
        const errorDiv = document.createElement('div');
        errorDiv.className = 'invalid-feedback';
        errorDiv.textContent = errorMsg;
        input.parentNode.appendChild(errorDiv);
    }
    
    // Photo auto-refresh check
    let lastPhotoTime = localStorage.getItem('lastPhotoUpdate') || 0;
    let currentTime = Date.now();
    
    // If photo was updated recently, refresh the image
    if (currentTime - lastPhotoTime < 5000) { // Within 5 seconds
        const profilePhoto = document.getElementById('profilePhoto');
        if (profilePhoto) {
            // Add cache busting parameter
            profilePhoto.src = profilePhoto.src.split('?')[0] + '?t=' + currentTime;
        }
    }
    
    // Update photo time in localStorage when page loads
    localStorage.setItem('lastPhotoUpdate', currentTime);
    
    // Initialize tooltips
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[title]'));
    tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });
});