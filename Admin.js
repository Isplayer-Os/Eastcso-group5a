// Admin Page JavaScript - Login + Dashboard Combined

// ==================== AUTH ====================
const VALID_USERNAME = 'admin';
const VALID_PASSWORD = 'admin123';

function checkAuth() {
    const session = localStorage.getItem('eastcso_admin_session') || sessionStorage.getItem('eastcso_admin_session');
    if (session) {
        const data = JSON.parse(session);
        if (data.loggedIn) {
            showDashboard();
            return true;
        }
    }
    showLogin();
    return false;
}

function showLogin() {
    document.getElementById('login-view').style.display = 'flex';
    document.getElementById('login-section').style.display = 'flex';
    document.getElementById('dashboard-view').style.display = 'none';
    document.getElementById('dashboard-section').style.display = 'none';
}

function showDashboard() {
    document.getElementById('login-view').style.display = 'none';
    document.getElementById('login-section').style.display = 'none';
    document.getElementById('dashboard-view').style.display = 'flex';
    document.getElementById('dashboard-section').style.display = 'block';

    document.getElementById('ann-date').value = new Date().toISOString().split('T')[0];
    updateStats();
    renderAdminList();
}

function handleLogin(e) {
    e.preventDefault();

    const username = document.getElementById('login-username').value.trim();
    const password = document.getElementById('login-password').value;
    const rememberMe = document.getElementById('remember-me').checked;

    const btn = document.getElementById('login-btn');
    const originalText = btn.innerHTML;
    btn.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i> Signing in...';
    btn.disabled = true;

    setTimeout(() => {
        if (username === VALID_USERNAME && password === VALID_PASSWORD) {
            const session = {
                username: username,
                loggedIn: true,
                loginTime: new Date().toISOString()
            };

            if (rememberMe) {
                localStorage.setItem('eastcso_admin_session', JSON.stringify(session));
            } else {
                sessionStorage.setItem('eastcso_admin_session', JSON.stringify(session));
            }

            btn.innerHTML = '<i class="fa-solid fa-check"></i> Success!';
            btn.style.background = '#2ecc71';

            setTimeout(() => {
                showDashboard();
                btn.innerHTML = originalText;
                btn.style.background = '';
                btn.disabled = false;
                document.getElementById('login-form').reset();
            }, 800);
        } else {
            btn.innerHTML = originalText;
            btn.disabled = false;
            showError('Invalid username or password. Please try again.');
        }
    }, 1000);
}

function logout() {
    localStorage.removeItem('eastcso_admin_session');
    sessionStorage.removeItem('eastcso_admin_session');
    showLogin();
    showToast('Logged out successfully.', 'info');
}

function togglePassword() {
    const input = document.getElementById('login-password');
    const icon = document.getElementById('eye-icon');

    if (input.type === 'password') {
        input.type = 'text';
        icon.classList.remove('fa-eye');
        icon.classList.add('fa-eye-slash');
    } else {
        input.type = 'password';
        icon.classList.remove('fa-eye-slash');
        icon.classList.add('fa-eye');
    }
}

function showError(msg) {
    const existing = document.querySelector('.login-error');
    if (existing) existing.remove();

    const errorDiv = document.createElement('div');
    errorDiv.className = 'login-error';
    errorDiv.innerHTML = '<i class="fa-solid fa-circle-xmark"></i> <span>' + msg + '</span>';
    document.body.appendChild(errorDiv);

    setTimeout(() => errorDiv.remove(), 4000);
}

function showForgotModal() {
    document.getElementById('forgot-modal').classList.add('show');
    document.body.style.overflow = 'hidden';
}

function closeForgotModal() {
    document.getElementById('forgot-modal').classList.remove('show');
    document.body.style.overflow = 'auto';
}

// ==================== DATA ====================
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
    general: { label: 'General', icon: 'fa-bullhorn', iconClass: 'icon-general' },
    urgent: { label: 'Urgent', icon: 'fa-triangle-exclamation', iconClass: 'icon-urgent' },
    event: { label: 'Event', icon: 'fa-calendar-day', iconClass: 'icon-event' },
    academic: { label: 'Academic', icon: 'fa-graduation-cap', iconClass: 'icon-academic' }
};

let nextId = 6;
let deleteTargetId = null;

function getAnnouncements() {
    const stored = localStorage.getItem('eastcso_announcements');
    if (stored) {
        const data = JSON.parse(stored);
        const maxId = Math.max(...data.map(a => a.id), 0);
        nextId = maxId + 1;
        return data;
    }
    localStorage.setItem('eastcso_announcements', JSON.stringify(defaultAnnouncements));
    nextId = 6;
    return defaultAnnouncements;
}

function saveAnnouncements(data) {
    localStorage.setItem('eastcso_announcements', JSON.stringify(data));
    window.dispatchEvent(new StorageEvent('storage', {
        key: 'eastcso_announcements',
        newValue: JSON.stringify(data)
    }));
}

// ==================== STATS ====================
function updateStats() {
    const announcements = getAnnouncements();
    document.getElementById('stat-total').textContent = announcements.length;
    document.getElementById('stat-pinned').textContent = announcements.filter(a => a.pinned).length;
    document.getElementById('stat-urgent').textContent = announcements.filter(a => a.category === 'urgent').length;
    document.getElementById('stat-events').textContent = announcements.filter(a => a.category === 'event').length;
}

// ==================== RENDER LIST ====================
function formatDate(dateStr) {
    if (!dateStr) return '';
    const d = new Date(dateStr);
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function renderAdminList() {
    const list = document.getElementById('admin-list');
    const search = document.getElementById('admin-search').value.toLowerCase();
    let announcements = getAnnouncements();

    if (search) {
        announcements = announcements.filter(a =>
            a.title.toLowerCase().includes(search) ||
            a.content.toLowerCase().includes(search) ||
            (a.author && a.author.toLowerCase().includes(search))
        );
    }

    announcements.sort((a, b) => new Date(b.date) - new Date(a.date));

    if (announcements.length === 0) {
        list.innerHTML = '<div class="empty-state"><i class="fa-solid fa-inbox"></i><p>No announcements found.</p></div>';
        return;
    }

    list.innerHTML = announcements.map(a => {
        const cat = categoryConfig[a.category] || categoryConfig.general;
        return `
            <div class="ann-list-item">
                <div class="list-icon ${cat.iconClass}">
                    <i class="fa-solid ${cat.icon}"></i>
                </div>
                <div class="ann-list-content">
                    <h4>
                        ${escapeHtml(a.title)}
                        ${a.pinned ? '<span class="pinned-tag"><i class="fa-solid fa-thumbtack"></i> Pinned</span>' : ''}
                    </h4>
                    <p>${escapeHtml(a.content)}</p>
                    <div class="ann-list-meta">
                        <span><i class="fa-solid fa-tag"></i> ${cat.label}</span>
                        <span><i class="fa-solid fa-calendar"></i> ${formatDate(a.date)}</span>
                        <span><i class="fa-solid fa-user"></i> ${escapeHtml(a.author || 'EASTCSO')}</span>
                        ${a.eventDate ? '<span><i class="fa-solid fa-clock"></i> Event: ' + formatDate(a.eventDate) + '</span>' : ''}
                    </div>
                </div>
                <div class="ann-actions">
                    <button class="btn-edit" onclick="editAnnouncement(${a.id})">
                        <i class="fa-solid fa-pen"></i> Edit
                    </button>
                    <button class="btn-delete" onclick="promptDelete(${a.id})">
                        <i class="fa-solid fa-trash"></i> Delete
                    </button>
                </div>
            </div>
        `;
    }).join('');
}

// ==================== FORM HANDLING ====================
function handleSubmit(e) {
    e.preventDefault();

    const editId = document.getElementById('edit-id').value;
    const title = document.getElementById('ann-title').value.trim();
    const content = document.getElementById('ann-content').value.trim();
    const category = document.getElementById('ann-category').value;
    const date = document.getElementById('ann-date').value;
    const author = document.getElementById('ann-author').value.trim();
    const eventDate = document.getElementById('ann-event-date').value;
    const pinned = document.getElementById('ann-pinned').checked;

    if (!title || !content || !date) {
        showToast('Please fill in all required fields.', 'error');
        return;
    }

    let announcements = getAnnouncements();

    if (editId) {
        const idx = announcements.findIndex(a => a.id == editId);
        if (idx !== -1) {
            announcements[idx] = {
                ...announcements[idx],
                title, content, category, date, author, eventDate, pinned
            };
            showToast('Announcement updated successfully!', 'success');
        }
    } else {
        announcements.push({
            id: nextId++,
            title, content, category, date, author, eventDate, pinned
        });
        showToast('Announcement published successfully!', 'success');
    }

    saveAnnouncements(announcements);
    resetForm();
    renderAdminList();
    updateStats();
}

function editAnnouncement(id) {
    const announcements = getAnnouncements();
    const a = announcements.find(x => x.id === id);
    if (!a) return;

    document.getElementById('edit-id').value = a.id;
    document.getElementById('ann-title').value = a.title;
    document.getElementById('ann-content').value = a.content;
    document.getElementById('ann-category').value = a.category;
    document.getElementById('ann-date').value = a.date;
    document.getElementById('ann-author').value = a.author || '';
    document.getElementById('ann-event-date').value = a.eventDate || '';
    document.getElementById('ann-pinned').checked = a.pinned;

    document.getElementById('form-title').innerHTML = '<i class="fa-solid fa-pen-to-square"></i> Edit Announcement';
    document.getElementById('submit-btn').innerHTML = '<i class="fa-solid fa-floppy-disk"></i> Update Announcement';
    document.getElementById('cancel-btn').style.display = 'flex';

    document.querySelector('.form-panel').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function resetForm() {
    document.getElementById('ann-form').reset();
    document.getElementById('edit-id').value = '';
    document.getElementById('ann-date').value = new Date().toISOString().split('T')[0];
    document.getElementById('form-title').innerHTML = '<i class="fa-solid fa-pen-to-square"></i> Add New Announcement';
    document.getElementById('submit-btn').innerHTML = '<i class="fa-solid fa-paper-plane"></i> Publish Announcement';
    document.getElementById('cancel-btn').style.display = 'none';
}

// ==================== DELETE ====================
function promptDelete(id) {
    deleteTargetId = id;
    var modal = document.getElementById('delete-modal');
    modal.classList.add('show');
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
}

function closeDeleteModal() {
    var modal = document.getElementById('delete-modal');
    modal.classList.remove('show');
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
    deleteTargetId = null;
}

function confirmDelete() {
    if (!deleteTargetId) {
        closeDeleteModal();
        return;
    }

    var announcements = getAnnouncements();
    var originalLength = announcements.length;
    announcements = announcements.filter(function(a) {
        return a.id !== deleteTargetId;
    });

    if (announcements.length < originalLength) {
        saveAnnouncements(announcements);
        renderAdminList();
        updateStats();
        showToast('Announcement deleted successfully.', 'info');
    } else {
        showToast('Could not find announcement to delete.', 'error');
    }

    closeDeleteModal();
}

// ==================== TOAST ====================
function showToast(message, type) {
    const existing = document.querySelector('.toast');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = 'toast ' + type;
    var icon = 'fa-circle-info';
    if (type === 'success') icon = 'fa-check-circle';
    if (type === 'error') icon = 'fa-circle-xmark';

    toast.innerHTML = '<i class="fa-solid ' + icon + '"></i> ' + message;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
}

// ==================== INIT ====================
document.addEventListener('DOMContentLoaded', function() {
    checkAuth();

    // Navbar active state
    var currentPage = window.location.pathname.split('/').pop();
    document.querySelectorAll('.navbar a').forEach(function(link) {
        if (link.getAttribute('href') === currentPage) {
            link.style.backgroundColor = 'rgba(0, 0, 0, 0.3)';
        }
    });

    // Modal outside clicks
    document.getElementById('delete-modal').addEventListener('click', function(e) {
        if (e.target === this) closeDeleteModal();
    });
    document.getElementById('forgot-modal').addEventListener('click', function(e) {
        if (e.target === this) closeForgotModal();
    });

    // Escape key
    window.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeDeleteModal();
            closeForgotModal();
        }
    });
});
