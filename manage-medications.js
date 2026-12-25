document.addEventListener('DOMContentLoaded', () => {
    const medsData = [
        {
            name: 'Amoxicillin',
            scientificName: 'Amoxicillin',
            form: 'Capsules',
            strength: '500 mg',
            category: 'Antibiotics',
            status: 'Available'
        },
        {
            name: 'Metformin',
            scientificName: 'Metformin',
            form: 'Tablets',
            strength: '850 mg',
            category: 'Diabetes medications',
            status: 'Available'
        },
        {
            name: 'Amlodipine',
            scientificName: 'Amlodipine',
            form: 'Tablets',
            strength: '5 mg',
            category: 'Blood pressure medications',
            status: 'Available'
        },
        {
            name: 'Paracetamol',
            scientificName: 'Paracetamol',
            form: 'Tablets',
            strength: '500 mg',
            category: 'Pain relievers',
            status: 'Available'
        },
        {
            name: 'Salbutamol',
            scientificName: 'Salbutamol',
            form: 'Inhaler',
            strength: '100 mcg',
            category: 'Respiratory medications',
            status: 'Available'
        },
        {
            name: 'Ibuprofen',
            scientificName: 'Ibuprofen',
            form: 'Syrup',
            strength: '100 mg / 5 ml',
            category: 'Pain relievers',
            status: 'Suspended'
        }
    ];

    const tbody = document.getElementById('medicationsTableBody');
    const countTitle = document.getElementById('medsCountTitle');
    const form = document.getElementById('medFilterForm');

    function renderRows(list) {
        tbody.innerHTML = '';
        countTitle.textContent = `Medications (${list.length})`;

        if (!list.length) {
            tbody.innerHTML = '<tr><td colspan="7">No matching medications found.</td></tr>';
            return;
        }

        list.forEach((med) => {
            const isAvailable = med.status === 'Available';
            const badgeClass = isAvailable ? 'badge-available' : 'badge-suspended';

            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td class="med-name">${med.name}</td>
                <td>${med.scientificName}</td>
                <td>${med.form}</td>
                <td>${med.strength}</td>
                <td>${med.category}</td>
                <td><span class="badge ${badgeClass}">${med.status}</span></td>
                <td><a href="add-medication.html" class="edit-link">Edit</a></td>
            `;
            tbody.appendChild(tr);
        });
    }

    renderRows(medsData);

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const q = document.getElementById('searchName').value.trim().toLowerCase();
        const cat = document.getElementById('filterCategory').value.trim().toLowerCase();
        const st = document.getElementById('filterStatus').value.trim().toLowerCase();

        const filtered = medsData.filter((med) => {
            const matchesName =
                !q ||
                med.name.toLowerCase().includes(q) ||
                med.scientificName.toLowerCase().includes(q);
            const matchesCat = !cat || cat === 'all' || med.category.toLowerCase().includes(cat);
            const matchesStatus = !st || st === 'all' || med.status.toLowerCase() === st;
            return matchesName && matchesCat && matchesStatus;
        });

        renderRows(filtered);
    });
});