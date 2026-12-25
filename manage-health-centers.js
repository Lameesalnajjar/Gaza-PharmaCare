document.addEventListener('DOMContentLoaded', () => {
    const facilitiesData = [
        {
            name: 'Govt. Hospital (A)',
            type: 'Hospital',
            governorate: 'Gaza',
            patients: 214,
            limit: 250
        },
        {
            name: 'Health Center (B)',
            type: 'Health center',
            governorate: 'Khan Younis',
            patients: 150,
            limit: 200
        },
        {
            name: 'Clinic (C)',
            type: 'Clinic',
            governorate: 'Rafah',
            patients: 60,
            limit: 60
        },
        {
            name: 'Health Center (D)',
            type: 'Health center',
            governorate: 'Middle Area',
            patients: 0,
            limit: 60
        }
    ];

    const tbody = document.getElementById('facilitiesTableBody');
    const titleEl = document.getElementById('facilitiesTitle');
    const form = document.getElementById('addFacilityForm');
    const feedback = document.getElementById('facilityFeedback');

    const hintInputs = [
        { el: document.getElementById('facilityType'), defaultVal: 'Hospital' },
        { el: document.getElementById('facilityGov'), defaultVal: 'North Gaza' },
        { el: document.getElementById('weeklyLimit'), defaultVal: '100' },
        { el: document.getElementById('alertThreshold'), defaultVal: '80%' },
        { el: document.getElementById('limitAction'), defaultVal: 'Block new patient registration' }
    ];

    function syncHintStyles() {
        hintInputs.forEach(({ el, defaultVal }) => {
            if (!el) return;
            const current = el.value.trim();
            el.classList.toggle('figma-hint', current === '' || current === defaultVal);
        });
    }

    syncHintStyles();
    hintInputs.forEach(({ el }) => {
        el?.addEventListener('input', syncHintStyles);
    });

    function getBadgeClass(type) {
        if (type === 'Hospital') return 'type-hospital';
        if (type === 'Clinic') return 'type-clinic';
        return 'type-center';
    }

    function renderFacilities() {
        tbody.innerHTML = '';
        titleEl.textContent = `Registered facilities (${facilitiesData.length})`;

        facilitiesData.forEach((item) => {
            const percent = item.limit > 0 ? Math.min(100, Math.round((item.patients / item.limit) * 100)) : 0;
            const isFull = item.patients >= item.limit && item.limit > 0;
            const fillClass = isFull ? 'fill-red' : 'fill-teal';

            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td class="facility-name">${item.name}</td>
                <td><span class="type-badge ${getBadgeClass(item.type)}">${item.type}</span></td>
                <td>${item.governorate}</td>
                <td class="usage-cell">
                    <div class="usage-text">${item.patients} / ${item.limit}</div>
                    <div class="progress-track">
                        <div class="progress-fill ${fillClass}" style="width: ${percent}%;"></div>
                    </div>
                </td>
            `;
            tbody.appendChild(tr);
        });
    }

    renderFacilities();

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('facilityName').value.trim();
        const type = document.getElementById('facilityType').value.trim() || 'Hospital';
        const governorate = document.getElementById('facilityGov').value.trim() || 'North Gaza';
        const limit = Number(document.getElementById('weeklyLimit').value) || 100;

        if (!name) return;

        facilitiesData.push({
            name,
            type,
            governorate,
            patients: 0,
            limit
        });

        renderFacilities();
        feedback.textContent = `Facility "${name}" added with weekly limit ${limit}.`;
        feedback.hidden = false;

        form.reset();
        document.getElementById('facilityType').value = 'Hospital';
        document.getElementById('facilityGov').value = 'North Gaza';
        document.getElementById('weeklyLimit').value = '100';
        document.getElementById('alertThreshold').value = '80%';
        document.getElementById('limitAction').value = 'Block new patient registration';
        syncHintStyles();
    });
});