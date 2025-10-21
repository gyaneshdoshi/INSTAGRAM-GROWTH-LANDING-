// Countdown Timer functionality
let countdownEndTime;

// Initialize countdown with 24 hours from now
function initializeCountdown() {
    const now = new Date().getTime();
    countdownEndTime = now + (24 * 60 * 60 * 1000); // 24 hours from now
    updateCountdown();
}

// Update countdown displays
function updateCountdown() {
    const now = new Date().getTime();
    const distance = countdownEndTime - now;
    
    if (distance < 0) {
        // Restart countdown if expired
        initializeCountdown();
        return;
    }
    
    const hours = Math.floor(distance / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);
    
    // Format with leading zeros
    const formattedHours = hours.toString().padStart(2, '0');
    const formattedMinutes = minutes.toString().padStart(2, '0');
    const formattedSeconds = seconds.toString().padStart(2, '0');
    
    // Update main countdown
    const mainCountdown = document.getElementById('countdown');
    if (mainCountdown) {
        const hoursEl = document.getElementById('hours');
        const minutesEl = document.getElementById('minutes');
        const secondsEl = document.getElementById('seconds');
        
        if (hoursEl) hoursEl.textContent = formattedHours;
        if (minutesEl) minutesEl.textContent = formattedMinutes;
        if (secondsEl) secondsEl.textContent = formattedSeconds;
    }
    
    // Update small countdown
    const hours2El = document.getElementById('hours2');
    const minutes2El = document.getElementById('minutes2');
    const seconds2El = document.getElementById('seconds2');
    
    if (hours2El) hours2El.textContent = formattedHours;
    if (minutes2El) minutes2El.textContent = formattedMinutes;
    if (seconds2El) seconds2El.textContent = formattedSeconds;
    
    // Update final countdown
    const finalCountdownEl = document.getElementById('countdownFinal');
    if (finalCountdownEl) {
        finalCountdownEl.textContent = `${formattedHours}:${formattedMinutes}:${formattedSeconds}`;
    }
}

// Sticky CTA functionality
function handleStickyButton() {
    const stickyCta = document.getElementById('stickyCta');
    const hero = document.querySelector('.hero');
    
    if (!stickyCta || !hero) return;
    
    const heroBottom = hero.offsetTop + hero.offsetHeight;
    const scrollY = window.scrollY;
    
    if (scrollY > heroBottom) {
        stickyCta.classList.add('visible');
    } else {
        stickyCta.classList.remove('visible');
    }
}

// Smooth scroll to payment section
function scrollToPayment() {
    const paymentSection = document.getElementById('payment');
    if (paymentSection) {
        paymentSection.scrollIntoView({ 
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Payment modal functionality
function showPaymentInstructions() {
    const modal = document.getElementById('paymentModal');
    if (modal) {
        modal.style.display = 'block';
        
        // Add event listener to close modal when clicking outside
        modal.addEventListener('click', function(event) {
            if (event.target === modal) {
                closePaymentModal();
            }
        });
    }
}

function closePaymentModal() {
    const modal = document.getElementById('paymentModal');
    if (modal) {
        modal.style.display = 'none';
    }
    
    // Hide all payment steps
    const steps = ['upiStep', 'cardStep', 'netbankingStep'];
    steps.forEach(stepId => {
        const step = document.getElementById(stepId);
        if (step) step.style.display = 'none';
    });
    
    // Remove selected class from all payment options
    const options = document.querySelectorAll('.payment-option');
    options.forEach(option => option.classList.remove('selected'));
}

function selectPayment(method) {
    // Hide all steps first
    const steps = ['upiStep', 'cardStep', 'netbankingStep'];
    steps.forEach(stepId => {
        const step = document.getElementById(stepId);
        if (step) step.style.display = 'none';
    });
    
    // Remove selected class from all options
    const options = document.querySelectorAll('.payment-option');
    options.forEach(option => option.classList.remove('selected'));
    
    // Show selected step and highlight option
    const stepId = method + 'Step';
    const step = document.getElementById(stepId);
    if (step) {
        step.style.display = 'block';
    }
    
    // Add selected class to clicked option
    event.target.classList.add('selected');
    
    // Simulate payment processing for card and netbanking
    if (method === 'card' || method === 'netbanking') {
        setTimeout(() => {
            alert('Payment gateway integration would be implemented here. For demo purposes, this shows the user flow.');
        }, 1000);
    }
}

// Smooth scroll for anchor links
function setupSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');
    links.forEach(link => {
        link.addEventListener('click', function(e) {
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
}

// Add scroll animations
function setupScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeInUp 0.6s ease-out forwards';
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    const animateElements = document.querySelectorAll(
        '.module-card, .bonus-card, .testimonial-card, .faq-item, .highlight-badge'
    );
    
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        observer.observe(el);
    });
}

// Add CSS for animations
function addAnimationCSS() {
    const style = document.createElement('style');
    style.textContent = `
        @keyframes fadeInUp {
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
        
        .animate-on-scroll {
            opacity: 0;
            transform: translateY(30px);
            transition: all 0.6s ease-out;
        }
        
        .animate-on-scroll.animate {
            opacity: 1;
            transform: translateY(0);
        }
    `;
    document.head.appendChild(style);
}

// Add floating particles effect
function createFloatingParticles() {
    const hero = document.querySelector('.hero');
    if (!hero) return;
    
    for (let i = 0; i < 20; i++) {
        const particle = document.createElement('div');
        particle.className = 'floating-particle';
        particle.style.cssText = `
            position: absolute;
            width: 4px;
            height: 4px;
            background: linear-gradient(45deg, var(--color-neon-purple), var(--color-neon-blue));
            border-radius: 50%;
            opacity: 0.6;
            animation: float ${3 + Math.random() * 4}s ease-in-out infinite;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            animation-delay: ${Math.random() * 2}s;
        `;
        hero.appendChild(particle);
    }
    
    // Add float animation
    const floatStyle = document.createElement('style');
    floatStyle.textContent = `
        @keyframes float {
            0%, 100% {
                transform: translateY(0) rotate(0deg);
                opacity: 0.6;
            }
            50% {
                transform: translateY(-20px) rotate(180deg);
                opacity: 1;
            }
        }
    `;
    document.head.appendChild(floatStyle);
}

// Track user engagement
function trackEngagement() {
    let scrollPercentage = 0;
    let maxScrollPercentage = 0;
    
    window.addEventListener('scroll', () => {
        const scrollTop = window.pageYOffset;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        scrollPercentage = Math.round((scrollTop / docHeight) * 100);
        
        if (scrollPercentage > maxScrollPercentage) {
            maxScrollPercentage = scrollPercentage;
        }
        
        // Show urgency messages based on scroll behavior
        if (scrollPercentage > 50 && !window.urgencyShown) {
            showUrgencyNotification();
            window.urgencyShown = true;
        }
    });
    
    // Track time on page
    let timeOnPage = 0;
    const timeTracker = setInterval(() => {
        timeOnPage += 1;
        
        // Show exit intent simulation after 2 minutes
        if (timeOnPage === 120 && !window.exitIntentShown) {
            // Could trigger exit intent popup here
            window.exitIntentShown = true;
        }
    }, 1000);
}

// Show urgency notification
function showUrgencyNotification() {
    const notification = document.createElement('div');
    notification.className = 'urgency-notification';
    notification.innerHTML = `
        <div class="notification-content">
            🔥 <strong>Limited Time:</strong> Only few kits left at ₹199! 
            <button onclick="scrollToPayment(); this.parentElement.parentElement.remove();">Get Now</button>
        </div>
    `;
    
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(135deg, #ff6b6b, #ff8e53);
        color: white;
        padding: 16px;
        border-radius: 8px;
        box-shadow: 0 0 30px rgba(255, 107, 107, 0.5);
        z-index: 1500;
        animation: slideInRight 0.5s ease-out;
        max-width: 300px;
    `;
    
    const buttonStyle = `
        background: rgba(255, 255, 255, 0.2);
        border: none;
        color: white;
        padding: 8px 12px;
        border-radius: 4px;
        margin-left: 8px;
        cursor: pointer;
        font-weight: bold;
    `;
    
    notification.querySelector('button').style.cssText = buttonStyle;
    
    document.body.appendChild(notification);
    
    // Auto-remove after 10 seconds
    setTimeout(() => {
        if (notification.parentElement) {
            notification.remove();
        }
    }, 10000);
    
    // Add animation
    const animationStyle = document.createElement('style');
    animationStyle.textContent = `
        @keyframes slideInRight {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
    `;
    document.head.appendChild(animationStyle);
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize countdown
    initializeCountdown();
    
    // Update countdown every second
    setInterval(updateCountdown, 1000);
    
    // Setup scroll handlers
    window.addEventListener('scroll', handleStickyButton);
    
    // Setup smooth scroll
    setupSmoothScroll();
    
    // Add animations
    addAnimationCSS();
    setupScrollAnimations();
    
    // Create floating particles
    createFloatingParticles();
    
    // Track engagement
    trackEngagement();
    
    // Handle escape key to close modal
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape') {
            closePaymentModal();
        }
    });
    
    // Add hover effects to module cards
    const moduleCards = document.querySelectorAll('.module-card');
    moduleCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(-4px) scale(1)';
        });
    });
    
    console.log('Instagram Growth Master Kit 2025 - Landing Page Loaded Successfully! 🚀');
});

// Make functions available globally
window.scrollToPayment = scrollToPayment;
window.showPaymentInstructions = showPaymentInstructions;
window.closePaymentModal = closePaymentModal;
window.selectPayment = selectPayment;