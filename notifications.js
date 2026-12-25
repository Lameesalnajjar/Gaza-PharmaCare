document.addEventListener('DOMContentLoaded', () => {
    const notificationsData = [
        {
            id: 1,
            category: 'duplicate',
            unread: true,
            title: 'Duplicate dispensing alert',
            description: 'Amoxicillin 500 mg dispensed to Mohammed Ahmed Al-Agha from Health Center (B), 3 days after being dispensed by Govt. Hospital (A).',
            time: 'Today 13:20',
            linkText: 'View patient record',
            href: 'patient-search.html'
        },
        {
            id: 2,
            category: 'duplicate',
            unread: true,
            title: 'Duplicate dispensing alert',
            description: 'Patient Amna Khaled received Metformin 850 mg from Clinic (C) 5 days ago.',
            time: 'Today 11:05',
            linkText: 'View patient record',
            href: 'patient-search.html'
        },
        {
            id: 3,
            category: 'dispensing',
            unread: true,
            title: 'Dispensing operation recorded',
            description: 'Operation DSP-000122 was recorded successfully under Govt. Hospital (A).',
            time: 'Today 10:40',
            linkText: 'View details',
            href: 'previous-dispensing.html'
        },
        {
            id: 4,
            category: 'system',
            unread: false,
            title: 'New medication added',
            description: 'The system admin added "Salbutamol inhaler" to the medication list.',
            time: 'Yesterday 16:12',
            linkText: 'View medications',
            href: 'manage-medications.html'
        },
        {
            id: 5,
            category: 'system',
            unread: false,
            title: 'Permissions updated',
            description: 'The permissions of user "Authorized reviewer" were changed to view-only.',
            time: '2026-10-18 14:20',
            linkText: 'Administration & Permissions',
            href: 'admin-permissions.html'
        }
    ];

    let activeFilter = 'all';

    const listEl = document.getElementById('notificationsList');
    const tabBtns = document.querySelectorAll('.tab-btn');
    const markAllBtn = document.getElementById('markAllReadBtn');

    function renderNotifications() {
        const filtered = activeFilter === 'all'
            ? notificationsData
            : notificationsData.filter((n) => n.category === activeFilter);

        listEl.innerHTML = '';

        if (!filtered.length) {
            listEl.innerHTML = '<div class="notif-item"><p class="notif-desc">No notifications in this category.</p></div>';
            return;
        }

        filtered.forEach((item) => {
            const div = document.createElement('div');
            div.className = `notif-item ${item.unread ? 'unread' : ''}`;
            div.innerHTML = `
                <div class="notif-title">${item.title}</div>
                <div class="notif-desc">${item.description}</div>
                <div class="notif-meta">
                    <span>${item.time}</span>
                    <a href="${item.href}" class="notif-link">${item.linkText}</a>
                </div>
            `;
            div.addEventListener('click', (e) => {
                if (e.target.closest('a')) return;
                item.unread = false;
                div.classList.remove('unread');
            });
            listEl.appendChild(div);
        });
    }

    tabBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
            tabBtns.forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');
            activeFilter = btn.dataset.filter;
            renderNotifications();
        });
    });

    markAllBtn.addEventListener('click', () => {
        notificationsData.forEach((n) => {
            n.unread = false;
        });
        renderNotifications();
    });

    renderNotifications();
});