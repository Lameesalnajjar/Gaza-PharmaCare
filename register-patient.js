document.addEventListener('DOMContentLoaded', function () {
    const cancelBtn = document.getElementById('cancelBtn');
    const registerForm = document.getElementById('registerPatientForm');

    // 1. Cancel
    if (cancelBtn) {
        cancelBtn.addEventListener('click', function (e) {
            e.preventDefault(); 
            console.log('Cancel button clicked successfully');
            
            window.location.href = 'patient-search.html'; 
        });
    } else {
        console.error('Cancel button (#cancelBtn) was not found in the DOM. ');
    }

    // 2. Save patient
    if (registerForm) {
        registerForm.addEventListener('submit', function (e) {
            e.preventDefault();
            alert('Patient registered successfully!');
            window.location.href = 'patient-search.html';
        });
    }
});