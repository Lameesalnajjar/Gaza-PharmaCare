document.addEventListener('DOMContentLoaded', () => {
    const usersData = [
        {
            name: 'Dispensing Staff',
            facility: 'Health Center (B)',
            role: 'Dispense & view records',
            status: 'Active'
        },
        {
            name: 'Pharmacist (A)',
            facility: 'Govt. Hospital (A)',
            role: 'Dispense & view records',
            status: 'Active'
        },
        {
            name: 'Authorized reviewer',
            facility: 'Clinic (C)',
            role: 'View records only',
            status: 'Active'
        },
        {
            name: 'System admin',
            facility: 'Central administration',
            role: 'Full administration',
            status: 'Active'
        }
    ];

    const matrixData = [
        {
            fn: 'Manage users, facilities and medications',
            admin: 'Yes',
            dispense: 'No',
            viewOnly: 'No',
            patient: 'No'
        },
        {
            fn: 'Record a dispensing operation',
            admin: 'No',
            dispense: 'Yes',
            viewOnly: 'No',
            patient: 'No'
        },
        {
            fn: 'View any patient\'s record',
            admin: 'Yes',
            dispense: 'Yes',
            viewOnly: 'Yes',
            patient: 'No'
        },
        {
            fn: 'View own record',
            admin: 'Yes',
            dispense: 'Yes',
            viewOnly: 'Yes',
            patient: 'Yes'
        }
    ];

    const tabInfo = {
        facilities: {
            title: 'Health facilities administration',
            desc: 'Configure participating hospitals, health centers, clinics, and weekly patient limits.',
            href: 'manage-health-centers.html',
            label: 'Go to Manage Health Centers'
        },
        medications: {
            title: 'Medications catalog administration',
            desc: 'Review approved medications, add new items, and manage dispensing availability.',
            href: 'manage-medications.html',
            label: 'Go to Manage Medications'
        },
        patients: {
            title: 'Patient records access',
            desc: 'Search patients and inspect dispensing history across health facilities.',
            href: 'patient-search.html',
            label: 'Go to Patient Search'
        }
    };

    const usersTbody = document.getElementById('usersTableBody');
    const matrixTbody = document.getElementById('matrixTableBody');
    const addUserBtn = document.getElementById('addUserBtn');
    const addUserPanel = document.getElementById('addUserPanel');
    const addUserForm = document.getElementById('addUserForm');
    const cancelUserBtn = document.getElementById('cancelUserBtn');

    const secTabs = document.querySelectorAll('.sec-tab');
    const usersSection = document.getElementById('usersSection');
    const otherTabSection = document.getElementById('otherTabSection');

    function renderUsers() {
        usersTbody.innerHTML = '';
        usersData.forEach((user, idx) => {
            const roleClass = user.role === 'Dispense & view records'
                ? 'role-dispense'
                : user.role === 'View records only'
                    ? 'role-view'
                    : 'role-admin';

            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td class="user-name">${user.name}</td>
                <td>${user.facility}</td>
                <td><span class="role-pill ${roleClass}">${user.role}</span></td>
                <td><span class="status-active">${user.status}</span></td>
                <td><button type="button" class="edit-link" data-idx="${idx}">Edit</button></td>
            `;
            usersTbody.appendChild(tr);
        });

        usersTbody.querySelectorAll('.edit-link').forEach((btn) => {
            btn.addEventListener('click', () => {
                const i = Number(btn.dataset.idx);
                const roles = ['Dispense & view records', 'View records only', 'Full administration'];
                const nextIdx = (roles.indexOf(usersData[i].role) + 1) % roles.length;
                usersData[i].role = roles[nextIdx];
                renderUsers();
            });
        });
    }

    function renderMatrix() {
        matrixTbody.innerHTML = '';
        matrixData.forEach((row) => {
            const tr = document.createElement('tr');
            const cols = [row.admin, row.dispense, row.viewOnly, row.patient].map((val) => {
                const cls = val === 'Yes' ? 'yes-cell' : 'no-cell';
                return `<td class="${cls}">${val}</td>`;
            }).join('');

            tr.innerHTML = `<td>${row.fn}</td>${cols}`;
            matrixTbody.appendChild(tr);
        });
    }

    renderUsers();
    renderMatrix();

    addUserBtn.addEventListener('click', () => {
        addUserPanel.hidden = !addUserPanel.hidden;
    });

    cancelUserBtn.addEventListener('click', () => {
        addUserPanel.hidden = true;
        addUserForm.reset();
    });

    addUserForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('newUserName').value.trim();
        const facility = document.getElementById('newUserFacility').value.trim();
        const role = document.getElementById('newUserRole').value;
        if (!name || !facility) return;

        usersData.push({ name, facility, role, status: 'Active' });
        renderUsers();
        addUserForm.reset();
        addUserPanel.hidden = true;
    });

    secTabs.forEach((tab) => {
        tab.addEventListener('click', () => {
            secTabs.forEach((t) => t.classList.remove('active'));
            tab.classList.add('active');

            const key = tab.dataset.tab;
            if (key === 'users') {
                usersSection.hidden = false;
                otherTabSection.hidden = true;
            } else {
                usersSection.hidden = true;
                otherTabSection.hidden = false;
                const info = tabInfo[key];
                document.getElementById('otherTabTitle').textContent = info.title;
                document.getElementById('otherTabDesc').textContent = info.desc;
                const link = document.getElementById('otherTabLink');
                link.href = info.href;
                link.textContent = info.label;
            }
        });
    });
});