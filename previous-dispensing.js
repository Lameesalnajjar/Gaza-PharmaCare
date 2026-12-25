document.addEventListener('DOMContentLoaded', function () {
    // تهريب النصوص قبل إدراجها في ملف التصدير
    function escapeHtml(value) {
        return String(value)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }

    // فلترة الجدول حسب البحث والتاريخ والدواء والمنشأة
    var filterForm = document.getElementById('dispensingFilterForm');
    if (filterForm) {
        filterForm.addEventListener('submit', function (e) {
            e.preventDefault();

            var searchVal = document.getElementById('searchInput').value.trim().toLowerCase();
            var fromDateVal = document.getElementById('fromDate').value.trim();
            var toDateVal = document.getElementById('toDate').value.trim();
            var medInput = document.getElementById('medicationFilter').value.trim().toLowerCase();
            var facInput = document.getElementById('facilityFilter').value.trim().toLowerCase();

            var medVal = (medInput === 'all medications') ? '' : medInput;
            var facVal = (facInput === 'all facilities') ? '' : facInput;

            var rows = document.querySelectorAll('#operationsTable tbody tr');

            rows.forEach(function (row) {
                var rowText = row.textContent.toLowerCase();
                var dateText = row.cells[1].textContent.trim();
                var medText = row.cells[3].textContent.toLowerCase();
                var facilityText = row.cells[5].textContent.toLowerCase();

                var matchesSearch = !searchVal || rowText.includes(searchVal);
                var matchesFrom = !fromDateVal || dateText >= fromDateVal;
                var matchesTo = !toDateVal || dateText <= toDateVal;
                var matchesMed = !medVal || medText.includes(medVal);
                var matchesFacility = !facVal || facilityText.includes(facVal);

                row.style.display = (matchesSearch && matchesFrom && matchesTo && matchesMed && matchesFacility)
                    ? ''
                    : 'none';
            });
        });
    }

    // تصدير الصفوف الظاهرة إلى ملف Excel (.xls)
    var exportBtn = document.getElementById('exportExcelBtn');
    if (exportBtn) {
        exportBtn.addEventListener('click', function () {
            var rows = Array.from(document.querySelectorAll('#operationsTable tbody tr'))
                .filter(function (tr) { return tr.style.display !== 'none'; });

            var htmlRows = rows.map(function (tr) {
                var cells = Array.from(tr.querySelectorAll('td')).slice(0, 6);
                return '<tr>' + cells.map(function (td) {
                    return '<td>' + escapeHtml(td.textContent.trim()) + '</td>';
                }).join('') + '</tr>';
            }).join('');

            var xlsContent = [
                '<html xmlns:o="urn:schemas-microsoft-com:office:office"',
                ' xmlns:x="urn:schemas-microsoft-com:office:excel"',
                ' xmlns="http://www.w3.org/TR/REC-html40">',
                '<head><meta charset="UTF-8"><style>',
                'table { border-collapse: collapse; font-family: Arial, sans-serif; }',
                'th, td { border: 1px solid #cbd5e1; padding: 6px 10px; }',
                'th { background-color: #0c4f46; color: #ffffff; font-weight: bold; }',
                '</style></head><body><table>',
                '<tr><th>Operation no</th><th>Date</th><th>Patient</th><th>Medication</th><th>Qty</th><th>Facility</th></tr>',
                htmlRows,
                '</table></body></html>'
            ].join('');

            var blob = new Blob(['\ufeff', xlsContent], {
                type: 'application/vnd.ms-excel;charset=utf-8;'
            });
            var url = URL.createObjectURL(blob);
            var link = document.createElement('a');
            link.href = url;
            link.download = 'previous-dispensing-operations.xls';
            document.body.appendChild(link);
            link.click();
            link.remove();
            URL.revokeObjectURL(url);
        });
    }

    // أزرار الترقيم
    var pageBtns = document.querySelectorAll('.page-btn');
    pageBtns.forEach(function (btn) {
        btn.addEventListener('click', function () {
            pageBtns.forEach(function (b) { b.classList.remove('active'); });
            this.classList.add('active');
        });
    });

    // تسجيل الخروج
    var signOutBtn = document.getElementById('signOutBtn');
    if (signOutBtn) {
        signOutBtn.addEventListener('click', function (e) {
            e.preventDefault();
            window.location.href = 'index.html';
        });
    }
});