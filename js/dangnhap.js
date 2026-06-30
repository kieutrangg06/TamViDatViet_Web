/* CSRF Token */
const generateCsrfToken = () => {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
        const r = Math.random() * 16 | 0, v = c === 'x' ? r : (r & 0x3 | 0x8);
        return v.toString(16);
    });
};

document.querySelectorAll('input[name="csrf_token"]').forEach(input => {
    input.value = generateCsrfToken();
});

/* Password Toggle */
const togglePasswordIcons = document.querySelectorAll('.toggle-password');
togglePasswordIcons.forEach(icon => {
    icon.addEventListener('click', () => {
        const input = icon.parentElement.querySelector('.form-control');
        if (input.type === 'password') {
            input.type = 'text';
            icon.src = '../img/dangnhap/hide_password.png';
        } else {
            input.type = 'password';
            icon.src = '../img/dangnhap/eye.png';
        }
    });
});

/* Form Toggle */
const toggleButtons = document.querySelectorAll('.toggle-btn');
const loginForm = document.getElementById('login-form-container');
const registerForm = document.getElementById('register-form-container');

toggleButtons.forEach(button => {
    button.addEventListener('click', () => {
        toggleButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');
        loginForm.classList.remove('active');
        registerForm.classList.remove('active');
        if (button.dataset.form === 'login-form') {
            loginForm.classList.add('active');
        } else {
            registerForm.classList.add('active');
        }
    });
});

/* Form Validation */
const showMessage = (message) => {
    const messageDiv = document.getElementById('message');
    messageDiv.textContent = message;
    messageDiv.classList.remove('d-none');
    setTimeout(() => messageDiv.classList.add('d-none'), 3000);
};

document.getElementById('login-form').addEventListener('submit', function (e) {
    e.preventDefault();
    const email = this.querySelector('input[name="email"]').value;
    const password = this.querySelector('input[name="password"]').value;
    const emailError = document.getElementById('loginEmailError');
    const passwordError = document.getElementById('loginPasswordError');
    const isRestaurant = document.getElementById('loginRestaurant').checked;
    emailError.style.display = 'none';
    passwordError.style.display = 'none';
    let valid = true;
    if (!email.includes('@') || email.length < 5) {
        emailError.style.display = 'block';
        valid = false;
    }
    if (password.length < 6) {
        passwordError.style.display = 'block';
        valid = false;
    }
    if (valid) {
        showMessage('✅ Đăng nhập thành công' + (isRestaurant ? ' (Quán ăn)' : ''));
        setTimeout(() => window.location.href = 'index.html', 1000);
    } else {
        showMessage('❌ Đăng nhập thất bại! Vui lòng kiểm tra lại.');
    }
});

document.getElementById('register-form').addEventListener('submit', function (e) {
    e.preventDefault();
    const username = this.querySelector('input[name="username"]').value;
    const email = this.querySelector('input[name="email"]').value;
    const password = this.querySelector('input[name="password"]').value;
    const confirmPassword = this.querySelector('input[name="confirmPassword"]').value;
    const isRestaurant = document.getElementById('registerRestaurant').checked;
    const nameError = document.getElementById('registerNameError');
    const emailError = document.getElementById('registerEmailError');
    const passwordError = document.getElementById('registerPasswordError');
    const confirmPasswordError = document.getElementById('registerConfirmPasswordError');
    nameError.style.display = 'none';
    emailError.style.display = 'none';
    passwordError.style.display = 'none';
    confirmPasswordError.style.display = 'none';
    let valid = true;
    if (username.trim().length === 0) {
        nameError.style.display = 'block';
        valid = false;
    }
    if (!email.includes('@') || email.length < 5) {
        emailError.style.display = 'block';
        valid = false;
    }
    if (password.length < 6) {
        passwordError.style.display = 'block';
        valid = false;
    }
    if (password !== confirmPassword) {
        confirmPasswordError.style.display = 'block';
        valid = false;
    }
    if (valid) {
        showMessage('✅ Đăng ký thành công' + (isRestaurant ? ' (Quán ăn)' : ''));
        setTimeout(() => this.reset(), 1000);
    } else {
        showMessage('❌ Đăng ký thất bại! Vui lòng kiểm tra lại.');
    }
});