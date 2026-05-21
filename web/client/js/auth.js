document.addEventListener('DOMContentLoaded', () => {
  initStorage();
  const isLoginPage = Boolean(document.getElementById('login-form'));
  renderNavbar(isLoginPage ? 'login' : 'register');

  const loginForm = document.getElementById('login-form');
  const registerForm = document.getElementById('register-form');

  if (loginForm) {
    loginForm.addEventListener('submit', (event) => {
      event.preventDefault();
      showMessage('auth-message', 'Connexion en cours...', 'success');

      try {
        loginUser(document.getElementById('email').value, document.getElementById('password').value);
        window.location.href = './index.html';
      } catch (error) {
        showMessage('auth-message', error.message, 'error');
      }
    });
  }

  if (registerForm) {
    registerForm.addEventListener('submit', (event) => {
      event.preventDefault();
      showMessage('auth-message', 'Creation du compte...', 'success');

      try {
        registerUser({
          name: document.getElementById('name').value,
          email: document.getElementById('email').value,
          password: document.getElementById('password').value
        });
        showMessage('auth-message', 'Compte cree. Connecte-toi maintenant.', 'success');
        setTimeout(() => {
          window.location.href = './login.html';
        }, 700);
      } catch (error) {
        showMessage('auth-message', error.message, 'error');
      }
    });
  }
});
