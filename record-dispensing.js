document.addEventListener('DOMContentLoaded', function() {

    // 1. قراءة رقم الهوية واسم المريض تلقائياً إذا تم التوجيه من شاشة ملف المريض أو البحث
    var urlParams = new URLSearchParams(window.location.search);
    var patientId = urlParams.get('id');
    var patientName = urlParams.get('name');

    if (patientId) {
        var idInput = document.getElementById('idNumber');
        if (idInput) {
            idInput.value = patientId;
        }
    }

    if (patientName) {
        var nameInput = document.getElementById('patientName');
        if (nameInput) {
            nameInput.value = decodeURIComponent(patientName);
        }
    }
// 1. زر save
document.getElementById('dispensingForm').addEventListener('submit', function(e) {
    e.preventDefault();
    window.location.href = 'medication-history.html'; // الانتقال للسجل
});

// 2. زر cancel
document.getElementById('cancelBtn').addEventListener('click', function() {
    if (confirm('Are you sure you want to cancel? Any unsaved data will be lost.')) {
        window.location.href = 'dashboard.html'; // العودة لdashboard
    }
});

    // 4. زر  Sign Out
    var signOutBtn = document.getElementById('signOutBtn');
    if (signOutBtn) {
        signOutBtn.addEventListener('click', function(e) {
            e.preventDefault();
            window.location.href = 'index.html';
        });
    }

});