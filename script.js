document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();

    var idNumber = document.getElementById('idNumber').value.trim();
    var password = document.getElementById('password').value.trim();

    if (idNumber === '' || password === '') {
        alert('Please fill in all fields');
        return;
    }

    // التوجيه المباشر للشاشة الثانية عند تسجيل الدخول
    window.location.href = 'dashboard.html';
});