document.addEventListener('DOMContentLoaded', function() {

    // 1. زر  Search 
    var searchBtn = document.getElementById('searchBtn');
    if (searchBtn) {
        searchBtn.addEventListener('click', function(e) {
            e.preventDefault();
            var idNum = document.getElementById('idNumber') ? document.getElementById('idNumber').value.trim() : '';
            var pName = document.getElementById('patientName') ? document.getElementById('patientName').value.trim() : '';

            if (idNum || pName) {
                // إعادة تحميل النتائج أو التوجيه مع بيانات البحث
                window.location.href = 'patient-search.html?id=' + encodeURIComponent(idNum) + '&name=' + encodeURIComponent(pName);
            } else {
                alert('Please enter an ID number or Patient name to search.');
            }
        });
    }

    // 2. زر  + Register new patient  ينقل لشاشة الإضافة
   // 2. زر + Register new patient ينقل لشاشة تسجيل الصرف (مؤقتاً)
    var registerPatientBtn = document.getElementById('registerPatientBtn');
    if (registerPatientBtn) {
        registerPatientBtn.addEventListener('click', function() {
            window.location.href = 'record-dispensing.html';
        });
    }

    // 3. روابط  Open file في الجدول تنقل لصفحة ملف المريض
    var openFileLinks = document.querySelectorAll('.open-file-link, .data-table a');
    openFileLinks.forEach(function(link) {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            var row = this.closest('tr');
            var patientId = row ? row.cells[1].textContent.trim() : '903652190';
            
            // الانتقال لشاشة ملف المريض مع رقم الهوية
            window.location.href = 'patient-profile.html?id=' + encodeURIComponent(patientId);
        });
    });

    // 4.زر Sign Out
    var signOutBtn = document.getElementById('signOutBtn');
    if (signOutBtn) {
        signOutBtn.addEventListener('click', function(e) {
            e.preventDefault();
            window.location.href = 'index.html';
        });
    }

});