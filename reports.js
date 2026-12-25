document.addEventListener('DOMContentLoaded', () => {
    const breakdownData = [
        { facility: 'Govt. Hospital (A)', ops: 214, patients: 158, items: 19, duplicates: 4 },
        { facility: 'Health Center (B)', ops: 150, patients: 112, items: 15, duplicates: 3 },
        { facility: 'Clinic (C)', ops: 90, patients: 71, items: 11, duplicates: 2 },
        { facility: 'Health Center (D)', ops: 32, patients: 27, items: 8, duplicates: 0 }
    ];

    const topMedsData = [
        { name: 'Amoxicillin', count: 98 },
        { name: 'Paracetamol', count: 79 },
        { name: 'Metformin', count: 61 },
        { name: 'Amlodipine', count: 50 },
        { name: 'Salbutamol', count: 30 }
    ];

    const facilityBarsEl = document.getElementById('facilityBars');
    const topMedsBarsEl = document.getElementById('topMedsBars');
    const tbody = document.getElementById('breakdownTableBody');
    const form = document.getElementById('reportFilterForm');
    const exportPdfBtn = document.getElementById('exportPdfBtn');
    const exportExcelBtn = document.getElementById('exportExcelBtn');

    const kpiOps = document.getElementById('kpiOps');
    const kpiPatients = document.getElementById('kpiPatients');
    const kpiItems = document.getElementById('kpiItems');
    const kpiDuplicates = document.getElementById('kpiDuplicates');

    function escapeHtml(value) {
        return String(value)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }

    function renderBars(container, items) {
        container.innerHTML = '';
        const maxVal = Math.max(...items.map((i) => i.count), 1);

        items.forEach((item) => {
            const pct = Math.round((item.count / maxVal) * 100);
            const row = document.createElement('div');
            row.className = 'bar-row';
            row.innerHTML = `
                <span class="bar-label">${escapeHtml(item.name)}</span>
                <div class="bar-track">
                    <div class="bar-fill" style="width: ${pct}%;"></div>
                </div>
                <span class="bar-val">${item.count}</span>
            `;
            container.appendChild(row);
        });
    }

    function renderReport(rows, isAll) {
        tbody.innerHTML = '';

        rows.forEach((r) => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td class="facility-col">${escapeHtml(r.facility)}</td>
                <td>${r.ops}</td>
                <td>${r.patients}</td>
                <td>${r.items}</td>
                <td>${r.duplicates}</td>
            `;
            tbody.appendChild(tr);
        });

        if (isAll) {
            kpiOps.textContent = '486';
            kpiPatients.textContent = '312';
            kpiItems.textContent = '24';
            kpiDuplicates.textContent = '9';
        } else {
            const sumOps = rows.reduce((s, r) => s + r.ops, 0);
            const sumPatients = rows.reduce((s, r) => s + r.patients, 0);
            const sumItems = rows.reduce((s, r) => s + r.items, 0);
            const sumDups = rows.reduce((s, r) => s + r.duplicates, 0);

            kpiOps.textContent = String(sumOps);
            kpiPatients.textContent = String(sumPatients);
            kpiItems.textContent = String(sumItems);
            kpiDuplicates.textContent = String(sumDups);
        }

        renderBars(
            facilityBarsEl,
            rows.map((r) => ({ name: r.facility, count: r.ops }))
        );
    }

    function getActiveFilterMeta() {
        const reportTypeEl = document.getElementById('reportType');
        const fromDateEl = document.getElementById('fromDate');
        const toDateEl = document.getElementById('toDate');
        const facilityEl = document.getElementById('facilityFilter');

        return {
            reportType: (reportTypeEl?.value || reportTypeEl?.placeholder || 'Dispensing summary').trim(),
            fromDate: (fromDateEl?.value || fromDateEl?.placeholder || '2026-10-01').trim(),
            toDate: (toDateEl?.value || toDateEl?.placeholder || '2026-10-20').trim(),
            facility: (facilityEl?.value || facilityEl?.placeholder || 'All facilities').trim()
        };
    }

    function getVisibleBreakdownRows() {
        const rows = [];
        tbody.querySelectorAll('tr').forEach((tr) => {
            const cells = Array.from(tr.querySelectorAll('td')).map((td) => td.textContent.trim());
            if (cells.length >= 5) {
                rows.push({
                    facility: cells[0],
                    ops: cells[1],
                    patients: cells[2],
                    items: cells[3],
                    duplicates: cells[4]
                });
            }
        });
        return rows.length ? rows : breakdownData;
    }

    renderBars(topMedsBarsEl, topMedsData);
    renderReport(breakdownData, true);

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const facilityInput = document.getElementById('facilityFilter');
        const selected = (facilityInput.value || facilityInput.placeholder || '').trim();

        if (!selected || selected.toLowerCase() === 'all facilities' || selected === 'all') {
            renderReport(breakdownData, true);
        } else {
            const filtered = breakdownData.filter(
                (r) => r.facility.toLowerCase() === selected.toLowerCase()
            );
            renderReport(filtered.length ? filtered : breakdownData, !filtered.length);
        }
    });

    exportPdfBtn.addEventListener('click', () => {
        exportExcelBtn.classList.remove('active');
        exportPdfBtn.classList.add('active');

        const meta = getActiveFilterMeta();
        const rows = getVisibleBreakdownRows();

        const printWin = window.open('', '_blank', 'width=900,height=700');
        if (!printWin) {
            window.print();
            return;
        }

        const rowsHtml = rows.map((r) => `
            <tr>
                <td>${escapeHtml(r.facility)}</td>
                <td>${escapeHtml(r.ops)}</td>
                <td>${escapeHtml(r.patients)}</td>
                <td>${escapeHtml(r.items)}</td>
                <td>${escapeHtml(r.duplicates)}</td>
            </tr>
        `).join('');

        printWin.document.write(`
            <!DOCTYPE html>
            <html lang="en">
            <head>
                <meta charset="UTF-8">
                <title>Reports - PDF Export</title>
                <style>
                    body { font-family: Inter, Arial, sans-serif; color: #111827; padding: 28px; }
                    h1 { font-size: 22px; margin: 0 0 6px; color: #0c4f46; }
                    .meta { font-size: 12px; color: #4b5563; margin-bottom: 18px; }
                    .kpis { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; margin-bottom: 20px; }
                    .kpi { border: 1px solid #d1d5db; border-radius: 6px; padding: 12px; }
                    .kpi-label { font-size: 11px; color: #4b5563; display: block; margin-bottom: 4px; }
                    .kpi-val { font-size: 20px; font-weight: 700; }
                    table { width: 100%; border-collapse: collapse; font-size: 12px; }
                    th, td { border-bottom: 1px solid #d1d5db; padding: 9px 8px; text-align: left; }
                    th { background: #f3f4f6; font-weight: 600; }
                    @media print { body { padding: 0; } }
                </style>
            </head>
            <body>
                <h1>Unified Medication Registry — Reports</h1>
                <div class="meta">
                    Report type: <strong>${escapeHtml(meta.reportType)}</strong> |
                    Period: <strong>${escapeHtml(meta.fromDate)}</strong> to <strong>${escapeHtml(meta.toDate)}</strong> |
                    Facility: <strong>${escapeHtml(meta.facility)}</strong>
                </div>
                <div class="kpis">
                    <div class="kpi"><span class="kpi-label">Total dispensing operations</span><span class="kpi-val">${escapeHtml(kpiOps.textContent)}</span></div>
                    <div class="kpi"><span class="kpi-label">Beneficiary patients</span><span class="kpi-val">${escapeHtml(kpiPatients.textContent)}</span></div>
                    <div class="kpi"><span class="kpi-label">Items dispensed</span><span class="kpi-val">${escapeHtml(kpiItems.textContent)}</span></div>
                    <div class="kpi"><span class="kpi-label">Possible duplicates</span><span class="kpi-val">${escapeHtml(kpiDuplicates.textContent)}</span></div>
                </div>
                <table>
                    <thead>
                        <tr>
                            <th>Facility</th>
                            <th>Dispensing ops</th>
                            <th>Patients</th>
                            <th>Items</th>
                            <th>Duplicates</th>
                        </tr>
                    </thead>
                    <tbody>${rowsHtml}</tbody>
                </table>
            </body>
            </html>
        `);
        printWin.document.close();
        printWin.focus();
        printWin.onload = () => {
            printWin.print();
        };
    });

    exportExcelBtn.addEventListener('click', () => {
        exportPdfBtn.classList.remove('active');
        exportExcelBtn.classList.add('active');

        const meta = getActiveFilterMeta();
        const rows = getVisibleBreakdownRows();

        const tableRows = rows.map((r) => `
            <tr>
                <td>${escapeHtml(r.facility)}</td>
                <td>${escapeHtml(r.ops)}</td>
                <td>${escapeHtml(r.patients)}</td>
                <td>${escapeHtml(r.items)}</td>
                <td>${escapeHtml(r.duplicates)}</td>
            </tr>
        `).join('');

        const xlsHtml = `
            <html xmlns:o="urn:schemas-microsoft-com:office:office"
                  xmlns:x="urn:schemas-microsoft-com:office:excel"
                  xmlns="http://www.w3.org/TR/REC-html40">
            <head>
                <meta charset="UTF-8">
                <style>
                    table { border-collapse: collapse; font-family: Arial, sans-serif; }
                    th, td { border: 1px solid #cbd5e1; padding: 6px 10px; }
                    th { background-color: #0c4f46; color: #ffffff; font-weight: bold; }
                </style>
            </head>
            <body>
                <table>
                    <tr><td colspan="5"><strong>Report type:</strong> ${escapeHtml(meta.reportType)} | <strong>Period:</strong> ${escapeHtml(meta.fromDate)} - ${escapeHtml(meta.toDate)} | <strong>Facility:</strong> ${escapeHtml(meta.facility)}</td></tr>
                    <tr>
                        <th>Facility</th>
                        <th>Dispensing ops</th>
                        <th>Patients</th>
                        <th>Items</th>
                        <th>Duplicates</th>
                    </tr>
                    ${tableRows}
                </table>
            </body>
            </html>
        `;

        const blob = new Blob(['\ufeff', xlsHtml], {
            type: 'application/vnd.ms-excel;charset=utf-8;'
        });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `reports-${meta.fromDate}-to-${meta.toDate}.xls`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        URL.revokeObjectURL(url);
    });
});