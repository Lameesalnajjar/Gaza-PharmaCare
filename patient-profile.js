document.addEventListener('DOMContentLoaded', function() {
    
    // 1. زر Medication history
   var medHistoryBtn = document.getElementById('medHistoryBtn');
if (medHistoryBtn) {
    medHistoryBtn.addEventListener('click', function() {
        window.location.href = 'medication-history.html';
    });
}

    // 2. زر + Dispense medication
   var dispenseMedBtn = document.getElementById('dispenseMedBtn');
if (dispenseMedBtn) {
    dispenseMedBtn.addEventListener('click', function() {
        // الانتقال المباشر لشاشة تسجيل الصرف 
        window.location.href = 'record-dispensing.html?id=903652190&name=' + encodeURIComponent('Mohammed Ahmed Al-Agha');
    });
}


    // 4. زرSign Out
    var signOutBtn = document.getElementById('signOutBtn');
    if (signOutBtn) {
        signOutBtn.addEventListener('click', function(e) {
            e.preventDefault();
            window.location.href = 'index.html';
        });
    }

});