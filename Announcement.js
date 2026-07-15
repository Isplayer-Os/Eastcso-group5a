// Announcements Page JavaScript

// Default announcements data
const defaultAnnouncements = [
    {
        id: 1,
        title: "Test Two for NTA 4-8 Begins",
        content: "All students are reminded to prepare for the upcoming examinations starting next week. Please check the exam timetable on the student portal and ensure you have your registration cards ready.",
        category: "academic",
        date: "2026-06-25",
        author: "Academic Office",
        eventDate: "2026-07-05",
        pinned: true
    },
    {
        id: 2,
        title: "Student Leadership Elections 2026/2027",
        content: "Nominations are now open for the EASTCSO leadership positions for the 2026/2027 academic year. Interested students can collect nomination forms from the Student Affairs office. Minimum GPA of 3.0 required.",
        category: "event",
        date: "2026-06-20",
        author: "Election Committee",
        eventDate: "2026-08-10",
        pinned: true
    },
    {
        id: 3,
        title: "New Student Orientation - Second Trimester",
        content: "Welcome to all new students joining EASTC for the second trimester. Orientation will be held in the Main Hall on Monday at 9:00 AM. All new students are required to attend.",
        category: "general",
        date: "2026-06-15",
        author: "Student Affairs",
        eventDate: "",
        pinned: false
    },
    {
        id: 4,
        title: "Library Closure Notice",
        content: "The main library will be closed for maintenance from July 1-3, 2026. E-resources will remain accessible online. Alternative study spaces will be available in the Computer Lab.",
        category: "urgent",
        date: "2026-06-28",
        author: "Library Office",
        eventDate: "2026-07-01",
        pinned: false
    },
    {
        id: 5,
        title: "Sports Day Registration Open",
        content: "Register your team for the annual EASTCSO Sports Day! Events include football, basketball, volleyball, athletics, and table tennis. Registration closes July 10th. Prizes to be won!",
        category: "event",
        date: "2026-06-22",
        author: "Sports Committee",
        eventDate: "2026-07-20",
        pinned: false
    }
];

const categoryConfig = {
    general: { label: 'General', badgeClass: 'badge-general', icon: 'fa-bullhorn' },
    urgent: { label: 'Urgent', badgeClass: 'badge-urgent', icon: 'fa-triangle-exclamation' },
    event: { label: 'Event', badgeClass: 'badge-event', icon: 'fa-calendar-day' },
    academic: { label: 'Academic', badgeClass: 'badge-academic', icon: 'fa-graduation-cap' }
};

let currentFilter = 'all';

function getAnnouncements() {
    const stored = localStorage.getItem('eastcso_announcements');
    if (stored) {
        return JSON.parse(stored);
    }
    // Initialize with defaults
    localStorage.setItem('eastcso_announcements', JSON.stringify(defaultAnnouncements));
    return defaultAnnouncements;
}

function formatDate(dateStr) {
    if (!dateStr) return '';
    const d = new Date(dateStr);
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

function renderAnnouncements(filter) {
    const grid = document.getElementById('ann-grid');
    const empty = document.getElementById('ann-empty');
    let announcements = getAnnouncements();

    if (filter && filter !== 'all') {
        announcements = announcements.filter(a => a.category === filter);
    }

    // Sort: pinned first, then by date desc
    announcements.sort((a, b) => {
        if (a.pinned !== b.pinned) return b.pinned - a.pinned;
        return new Date(b.date) - new Date(a.date);
    });

    if (announcements.length === 0) {
        grid.style.display = 'none';
        empty.style.display = 'block';
        return;
    }

    grid.style.display = 'grid';
    empty.style.display = 'none';

    grid.innerHTML = announcements.map((a, index) => {
        const cat = categoryConfig[a.category] || categoryConfig.general;
        return `
            <div class="ann-card ${a.category}" style="animation-delay: ${index * 0.05}s">
                ${a.pinned ? '<div class="ann-pinned" title="Pinned Announcement"><i class="fa-solid fa-thumbtack"></i></div>' : ''}
                <span class="ann-badge ${cat.badgeClass}">${cat.label}</span>
                <h3>${escapeHtml(a.title)}</h3>
                <p>${escapeHtml(a.content)}</p>
                <div class="ann-meta">
                    <span><i class="fa-solid fa-calendar"></i> ${formatDate(a.date)}</span>
                    <span><i class="fa-solid fa-user"></i> ${escapeHtml(a.author || 'EASTCSO')}</span>
                </div>
                ${a.eventDate ? `<div class="ann-event-date"><i class="fa-solid fa-clock"></i> Event Date: ${formatDate(a.eventDate)}</div>` : ''}
            </div>
        `;
    }).join('');
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function filterAnnouncements(filter, btn) {
    currentFilter = filter;

    // Remove active class from all filter buttons
    document.querySelectorAll('.ann-filter').forEach(f => f.classList.remove('active'));

    // Add active class to clicked button
    if (btn) {
        btn.classList.add('active');
    }

    renderAnnouncements(filter);
}

// Listen for storage changes (when admin updates)
window.addEventListener('storage', function(e) {
    if (e.key === 'eastcso_announcements') {
        renderAnnouncements(currentFilter);
    }
});

// Navbar active state
document.addEventListener('DOMContentLoaded', function() {
    renderAnnouncements('all');

    const currentPage = window.location.pathname.split('/').pop();
    document.querySelectorAll('.navbar a').forEach(link => {
        if (link.getAttribute('href') === currentPage) {
            link.style.backgroundColor = 'rgba(0, 0, 0, 0.3)';
        }
    });

    // Parallax effect for hero
    window.addEventListener('scroll', function() {
        const hero = document.querySelector('.ann-hero');
        if (hero) {
            const scrolled = window.pageYOffset;
            hero.style.backgroundPositionY = (scrolled * 0.5) + 'px';
        }
    });
});
