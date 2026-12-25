document.addEventListener('DOMContentLoaded', function() {
    
    // 1. زر  Dispense medication 
    var dispenseBtn = document.getElementById('dispenseMedBtn');
    if (dispenseBtn) {
        dispenseBtn.addEventListener('click', function() {
            window.location.href = 'record-dispensing.html';
        });
    }

    // 2.  زر Apply
  var filterForm = document.getElementById('historyFilterForm');
    if (filterForm) {
        filterForm.addEventListener('submit', function(e) {
            e.preventDefault(); 

            //  قراءة القيم المدخلة من الحقول الأربعة
            var fromDateVal = document.getElementById('fromDate') ? document.getElementById('fromDate').value.trim() : '';
            var toDateVal   = document.getElementById('toDate') ? document.getElementById('toDate').value.trim() : '';
            var medVal      = document.getElementById('medicationFilter') ? document.getElementById('medicationFilter').value.toLowerCase().trim() : '';
            var facilityVal = document.getElementById('facilityFilter') ? document.getElementById('facilityFilter').value.toLowerCase().trim() : '';

            //  جلب كافة صفوف الجدول 
            var tableRows = document.querySelectorAll('.data-table tbody tr');

            //  تصفية كل صف بناء على الاعمدة المطابقة
            tableRows.forEach(function(row) {
                var cells = row.getElementsByTagName('td');
                if (cells.length < 4) return;

                var rowDate     = cells[0].textContent.trim(); 
                var rowMed      = cells[1].textContent.trim().toLowerCase(); 
                var rowFacility = cells[3].textContent.trim().toLowerCase(); 

                var isMatch = true;

                // التصفية بتاريخ البداية
                if (fromDateVal && rowDate < fromDateVal) {
                    isMatch = false;
                }

                // التصفية بتاريخ النهاية
                if (toDateVal && rowDate > toDateVal) {
                    isMatch = false;
                }

                // التصفية باسم الدواء
                if (medVal && !rowMed.includes(medVal)) {
                    isMatch = false;
                }

                // التصفية باسم المركز الصحي
                if (facilityVal && !rowFacility.includes(facilityVal)) {
                    isMatch = false;
                }

                // إظهار الصف المطابق وإخفاء غير المطابق
                row.style.display = isMatch ? '' : 'none';
            });
        });
    }

    // 4. زر Sign Out
    var signOutBtn = document.getElementById('signOutBtn');
    if (signOutBtn) {
        signOutBtn.addEventListener('click', function(e) {
            e.preventDefault();
            window.location.href = 'index.html';
        });
    }

});