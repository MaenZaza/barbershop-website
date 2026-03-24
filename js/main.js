/**
 * Barbershop Website - Main JavaScript
 * 
 * Organization:
 * 1. Initialize logic on DOM loaded
 * 2. Mobile Nav Toggle
 * 3. Scroll Effects (Header & Back to Top)
 * 4. Active Link Highlighting (ScrollSpy)
 * 5. Testimonial Slider
 * 6. Form Validation
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Initialize Footer Year
    const yearSpan = document.getElementById('current-year');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    // Initialize all components
    initMobileMenu();
    initScrollEffects();
    initScrollSpy();
    initTestimonialSlider();
    initFormValidation();
});

/**
 * 2. Mobile Nav Toggle
 * Handles showing/hiding the menu on smaller screens.
 */
function initMobileMenu() {
    const menuToggle = document.getElementById('menu-toggle');
    const navMenu = document.getElementById('nav-menu');
    const hamburgers = document.querySelectorAll('.hamburger');
    const navLinks = document.querySelectorAll('.nav-link');

    if (!menuToggle || !navMenu) return;

    // Open/Close menu when clicking hamburger
    menuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        hamburgers.forEach(span => span.classList.toggle('active'));
    });

    // Close menu automatically whenever a link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                hamburgers.forEach(span => span.classList.remove('active'));
            }
        });
    });
}

/**
 * 3. Scroll Effects
 * Handles changing header appearance and showing back-to-top button on scroll.
 */
function initScrollEffects() {
    const header = document.getElementById('header');
    const backToTop = document.getElementById('back-to-top');

    window.addEventListener('scroll', () => {
        // Add solid background to header after scrolling 50px
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // Show back to top button after scrolling 500px
        if (window.scrollY > 500) {
            backToTop.classList.add('show');
        } else {
            backToTop.classList.remove('show');
        }
    });
}

/**
 * 4. ScrollSpy
 * Highlights the correct navigation link based on which section is currently visible.
 */
function initScrollSpy() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;

        sections.forEach(current => {
            const sectionHeight = current.offsetHeight;
            const sectionTop = current.offsetTop - 100;
            const sectionId = current.getAttribute('id');
            const navLink = document.querySelector(`.nav-link[href*="${sectionId}"]`);

            if (navLink && scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLinks.forEach(link => link.classList.remove('active'));
                navLink.classList.add('active');
            }
        });
    });
}

/**
 * 5. Testimonial Slider
 * Handles the logic for sliding between client reviews.
 */
function initTestimonialSlider() {
    const testimonials = document.querySelectorAll('.testimonial-card');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    let currentIndex = 0;

    if (!prevBtn || !nextBtn || testimonials.length === 0) return;

    function showTestimonial(index) {
        testimonials.forEach(t => t.classList.remove('active'));

        // Loop back to end or beginning if index goes out of bounds
        if (index < 0) {
            currentIndex = testimonials.length - 1;
        } else if (index >= testimonials.length) {
            currentIndex = 0;
        } else {
            currentIndex = index;
        }

        testimonials[currentIndex].classList.add('active');
    }

    // Button clicks
    prevBtn.addEventListener('click', () => {
        showTestimonial(currentIndex - 1);
    });

    nextBtn.addEventListener('click', () => {
        showTestimonial(currentIndex + 1);
    });

    // Auto-advance slider every 6 seconds 
    setInterval(() => {
        // Only auto advance if the user isn't interacting with buttons
        if (document.activeElement !== prevBtn && document.activeElement !== nextBtn) {
            showTestimonial(currentIndex + 1);
        }
    }, 6000);
}

/**
 * 6. Form Validation
 * Checks if contact form inputs are valid before "sending".
 */
function initFormValidation() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault(); // Prevent page reload
        let isValid = true;

        // Validate Name
        const nameInput = document.getElementById('name');
        if (nameInput.value.trim().length < 2) {
            nameInput.parentElement.classList.add('error');
            nameInput.setAttribute('aria-invalid', 'true');
            isValid = false;
        } else {
            nameInput.parentElement.classList.remove('error');
            nameInput.removeAttribute('aria-invalid');
        }

        // Validate Email
        const emailInput = document.getElementById('email');
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(emailInput.value.trim())) {
            emailInput.parentElement.classList.add('error');
            emailInput.setAttribute('aria-invalid', 'true');
            isValid = false;
        } else {
            emailInput.parentElement.classList.remove('error');
            emailInput.removeAttribute('aria-invalid');
        }

        // Validate Service
        const serviceSelect = document.getElementById('service-select');
        if (serviceSelect.value === '') {
            serviceSelect.parentElement.classList.add('error');
            serviceSelect.setAttribute('aria-invalid', 'true');
            isValid = false;
        } else {
            serviceSelect.parentElement.classList.remove('error');
            serviceSelect.removeAttribute('aria-invalid');
        }

        // Validate Message
        const messageInput = document.getElementById('message');
        if (messageInput.value.trim().length < 5) {
            messageInput.parentElement.classList.add('error');
            messageInput.setAttribute('aria-invalid', 'true');
            isValid = false;
        } else {
            messageInput.parentElement.classList.remove('error');
            messageInput.removeAttribute('aria-invalid');
        }

        // Final Submission Behavior
        if (isValid) {
            const submitBtn = document.getElementById('submit-btn');
            const successMsg = document.getElementById('form-success');
            const errorMsg = document.getElementById('form-error');

            submitBtn.disabled = true;
            submitBtn.textContent = 'Sending...';

            // Hide previous messages if any
            successMsg.style.display = 'none';
            if (errorMsg) errorMsg.style.display = 'none';

            // Prepare form data for Formspree
            const formData = new FormData(form);

            // Send real request using Fetch API
            fetch(form.action, {
                method: form.method,
                body: formData,
                headers: {
                    'Accept': 'application/json'
                }
            })
            .then(response => {
                if (response.ok) {
                    // Show success message and clear form if successful
                    successMsg.style.display = 'block';
                    form.reset(); 

                    // Clear any leftover ARIA states visually and programmatically
                    formControls.forEach(control => {
                        control.parentElement.classList.remove('error');
                        control.removeAttribute('aria-invalid');
                    });

                    // Hide success message after 5 seconds
                    setTimeout(() => {
                        successMsg.style.display = 'none';
                    }, 5000);
                } else {
                    // Show error message if not OK
                    if (errorMsg) errorMsg.style.display = 'block';
                }
            })
            .catch(error => {
                // Show error message on network issues
                if (errorMsg) errorMsg.style.display = 'block';
            })
            .finally(() => {
                // Re-enable the submit button in ALL cases
                submitBtn.disabled = false;
                submitBtn.textContent = 'Submit Request';
            });
        }
    });

    // Auto-clear errors when user types or changes an element
    const formControls = form.querySelectorAll('.form-control');
    formControls.forEach(control => {
        control.addEventListener('input', () => {
            control.parentElement.classList.remove('error');
            control.removeAttribute('aria-invalid');
        });
        control.addEventListener('change', () => {
            control.parentElement.classList.remove('error');
            control.removeAttribute('aria-invalid');
        });
    });
}
