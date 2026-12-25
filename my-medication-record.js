document.addEventListener('DOMContentLoaded', () => {
    // Sample dispensing records
    const records = [
        {
            name: 'Amoxicillin 500 mg',
            quantity: '21 capsules',
            facility: 'Health Center (B)',
            date: '2026-10-20',
            period: '1m'
        },
        {
            name: 'Amoxicillin 500 mg',
            quantity: '21 capsules',
            facility: 'Health Center (A)',
            date: '2026-10-17',
            period: '1m'
        },
        {
            name: 'Amlodipine 5 mg',
            quantity: '30 tablets',
            facility: 'Clinic (C)',
            date: '2026-10-17',
            period: '1m'
        },
        {
            name: 'Paracetamol 500 mg',
            quantity: '20 tablets',
            facility: 'Health Center (B)',
            date: '2026-09-02',
            period: '3m'
        }
    ];

    const listEl = document.getElementById('medicationsList');
    const filterEl = document.getElementById('periodFilter');
    const summaryEl = document.getElementById('receiptsSummary');

    const periods = ['3m', '1m', 'all'];
    const labels = {
        '3m': 'Last 3 months',
        '1m': 'Last month',
        'all': 'All records'
    };

    // Render filtered list and summary count
    function renderList() {
        const selected = filterEl.dataset.period || '3m';
        filterEl.textContent = labels[selected] || 'Last 3 months';

        const filtered = selected === '1m'
            ? records.filter((item) => item.period === '1m')
            : records;

        listEl.innerHTML = '';

        filtered.forEach((item) => {
            const row = document.createElement('div');
            row.className = 'med-row';
            row.innerHTML = `
                <div class="med-info">
                    <div class="med-name">${item.name}</div>
                    <div class="med-meta">${item.quantity} &middot; ${item.facility}</div>
                </div>
                <span class="date-pill">${item.date}</span>
            `;
            listEl.appendChild(row);
        });

        const lastDate = filtered.length ? filtered[0].date : '-';
        summaryEl.textContent = `${filtered.length} · ${lastDate}`;
    }

    // Cycle period filter on click
    filterEl.addEventListener('click', () => {
        const current = filterEl.dataset.period || '3m';
        const next = periods[(periods.indexOf(current) + 1) % periods.length];
        filterEl.dataset.period = next;
        renderList();
    });

    renderList();
});