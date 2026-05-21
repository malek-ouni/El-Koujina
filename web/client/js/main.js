function renderNavbar(currentPage) {
  const navRoot = document.getElementById('navbar-root');
  if (!navRoot) {
    return;
  }

  const user = getCurrentUser();

  navRoot.innerHTML = `
    <header class="navbar">
      <div class="nav-container">
        <a class="brand" href="./index.html">EL Koujina</a>
        <nav class="nav-links">
          <a href="./index.html" class="${currentPage === 'home' ? 'active' : ''}">Accueil</a>
          <a href="./recettes.html" class="${currentPage === 'recipes' ? 'active' : ''}">Recettes</a>
          <a href="./ajouter-recette.html" class="${currentPage === 'add' ? 'active' : ''}">Ajouter</a>
          <a href="./competitions.html" class="${currentPage === 'competitions' ? 'active' : ''}">Competitions</a>
          <a href="./profil.html" class="${currentPage === 'profile' ? 'active' : ''}">Profil</a>
          ${
            user
              ? `<button id="logout-btn">Deconnexion</button>`
              : `<a href="./login.html" class="${currentPage === 'login' ? 'active' : ''}">Connexion</a>
                 <a href="./register.html" class="${currentPage === 'register' ? 'active' : ''}">Inscription</a>`
          }
        </nav>
      </div>
    </header>
  `;

  const logoutButton = document.getElementById('logout-btn');
  if (logoutButton) {
    logoutButton.addEventListener('click', () => {
      clearCurrentUser();
      window.location.href = './login.html';
    });
  }
}

function requireAuth() {
  if (!getCurrentUser()) {
    window.location.href = './login.html';
  }
}

function showMessage(elementId, text, type = 'error') {
  const el = document.getElementById(elementId);
  if (!el) {
    return;
  }
  el.className = `message ${type}`;
  el.textContent = text;
}
