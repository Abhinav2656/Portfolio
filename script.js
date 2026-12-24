// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Mobile menu toggle
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const nav = document.querySelector('nav');
    
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', function() {
            const isExpanded = this.getAttribute('aria-expanded') === 'true';
            nav.classList.toggle('active', !isExpanded);
            this.setAttribute('aria-expanded', String(!isExpanded));
            this.setAttribute('aria-label', isExpanded ? 'Open navigation' : 'Close navigation');
        });
    }
    
    // Project filtering
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            filterButtons.forEach(btn => {
                btn.classList.remove('active');
                btn.setAttribute('aria-pressed', 'false');
            });

            this.classList.add('active');
            this.setAttribute('aria-pressed', 'true');
            
            const filterValue = this.getAttribute('data-filter');
            
            projectCards.forEach(card => {
                const categories = card.getAttribute('data-category').split(/\s+/);
                if (filterValue === 'all' || categories.includes(filterValue)) {
                    card.hidden = false;
                } else {
                    card.hidden = true;
                }
            });
        });
    });

    // Reveal elements once as they enter the viewport.
    const revealItems = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window && revealItems.length) {
        document.body.classList.add('reveal-enabled');
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });

        revealItems.forEach(item => revealObserver.observe(item));
    }

    // Cycle through the hero roles with a lightweight typewriter effect.
    const typedRole = document.getElementById('typed-role');
    if (typedRole && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        const roles = ['Backend Systems', 'AI Workflows', 'Reliable Services'];
        let roleIndex = 0;
        let characterIndex = roles[0].length;
        let deleting = true;

        function typeNextCharacter() {
            const currentRole = roles[roleIndex];
            typedRole.textContent = currentRole.slice(0, characterIndex);

            if (deleting) {
                characterIndex -= 1;
                if (characterIndex < 0) {
                    deleting = false;
                    roleIndex = (roleIndex + 1) % roles.length;
                    characterIndex = 0;
                    window.setTimeout(typeNextCharacter, 350);
                    return;
                }
            } else {
                characterIndex += 1;
                if (characterIndex > roles[roleIndex].length) {
                    deleting = true;
                    window.setTimeout(typeNextCharacter, 1600);
                    return;
                }
            }

            window.setTimeout(typeNextCharacter, deleting ? 38 : 72);
        }

        window.setTimeout(typeNextCharacter, 1800);
    }
    
    // Smooth scrolling for anchor links
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    
    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (!targetElement) return;
            
            window.scrollTo({
                top: targetElement.offsetTop - 80, // Account for fixed header
                behavior: 'smooth'
            });
            
            // Close mobile menu if open
            if (nav.classList.contains('active')) {
                nav.classList.remove('active');
                mobileMenuBtn.setAttribute('aria-expanded', 'false');
                mobileMenuBtn.setAttribute('aria-label', 'Open navigation');
            }
        });
    });
    
    // ==========================================
    // Form submission handling (Express Backend)
    // ==========================================
    const contactForm = document.getElementById('contactForm');
    const popupModal = document.getElementById('popup-modal');
    const popupMessage = document.getElementById('popup-message');
    const closePopup = document.querySelector('.close-popup');
    
    if (contactForm) {
      contactForm.addEventListener('submit', async function (e) {
        e.preventDefault(); // Stop the page from refreshing
    
        // Visual feedback: Change button text while sending
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalBtnText = submitBtn.innerText;
        submitBtn.innerText = 'Sending...';
        submitBtn.disabled = true;
    
        // Grab the exact data from the HTML form using the "name" attributes
        const formData = new FormData(contactForm);
        const data = {
            name: formData.get("name"),
            email: formData.get("email"),
            subject: formData.get("subject"),
            message: formData.get("message")
        };
    
        try {
            // Send the data to your local Node.js / Express server
            const response = await fetch("https://portfolio-backend-server-yz43.onrender.com/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(data)
            });
    
            if (response.ok) {
                popupMessage.innerText = "✅ Thanks for your message! It was sent via Express.";
                contactForm.reset(); // Clear the text boxes
            } else {
                popupMessage.innerText = "❌ Oops! Something went wrong on the server.";
            }
        } catch (error) {
            console.error("Fetch error:", error);
            popupMessage.innerText = "❌ Network error. Is your Express server running?";
        } finally {
            // Reset the button back to normal
            submitBtn.innerText = originalBtnText;
            submitBtn.disabled = false;
            
            // Show the popup notification
            if (popupModal) popupModal.style.display = 'flex';
            
            // Auto-close the popup after 5 seconds
            setTimeout(() => {
                if (popupModal) popupModal.style.display = 'none';
            }, 5000);
        }
      });
    }
    
    // Close modal when clicking the 'X'
    if (closePopup) {
        closePopup.addEventListener('click', () => {
            if (popupModal) popupModal.style.display = 'none';
        });
    }
    
    // Newsletter subscription handling
    const newsletterForm = document.querySelector('.newsletter-form');
    
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const email = this.querySelector('input[type="email"]').value;
            
            if (!email) {
                alert('Please enter your email address');
                return;
            }
            
            // Example: subscription logic (would be replaced with actual API call)
            alert(`Thank you for subscribing with ${email}!`);
            this.reset();
        });
    }
    
    // Header scroll effect
    function updateHeader() {
        const header = document.querySelector('header');
        if (header) header.classList.toggle('scrolled', window.scrollY > 16);
    }
    
    window.addEventListener('scroll', updateHeader);
    updateHeader(); // Run once on page load
});

// Add this to your existing script.js file

document.addEventListener('DOMContentLoaded', function () {
    const themeToggleBtn = document.getElementById('theme-toggle-btn');
    const savedTheme = localStorage.getItem('theme');
    const root = document.documentElement;
  
    if (savedTheme) {
      root.setAttribute('data-theme', savedTheme);
    } else {
      root.setAttribute('data-theme', 'dark');
    }

    function updateThemeToggleLabel() {
        if (!themeToggleBtn) return;
        const isDark = root.getAttribute('data-theme') === 'dark';
        themeToggleBtn.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
    }

    updateThemeToggleLabel();

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', function () {
            const currentTheme = root.getAttribute('data-theme');
            const newTheme = currentTheme === 'light' ? 'dark' : 'light';
            root.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
            updateThemeToggleLabel();
        });
    }
});