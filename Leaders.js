// Leaders Page JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Filter functionality
    const filterBtns = document.querySelectorAll('.filter-btn');
    const leaderCards = document.querySelectorAll('.leader-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // Remove active class from all buttons
            filterBtns.forEach(b => b.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');

            const filter = this.getAttribute('data-filter');

            leaderCards.forEach(card => {
                if (filter === 'all' || card.getAttribute('data-category') === filter) {
                    card.classList.remove('hidden');
                    card.style.animation = 'none';
                    card.offsetHeight; // Trigger reflow
                    card.style.animation = 'fadeInUp 0.6s ease forwards';
                } else {
                    card.classList.add('hidden');
                }
            });
        });
    });

    // Leader card hover effect enhancement
    leaderCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transition = 'transform 0.3s ease, box-shadow 0.3s ease';
        });

        card.addEventListener('mouseleave', function() {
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
});

// Modal functions
function showElectionInfo() {
    const modal = document.getElementById('election-modal');
    modal.classList.add('show');
    document.body.style.overflow = 'hidden';
}

function closeElectionModal() {
    const modal = document.getElementById('election-modal');
    modal.classList.remove('show');
    document.body.style.overflow = 'auto';
}

// Close modal on outside click
window.addEventListener('click', function(e) {
    const modal = document.getElementById('election-modal');
    if (e.target === modal) {
        closeElectionModal();
    }
});

// Close modal on Escape key
window.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeElectionModal();
    }
});

// Leader search functionality (bonus)
function searchLeaders(query) {
    const cards = document.querySelectorAll('.leader-card');
    const searchTerm = query.toLowerCase();

    cards.forEach(card => {
        const name = card.querySelector('.leader-name').textContent.toLowerCase();
        const role = card.querySelector('h3').textContent.toLowerCase();

        if (name.includes(searchTerm) || role.includes(searchTerm)) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}
