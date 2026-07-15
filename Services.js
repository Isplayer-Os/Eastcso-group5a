// Services Page JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Tab functionality
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabPanels = document.querySelectorAll('.tab-panel');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const targetTab = this.getAttribute('data-tab');

            // Remove active from all tabs and panels
            tabBtns.forEach(b => b.classList.remove('active'));
            tabPanels.forEach(p => p.classList.remove('active'));

            // Add active to clicked tab and corresponding panel
            this.classList.add('active');
            document.getElementById(targetTab).classList.add('active');

            // Animate cards in the new panel
            animateCards(document.getElementById(targetTab));
        });
    });

    // Animate cards function
    function animateCards(panel) {
        const cards = panel.querySelectorAll('.service-card');
        cards.forEach((card, index) => {
            card.style.animation = 'none';
            card.offsetHeight; // Trigger reflow
            card.style.animation = `cardFadeIn 0.5s ease ${index * 0.1}s forwards`;
        });
    }

    // Initial animation
    animateCards(document.querySelector('.tab-panel.active'));

    // Service card hover effects
    document.querySelectorAll('.service-card').forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transition = 'transform 0.3s ease, box-shadow 0.3s ease';
        });
    });

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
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

    // Navbar active state
    const currentPage = window.location.pathname.split('/').pop();
    document.querySelectorAll('.navbar a').forEach(link => {
        if (link.getAttribute('href') === currentPage) {
            link.style.backgroundColor = 'rgba(0, 0, 0, 0.3)';
        }
    });

    // Parallax effect for hero
    window.addEventListener('scroll', function() {
        const hero = document.querySelector('.services-hero');
        if (hero) {
            const scrolled = window.pageYOffset;
            hero.style.backgroundPositionY = (scrolled * 0.5) + 'px';
        }
    });
});

// Service request functions
function requestService(serviceType) {
    const modal = document.getElementById('service-modal');
    const serviceSelect = document.getElementById('service-type');

    // Pre-select the service type if it exists in the dropdown
    if (serviceSelect) {
        const options = Array.from(serviceSelect.options);
        const match = options.find(opt => opt.value === serviceType);
        if (match) {
            serviceSelect.value = serviceType;
        }
    }

    modal.classList.add('show');
    document.body.style.overflow = 'hidden';
}

function showServiceRequestForm() {
    const modal = document.getElementById('service-modal');
    modal.classList.add('show');
    document.body.style.overflow = 'hidden';
}

function closeServiceModal() {
    const modal = document.getElementById('service-modal');
    modal.classList.remove('show');
    document.body.style.overflow = 'auto';
}

function submitServiceRequest(event) {
    event.preventDefault();

    const name = document.getElementById('service-name').value;
    const email = document.getElementById('service-email').value;
    const type = document.getElementById('service-type').value;
    const message = document.getElementById('service-message').value;

    // Simple validation
    if (!name || !email || !type || !message) {
        alert('Please fill in all fields.');
        return;
    }

    // Simulate form submission
    const submitBtn = event.target.querySelector('.submit-btn');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Submitting...';
    submitBtn.disabled = true;

    setTimeout(() => {
        alert('Thank you, ' + name + '! Your service request has been submitted. We will contact you at ' + email + ' within 24 hours.');
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
        event.target.reset();
        closeServiceModal();
    }, 1500);
}

// Close modal on outside click
window.addEventListener('click', function(e) {
    const modal = document.getElementById('service-modal');
    if (e.target === modal) {
        closeServiceModal();
    }
});

// Close modal on Escape key
window.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeServiceModal();
    }
});
