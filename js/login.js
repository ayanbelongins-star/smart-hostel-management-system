const form = document.querySelector('.login-form');
const emailField = document.getElementById('email');
const passwordField = document.getElementById('password');
const roleField = document.getElementById('role');
const togglePasswordButton = document.querySelector('.toggle-password');
const statusMessage = document.getElementById('form-status');

function showError(fieldId, message) {
  const errorElement = document.getElementById(`${fieldId}-error`);
  if (errorElement) {
    errorElement.textContent = message;
  }
}

function clearErrors() {
  showError('email', '');
  showError('password', '');
  showError('role', '');
}

function validateEmail(email) {
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailPattern.test(email);
}

function validateForm() {
  clearErrors();

  const email = emailField.value.trim();
  const password = passwordField.value.trim();
  const role = roleField.value;
  let isValid = true;

  if (!email) {
    showError('email', 'Email is required.');
    isValid = false;
  } else if (!validateEmail(email)) {
    showError('email', 'Please enter a valid email address.');
    isValid = false;
  }

  if (!password) {
    showError('password', 'Password is required.');
    isValid = false;
  } else if (password.length < 8) {
    showError('password', 'Password must be at least 8 characters.');
    isValid = false;
  }

  if (!role) {
    showError('role', 'Please select a login role.');
    isValid = false;
  }

  return isValid;
}

form.addEventListener('submit', function (event) {
  event.preventDefault();

  if (!validateForm()) {
    statusMessage.textContent = 'Please correct the highlighted fields.';
    return;
  }

  statusMessage.textContent = 'Login details look good. This is a UI-only demo.';
});

togglePasswordButton.addEventListener('click', function () {
  const isPassword = passwordField.type === 'password';
  passwordField.type = isPassword ? 'text' : 'password';

  const icon = this.querySelector('i');
  icon.classList.toggle('fa-eye');
  icon.classList.toggle('fa-eye-slash');
  this.setAttribute('aria-label', isPassword ? 'Hide password' : 'Show password');
});
