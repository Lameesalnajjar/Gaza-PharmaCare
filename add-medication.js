document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('addMedicationForm');
    const feedback = document.getElementById('formFeedback');
    const statusInput = document.getElementById('status');

    if (!form) return;

    const DEFAULT_STATUS = 'Available for dispensing';

    const syncStatusStyle = () => {
        if (!statusInput) return;
        const val = statusInput.value.trim();
        statusInput.classList.toggle('status-default', val === '' || val === DEFAULT_STATUS);
    };

    syncStatusStyle();
    statusInput?.addEventListener('input', syncStatusStyle);

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const scientificName = document.getElementById('scientificName').value.trim();
        const tradeName = document.getElementById('tradeName').value.trim();
        const nameArabic = document.getElementById('nameArabic').value.trim();
        const pharmaceuticalForm = document.getElementById('pharmaceuticalForm').value.trim();
        const strength = document.getElementById('strength').value.trim();
        const dispensingUnit = document.getElementById('dispensingUnit').value.trim();
        const category = document.getElementById('category').value.trim();
        const status = (statusInput?.value.trim() || DEFAULT_STATUS);
        const notes = document.getElementById('notes').value.trim();

        if (!scientificName || !pharmaceuticalForm || !strength || !dispensingUnit || !category) return;

        const savedMeds = JSON.parse(localStorage.getItem('registry_medications') || '[]');
        savedMeds.unshift({
            scientificName,
            tradeName,
            nameArabic,
            pharmaceuticalForm,
            strength,
            dispensingUnit,
            category,
            status,
            notes
        });
        localStorage.setItem('registry_medications', JSON.stringify(savedMeds));

        feedback.textContent = `Medication "${scientificName}" (${strength}) saved.`;
        feedback.hidden = false;
        form.reset();

        if (statusInput) {
            statusInput.value = DEFAULT_STATUS;
            syncStatusStyle();
        }
    });
});