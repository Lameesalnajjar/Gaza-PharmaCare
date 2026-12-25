document.addEventListener('DOMContentLoaded', () => {
    const dispenseMedBtn = document.getElementById('dispenseMedBtn');
    if (dispenseMedBtn) {
        dispenseMedBtn.addEventListener('click', () => {
            window.location.href = 'record-dispensing.html';
        });
    }

    const searchForm = document.getElementById('searchForm');
    if (searchForm) {
        searchForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const patientIdInput = document.getElementById('patientIdInput');
            const patientId = patientIdInput ? patientIdInput.value.trim() : '';

            if (!patientId) {
                alert('Please enter a patient ID number');
                return;
            }

            window.location.href = 'patient-search.html?id=' + encodeURIComponent(patientId);
        });
    }

    const signOutBtn = document.getElementById('signOutBtn');
    if (signOutBtn) {
        signOutBtn.addEventListener('click', (e) => {
            e.preventDefault();
            window.location.href = 'index.html';
        });
    }
});