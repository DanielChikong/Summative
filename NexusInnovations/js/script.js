document.addEventListener('DOMContentLoaded', function() {
    
    // ====== MOBILE NAVIGATION ======
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navMenu = document.querySelector('.nav-menu');
    
    if (mobileMenuBtn && navMenu) {
        mobileMenuBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            navMenu.classList.toggle('active');
            mobileMenuBtn.classList.toggle('active');
            document.body.classList.toggle('menu-open');
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!e.target.closest('.nav-container')) {
                navMenu.classList.remove('active');
                mobileMenuBtn.classList.remove('active');
                document.body.classList.remove('menu-open');
            }
        });
    }
    
    // ====== SMOOTH SCROLLING ======
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            if (this.getAttribute('href') === '#') return;
            
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                // Close mobile menu after click
                if (navMenu) navMenu.classList.remove('active');
            }
        });
    });
    
    // ====== ACTIVE NAV LINK ======
    const currentPage = window.location.pathname.split('/').pop();
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        const linkHref = link.getAttribute('href');
        if (linkHref === currentPage || 
            (currentPage === '' && linkHref === 'index.html')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
    
    // ====== FAQ ACCORDION (enquiry.html) ======
    const faqQuestions = document.querySelectorAll('.faq-question');
    if (faqQuestions.length > 0) {
        faqQuestions.forEach(question => {
            question.addEventListener('click', function() {
                const answer = this.nextElementSibling;
                const icon = this.querySelector('.faq-icon');
                
                // Toggle current answer
                if (answer.style.display === 'block') {
                    answer.style.display = 'none';
                    if (icon) icon.textContent = '+';
                } else {
                    answer.style.display = 'block';
                    if (icon) icon.textContent = '−';
                }
            });
            
            // Open first FAQ by default
            if (question.parentElement === document.querySelector('.faq-item')) {
                question.click();
            }
        });
    }
    
    // ====== IMAGE LIGHTBOX ======
    const lightboxTriggers = document.querySelectorAll('.lightbox-trigger, [data-lightbox]');
    if (lightboxTriggers.length > 0) {
        // Create lightbox modal
        const lightboxModal = document.createElement('div');
        lightboxModal.className = 'lightbox-modal';
        lightboxModal.style.cssText = `
            display: none;
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0,0,0,0.95);
            z-index: 2000;
            justify-content: center;
            align-items: center;
            padding: 20px;
        `;
        
        const lightboxContent = document.createElement('div');
        lightboxContent.style.cssText = `
            max-width: 90%;
            max-height: 90vh;
            position: relative;
        `;
        
        const lightboxImg = document.createElement('img');
        lightboxImg.style.cssText = `
            max-width: 100%;
            max-height: 80vh;
            object-fit: contain;
            border-radius: 8px;
        `;
        
        const closeBtn = document.createElement('button');
        closeBtn.innerHTML = '&times;';
        closeBtn.style.cssText = `
            position: absolute;
            top: -40px;
            right: 0;
            background: none;
            border: none;
            color: white;
            font-size: 2.5rem;
            cursor: pointer;
            width: 40px;
            height: 40px;
            display: flex;
            align-items: center;
            justify-content: center;
        `;
        closeBtn.setAttribute('aria-label', 'Close lightbox');
        
        const caption = document.createElement('div');
        caption.style.cssText = `
            color: white;
            text-align: center;
            margin-top: 10px;
            font-size: 0.9rem;
        `;
        
        lightboxContent.appendChild(lightboxImg);
        lightboxContent.appendChild(caption);
        lightboxContent.appendChild(closeBtn);
        lightboxModal.appendChild(lightboxContent);
        document.body.appendChild(lightboxModal);
        
        // Add click event to images
        lightboxTriggers.forEach(img => {
            img.style.cursor = 'pointer';
            img.addEventListener('click', function() {
                lightboxImg.src = this.src;
                lightboxImg.alt = this.alt;
                caption.textContent = this.alt || '';
                lightboxModal.style.display = 'flex';
                document.body.style.overflow = 'hidden';
            });
        });
        
        // Close lightbox
        closeBtn.addEventListener('click', closeLightbox);
        lightboxModal.addEventListener('click', function(e) {
            if (e.target === lightboxModal) closeLightbox();
        });
        
        // Escape key to close
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape') closeLightbox();
        });
        
        function closeLightbox() {
            lightboxModal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    }
    
    // ====== SERVICES FILTERING (services.html) ======
    const filterButtons = document.querySelectorAll('.filter-btn');
    const serviceCards = document.querySelectorAll('.service-card');
    
    if (filterButtons.length > 0 && serviceCards.length > 0) {
        filterButtons.forEach(button => {
            button.addEventListener('click', function() {
                const filter = this.getAttribute('data-filter');
                
                // Update active button
                filterButtons.forEach(btn => btn.classList.remove('active'));
                this.classList.add('active');
                
                // Filter cards with animation
                serviceCards.forEach(card => {
                    const category = card.getAttribute('data-category');
                    
                    if (filter === 'all' || category === filter) {
                        card.style.display = 'block';
                        setTimeout(() => {
                            card.style.opacity = '1';
                            card.style.transform = 'translateY(0)';
                        }, 10);
                    } else {
                        card.style.opacity = '0';
                        card.style.transform = 'translateY(20px)';
                        setTimeout(() => {
                            card.style.display = 'none';
                        }, 300);
                    }
                });
            });
        });
    }
    
    // ====== GOOGLE MAPS INTEGRATION (contact.html) ======
    const mapContainer = document.getElementById('map-container');
    if (mapContainer) {
        // Replace placeholder with Google Maps iframe
        const mapHTML = `
            <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3580.046981052741!2d28.04716031502809!3d-26.194793983442134!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1e950c1f06e45a9d%3A0x4b3b5b5b5b5b5b5b!2sJohannesburg%2C%20South%20Africa!5e0!3m2!1sen!2sza!4v1638276541057!5m2!1sen!2sza" 
                width="100%" 
                height="400" 
                style="border:0;" 
                allowfullscreen="" 
                loading="lazy"
                referrerpolicy="no-referrer-when-downgrade"
                title="Nexus Innovations Location in Johannesburg"
                aria-label="Interactive map showing Nexus Innovations location in Johannesburg">
            </iframe>
        `;
        mapContainer.innerHTML = mapHTML;
    }
    
    // ====== TESTIMONIALS CAROUSEL ======
    const testimonialCarousel = document.querySelector('.testimonial-carousel');
    if (testimonialCarousel) {
        let currentSlide = 0;
        const slides = testimonialCarousel.querySelectorAll('.testimonial-slide');
        const totalSlides = slides.length;
        
        if (totalSlides > 1) {
            // Create navigation buttons
            const prevBtn = document.createElement('button');
            prevBtn.innerHTML = '<i class="fas fa-chevron-left"></i>';
            prevBtn.className = 'carousel-btn carousel-prev';
            prevBtn.setAttribute('aria-label', 'Previous testimonial');
            
            const nextBtn = document.createElement('button');
            nextBtn.innerHTML = '<i class="fas fa-chevron-right"></i>';
            nextBtn.className = 'carousel-btn carousel-next';
            nextBtn.setAttribute('aria-label', 'Next testimonial');
            
            testimonialCarousel.appendChild(prevBtn);
            testimonialCarousel.appendChild(nextBtn);
            
            // Create dots
            const dotsContainer = document.createElement('div');
            dotsContainer.className = 'carousel-dots';
            
            for (let i = 0; i < totalSlides; i++) {
                const dot = document.createElement('button');
                dot.className = 'carousel-dot';
                dot.setAttribute('aria-label', `Go to testimonial ${i + 1}`);
                if (i === 0) dot.classList.add('active');
                dot.addEventListener('click', () => goToSlide(i));
                dotsContainer.appendChild(dot);
            }
            
            testimonialCarousel.appendChild(dotsContainer);
            
            function showSlide(index) {
                // Hide all slides
                slides.forEach((slide, i) => {
                    slide.style.display = 'none';
                    slide.setAttribute('aria-hidden', 'true');
                });
                
                // Show current slide
                slides[index].style.display = 'block';
                slides[index].setAttribute('aria-hidden', 'false');
                
                // Update dots
                document.querySelectorAll('.carousel-dot').forEach((dot, i) => {
                    dot.classList.toggle('active', i === index);
                    dot.setAttribute('aria-current', i === index ? 'true' : 'false');
                });
                
                currentSlide = index;
            }
            
            function nextSlide() {
                currentSlide = (currentSlide + 1) % totalSlides;
                showSlide(currentSlide);
            }
            
            function prevSlide() {
                currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
                showSlide(currentSlide);
            }
            
            function goToSlide(index) {
                showSlide(index);
            }
            
            // Event listeners
            nextBtn.addEventListener('click', nextSlide);
            prevBtn.addEventListener('click', prevSlide);
            
            // Keyboard navigation
            document.addEventListener('keydown', (e) => {
                if (e.key === 'ArrowLeft') prevSlide();
                if (e.key === 'ArrowRight') nextSlide();
            });
            
            // Auto-rotate every 8 seconds
            let autoSlide = setInterval(nextSlide, 8000);
            
            // Pause auto-rotate on hover
            testimonialCarousel.addEventListener('mouseenter', () => {
                clearInterval(autoSlide);
            });
            
            testimonialCarousel.addEventListener('mouseleave', () => {
                autoSlide = setInterval(nextSlide, 8000);
            });
            
            // Initialize
            showSlide(0);
        } else {
            // If only one slide, show it
            slides.forEach(slide => {
                slide.style.display = 'block';
            });
        }
    }
    
    // ====== ENHANCED FORM VALIDATION ======
    const forms = document.querySelectorAll('form');
    
    forms.forEach(form => {
        // Real-time validation
        const inputs = form.querySelectorAll('input, textarea, select');
        inputs.forEach(input => {
            input.addEventListener('blur', validateField);
            input.addEventListener('input', clearFieldError);
        });
        
        // Form submission
        form.addEventListener('submit', handleFormSubmit);
    });
    
    function validateField(e) {
        const field = e.target;
        const value = field.value.trim();
        const isRequired = field.hasAttribute('required');
        const type = field.type;
        const name = field.name || field.id;
        
        // Clear previous error
        clearFieldError(e);
        
        // Skip validation for non-required fields that are empty
        if (!isRequired && !value) return true;
        
        // Required field validation
        if (isRequired && !value) {
            showFieldError(field, 'This field is required');
            return false;
        }
        
        // Email validation
        if ((type === 'email' || name.includes('email')) && value) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
                showFieldError(field, 'Please enter a valid email address (e.g., name@example.com)');
                return false;
            }
        }
        
        // Phone validation
        if ((type === 'tel' || name.includes('phone')) && value) {
            // International phone number regex
            const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
            const cleanValue = value.replace(/[\s\-\(\)]/g, '');
            if (!phoneRegex.test(cleanValue)) {
                showFieldError(field, 'Please enter a valid phone number (e.g., +27 11 234 5678)');
                return false;
            }
        }
        
        // Name validation
        if ((name.includes('name') || field.id.includes('Name')) && value.length < 2) {
            showFieldError(field, 'Name must be at least 2 characters long');
            return false;
        }
        
        // Message validation
        if ((name.includes('message') || field.id.includes('Message')) && value.length < 10) {
            showFieldError(field, 'Message must be at least 10 characters long');
            return false;
        }
        
        // Select validation
        if (field.tagName === 'SELECT' && isRequired && value === '') {
            showFieldError(field, 'Please select an option');
            return false;
        }
        
        return true;
    }
    
    function showFieldError(field, message) {
        field.classList.add('error');
        field.setAttribute('aria-invalid', 'true');
        
        // Remove existing error message
        const existingError = field.parentNode.querySelector('.error-message');
        if (existingError) existingError.remove();
        
        // Add new error message
        const errorMsg = document.createElement('div');
        errorMsg.className = 'error-message';
        errorMsg.textContent = message;
        errorMsg.id = `${field.id || field.name}Error`;
        errorMsg.setAttribute('role', 'alert');
        
        field.parentNode.appendChild(errorMsg);
    }
    
    function clearFieldError(e) {
        const field = e.target;
        field.classList.remove('error');
        field.setAttribute('aria-invalid', 'false');
        
        const errorMsg = field.parentNode.querySelector('.error-message');
        if (errorMsg) errorMsg.remove();
    }
    
    async function handleFormSubmit(e) {
        e.preventDefault();
        const form = e.target;
        const formId = form.id;
        
        // Validate all fields
        let isValid = true;
        const requiredFields = form.querySelectorAll('[required]');
        requiredFields.forEach(field => {
            const event = new Event('blur');
            field.dispatchEvent(event);
            if (field.classList.contains('error')) {
                isValid = false;
            }
        });
        
        if (!isValid) {
            // Scroll to first error
            const firstError = form.querySelector('.error');
            if (firstError) {
                firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
                firstError.focus();
            }
            
            showFormMessage(form, 'Please fix the errors in the form before submitting.', 'error');
            return;
        }
        
        // Get form data
        const formData = new FormData(form);
        const data = Object.fromEntries(formData.entries());
        
        // Show loading state
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        const originalHTML = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
        submitBtn.disabled = true;
        submitBtn.classList.add('loading');
        
        try {
            // Simulate API call (replace with actual endpoint)
            await simulateApiCall(data, formId);
            
            // Show success message
            let successMessage = 'Thank you! Your message has been sent successfully.';
            if (formId === 'enquiryForm') {
                successMessage = 'Thank you! Your enquiry has been submitted. We\'ll get back to you within 24 hours with a detailed quote.';
            } else if (formId === 'contactForm') {
                successMessage = 'Thank you! Your message has been sent. We\'ll respond as soon as possible.';
            } else if (formId === 'newsletterForm') {
                successMessage = 'Thank you for subscribing to our newsletter!';
            }
            
            showFormMessage(form, successMessage, 'success');
            
            // Reset form (except newsletter)
            if (formId !== 'newsletterForm') {
                form.reset();
            }
            
            // Log form submission for debugging
            console.log(`Form ${formId} submitted successfully:`, data);
            
        } catch (error) {
            // Show error message
            showFormMessage(form, 'Sorry, there was an error sending your message. Please try again or contact us directly.', 'error');
            console.error('Form submission error:', error);
            
        } finally {
            // Reset button
            submitBtn.textContent = originalText;
            submitBtn.innerHTML = originalHTML;
            submitBtn.disabled = false;
            submitBtn.classList.remove('loading');
        }
    }
    
    function simulateApiCall(data, formId) {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                // For demo purposes, simulate 90% success rate
                if (Math.random() < 0.9) {
                    // Simulate successful submission
                    console.log(`Form ${formId} data would be sent to:`, {
                        enquiryForm: '/api/enquiry',
                        contactForm: '/api/contact',
                        newsletterForm: '/api/newsletter'
                    }[formId] || '/api/submit');
                    resolve({ success: true, message: 'Form submitted successfully' });
                } else {
                    reject(new Error('Network error or server unavailable'));
                }
            }, 1500);
        });
    }
    
    function showFormMessage(form, message, type) {
        // Remove existing messages
        const existingMsg = form.querySelector('.form-message');
        if (existingMsg) existingMsg.remove();
        
        // Create message element
        const msgEl = document.createElement('div');
        msgEl.className = `form-message form-message-${type}`;
        msgEl.textContent = message;
        msgEl.setAttribute('role', 'alert');
        
        // Insert at beginning of form
        form.insertBefore(msgEl, form.firstChild);
        
        // Scroll to message
        msgEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
        
        // Auto-remove after 8 seconds
        setTimeout(() => {
            if (msgEl.parentNode === form) {
                msgEl.remove();
            }
        }, 8000);
    }
    
    // ====== BACK TO TOP BUTTON ======
    const backToTop = document.createElement('button');
    backToTop.id = 'backToTop';
    backToTop.innerHTML = '<i class="fas fa-chevron-up"></i>';
    backToTop.setAttribute('aria-label', 'Back to top');
    backToTop.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        background: var(--primary-color);
        color: white;
        border: none;
        border-radius: 50%;
        width: 50px;
        height: 50px;
        font-size: 1.2rem;
        cursor: pointer;
        opacity: 0;
        visibility: hidden;
        transition: all var(--transition-normal);
        z-index: 1000;
        box-shadow: var(--shadow-lg);
        display: flex;
        align-items: center;
        justify-content: center;
    `;
    
    document.body.appendChild(backToTop);
    
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            backToTop.style.opacity = '1';
            backToTop.style.visibility = 'visible';
        } else {
            backToTop.style.opacity = '0';
            backToTop.style.visibility = 'hidden';
        }
    });
    
    backToTop.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // ====== COOKIE CONSENT BANNER ======
    if (!localStorage.getItem('cookieConsent')) {
        setTimeout(() => {
            const cookieBanner = document.createElement('div');
            cookieBanner.id = 'cookieBanner';
            cookieBanner.style.cssText = `
                position: fixed;
                bottom: 0;
                left: 0;
                right: 0;
                background: var(--bg-dark);
                color: white;
                padding: 1rem;
                display: flex;
                justify-content: space-between;
                align-items: center;
                z-index: 9999;
                box-shadow: var(--shadow-xl);
                flex-wrap: wrap;
                gap: 1rem;
            `;
            
            cookieBanner.innerHTML = `
                <div style="flex: 1; min-width: 300px;">
                    <p style="margin: 0; font-size: 0.9rem;">
                        We use cookies to enhance your experience and analyze site traffic. By clicking "Accept", you agree to our use of cookies.
                        <a href="#privacy" style="color: var(--primary-light); margin-left: 0.5rem;">Learn more</a>
                    </p>
                </div>
                <div style="display: flex; gap: 0.5rem;">
                    <button id="acceptCookies" style="
                        background: var(--primary-color);
                        color: white;
                        border: none;
                        padding: 0.5rem 1.5rem;
                        border-radius: var(--radius);
                        cursor: pointer;
                        font-weight: 500;
                    ">Accept</button>
                    <button id="declineCookies" style="
                        background: transparent;
                        color: white;
                        border: 1px solid rgba(255,255,255,0.3);
                        padding: 0.5rem 1.5rem;
                        border-radius: var(--radius);
                        cursor: pointer;
                    ">Decline</button>
                </div>
            `;
            
            document.body.appendChild(cookieBanner);
            
            document.getElementById('acceptCookies').addEventListener('click', () => {
                localStorage.setItem('cookieConsent', 'accepted');
                cookieBanner.style.transform = 'translateY(100%)';
                setTimeout(() => cookieBanner.remove(), 300);
            });
            
            document.getElementById('declineCookies').addEventListener('click', () => {
                localStorage.setItem('cookieConsent', 'declined');
                cookieBanner.style.transform = 'translateY(100%)';
                setTimeout(() => cookieBanner.remove(), 300);
            });
        }, 1000);
    }
    
    // ====== LAZY LOADING WITH INTERSECTION OBSERVER ======
    const lazyImages = document.querySelectorAll('img[data-src]');
    const imageOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px 100px 0px'
    };
    
    if ('IntersectionObserver' in window && lazyImages.length > 0) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    if (img.dataset.srcset) img.srcset = img.dataset.srcset;
                    img.classList.remove('lazy');
                    imageObserver.unobserve(img);
                }
            });
        }, imageOptions);
        
        lazyImages.forEach(img => imageObserver.observe(img));
    }
    
    // ====== ANIMATIONS ON SCROLL ======
    const animatedElements = document.querySelectorAll('.fade-in, .slide-in-left, .slide-in-right');
    const animationOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    if ('IntersectionObserver' in window && animatedElements.length > 0) {
        const animationObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animated');
                    observer.unobserve(entry.target);
                }
            });
        }, animationOptions);
        
        animatedElements.forEach(el => animationObserver.observe(el));
    } else {
        // Fallback for browsers without IntersectionObserver
        animatedElements.forEach(el => el.classList.add('animated'));
    }
    
    // ====== NEWSLETTER SUBSCRIPTION ======
    const newsletterForm = document.getElementById('newsletterForm');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            const emailInput = this.querySelector('input[type="email"]');
            const email = emailInput.value.trim();
            
            // Validate email
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                showFormMessage(this, 'Please enter a valid email address', 'error');
                emailInput.focus();
                return;
            }
            
            const submitBtn = this.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i>';
            submitBtn.disabled = true;
            
            try {
                // Simulate API call
                await new Promise(resolve => setTimeout(resolve, 1000));
                
                // Store in localStorage for demo
                let subscribers = JSON.parse(localStorage.getItem('newsletterSubscribers') || '[]');
                subscribers.push({ 
                    email, 
                    date: new Date().toISOString(),
                    source: 'website'
                });
                localStorage.setItem('newsletterSubscribers', JSON.stringify(subscribers));
                
                // Show success message
                showFormMessage(this, 'Thank you for subscribing to our newsletter! You\'ll receive our next update.', 'success');
                this.reset();
                
            } catch (error) {
                showFormMessage(this, 'Sorry, there was an error. Please try again.', 'error');
            } finally {
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            }
        });
    }
    
    // ====== PAGE LOADING INDICATOR ======
    window.addEventListener('load', function() {
        document.body.classList.add('loaded');
        
        // Remove loading animation if present
        const loadingElement = document.getElementById('loading');
        if (loadingElement) {
            loadingElement.style.display = 'none';
        }
        
        // Add loaded class to indicate page is ready
        setTimeout(() => {
            document.body.classList.add('page-loaded');
        }, 100);
    });
    
    // ====== PRINT BUTTON ======
    const printBtn = document.createElement('button');
    printBtn.id = 'printPage';
    printBtn.innerHTML = '<i class="fas fa-print"></i>';
    printBtn.setAttribute('aria-label', 'Print this page');
    printBtn.style.cssText = `
        position: fixed;
        bottom: 90px;
        right: 30px;
        background: var(--text-light);
        color: white;
        border: none;
        border-radius: 50%;
        width: 50px;
        height: 50px;
        font-size: 1.2rem;
        cursor: pointer;
        opacity: 0.7;
        transition: all var(--transition-normal);
        z-index: 1000;
        box-shadow: var(--shadow);
        display: flex;
        align-items: center;
        justify-content: center;
    `;
    
    printBtn.addEventListener('mouseenter', () => printBtn.style.opacity = '1');
    printBtn.addEventListener('mouseleave', () => printBtn.style.opacity = '0.7');
    printBtn.addEventListener('click', () => window.print());
    
    document.body.appendChild(printBtn);
    
    // ====== DARK/LIGHT MODE TOGGLE ======
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const isDark = !document.body.classList.contains('dark-mode');
            document.body.classList.toggle('dark-mode');
            localStorage.setItem('theme', isDark ? 'dark' : 'light');
            themeToggle.innerHTML = isDark ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
            themeToggle.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
        });
        
        // Load saved theme
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme === 'dark') {
            document.body.classList.add('dark-mode');
            themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
            themeToggle.setAttribute('aria-label', 'Switch to light mode');
        }
    }
    
    // ====== SOCIAL MEDIA SHARE ======
    const shareButtons = document.querySelectorAll('.share-btn');
    shareButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const url = window.location.href;
            const title = document.title;
            
            if (navigator.share) {
                navigator.share({
                    title: title,
                    url: url,
                    text: 'Check out Nexus Innovations!'
                }).catch(err => {
                    console.log('Error sharing:', err);
                    fallbackShare(url);
                });
            } else {
                fallbackShare(url);
            }
        });
    });
    
    function fallbackShare(url) {
        // Copy to clipboard fallback
        navigator.clipboard.writeText(url)
            .then(() => {
                alert('Link copied to clipboard! Share it with your friends.');
            })
            .catch(err => {
                console.error('Failed to copy:', err);
                // Last resort: open mailto
                window.open(`mailto:?subject=${encodeURIComponent('Check this out!')}&body=${encodeURIComponent('Check out this website: ' + url)}`);
            });
    }
    
    // ====== ACCESSIBILITY: SKIP TO CONTENT ======
    const skipLink = document.querySelector('.skip-to-content');
    if (skipLink) {
        skipLink.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.setAttribute('tabindex', '-1');
                target.focus();
                setTimeout(() => target.removeAttribute('tabindex'), 1000);
            }
        });
    }
    
    // ====== FORM INPUT FORMATTING ======
    const phoneInputs = document.querySelectorAll('input[type="tel"]');
    phoneInputs.forEach(input => {
        input.addEventListener('input', function(e) {
            let value = this.value.replace(/\D/g, '');
            if (value.startsWith('0')) {
                value = '+27' + value.substring(1);
            }
            if (value.length > 0 && !value.startsWith('+')) {
                value = '+27' + value;
            }
            
            // Format with spaces
            if (value.length > 3) {
                value = value.substring(0, 3) + ' ' + value.substring(3);
            }
            if (value.length > 7) {
                value = value.substring(0, 7) + ' ' + value.substring(7);
            }
            if (value.length > 11) {
                value = value.substring(0, 11) + ' ' + value.substring(11);
            }
            
            this.value = value;
        });
    });
    
    // ====== PERFORMANCE: DEFER IMAGES ======
    if ('loading' in HTMLImageElement.prototype) {
        const images = document.querySelectorAll('img[loading="lazy"]');
        images.forEach(img => {
            img.loading = 'lazy';
        });
    }
    
    // ====== INITIALIZE ALL COMPONENTS ======
    console.log('Nexus Innovations website initialized with all Part 3 features');
    
});