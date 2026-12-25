document.addEventListener('DOMContentLoaded', function() {
    
    // 1. زر Patient medications ينقل لشاشة سجل الدواء للمريض
    var patientMedsBtn = document.getElementById('patientMedsBtn');
    if (patientMedsBtn) {
        patientMedsBtn.addEventListener('click', function() {
            window.location.href = 'medication-history.html';
        });
    }

    // 2. زر Print receipt يفتح نافذة الطباعة
    var printReceiptBtn = document.getElementById('printReceiptBtn');
    if (printReceiptBtn) {
        printReceiptBtn.addEventListener('click', function() {
            window.print();
        });
    }

    // 3. زر Sign Out
    var signOutBtn = document.getElementById('signOutBtn');
    if (signOutBtn) {
        signOutBtn.addEventListener('click', function(e) {
            e.preventDefault();
            window.location.href = 'index.html';
        });
    }

});