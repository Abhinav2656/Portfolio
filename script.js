// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Mobile menu toggle
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const nav = document.querySelector('nav');
    
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', function() {
            nav.classList.toggle('active');
        });
    }
    
    // Project filtering
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked button
            this.classList.add('active');
            
            const filterValue = this.getAttribute('data-filter');
            
            projectCards.forEach(card => {
                if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
    
    // Animation on scroll
    function animateOnScroll() {
        const sections = document.querySelectorAll('section');
        
        sections.forEach(section => {
            const sectionPosition = section.getBoundingClientRect().top;
            const screenPosition = window.innerHeight / 1.3;
            
            if (sectionPosition < screenPosition) {
                section.classList.add('fade-in');
                
                // Add animations to specific elements in visible sections
                const items = section.querySelectorAll('.timeline-item, .skill-item, .education-item, .project-card');
                items.forEach((item, index) => {
                    setTimeout(() => {
                        item.classList.add('slide-up');
                    }, 150 * index);
                });
            }
        });
    }
    
    // Run animation check on load and scroll
    window.addEventListener('scroll', animateOnScroll);
    animateOnScroll(); // Run once on page load
    
    // Skill bar animation
    function animateSkillBars() {
        const skillBars = document.querySelectorAll('.skill-progress');
        
        skillBars.forEach(bar => {
            const width = bar.style.width;
            bar.style.width = '0';
            
            setTimeout(() => {
                bar.style.width = width;
            }, 500);
        });
    }
    
    // Initialize skill bar animation when skills section is visible
    const skillsSection = document.getElementById('skills');
    
    if (skillsSection) {
        const observer = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting) {
                animateSkillBars();
                observer.disconnect(); // Only run once
            }
        });
        
        observer.observe(skillsSection);
    }
    
    // Smooth scrolling for anchor links
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    
    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            
            window.scrollTo({
                top: targetElement.offsetTop - 80, // Account for fixed header
                behavior: 'smooth'
            });
            
            // Close mobile menu if open
            if (nav.classList.contains('active')) {
                nav.classList.remove('active');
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
        
        if (window.scrollY > 100) {
            header.style.backgroundColor = 'rgba(255, 255, 255, 0.98)';
            header.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.1)';
        } else {
            header.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
            header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.05)';
        }
    }
    
    window.addEventListener('scroll', updateHeader);
    updateHeader(); // Run once on page load
});

// Add this to your existing script.js file

document.addEventListener('DOMContentLoaded', function () {
    const themeToggleBtn = document.getElementById('theme-toggle-btn');
    const prefersDarkScheme = window.matchMedia('(prefers-color-scheme: dark)');
    const savedTheme = localStorage.getItem('theme');
    const root = document.documentElement;
  
    if (savedTheme) {
      root.setAttribute('data-theme', savedTheme);
    } else if (prefersDarkScheme.matches) {
      root.setAttribute('data-theme', 'dark');
    } else {
      root.setAttribute('data-theme', 'light');
    }
  
    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', function () {
            const currentTheme = root.getAttribute('data-theme');
            const newTheme = currentTheme === 'light' ? 'dark' : 'light';
            root.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
        });
    }
});