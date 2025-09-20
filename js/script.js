// --- Script for mobile menu ---
const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('.main-nav');

if (menuToggle && mainNav) {
    menuToggle.addEventListener('click', () => {
        mainNav.classList.toggle('active');
    });
}

// --- Script for login/signup form switching ---
const loginForm = document.getElementById('login-form');
const signupForm = document.getElementById('signup-form');

function showSignupForm() {
    if (loginForm && signupForm) {
        loginForm.style.display = 'none';
        signupForm.style.display = 'block';
    }
    return false; // Prevent page reload
}

function showLoginForm() {
    if (loginForm && signupForm) {
        signupForm.style.display = 'none';
        loginForm.style.display = 'block';
    }
    return false; // Prevent page reload
}

// --- Script for password confirmation validation ---
const signupPassword = document.getElementById('signup-password');
const confirmPassword = document.getElementById('confirm-password');

if (signupPassword && confirmPassword) {
    confirmPassword.addEventListener('input', () => {
        if (signupPassword.value !== confirmPassword.value) {
            confirmPassword.setCustomValidity('كلمتا المرور غير متطابقتين');
        } else {
            confirmPassword.setCustomValidity('');
        }
    });
}

