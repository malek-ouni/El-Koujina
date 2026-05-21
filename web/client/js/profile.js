function loadProfile() {
  const current = getCurrentUser();
  if (!current) {
    showMessage('profile-message', 'Tu dois etre connecte.', 'error');
    return;
  }

  const userBlock = document.getElementById('profile-info');
  userBlock.innerHTML = `
    <article class="card">
      <h2>${current.name}</h2>
      <p><strong>Email:</strong> ${current.email}</p>
      <p><strong>Bio:</strong> ${current.bio || 'Aucune bio pour le moment.'}</p>
      <p><strong>Photo (URL):</strong> ${current.photo_url || 'Non renseignee'}</p>
    </article>
  `;

  document.getElementById('name').value = current.name || '';
  document.getElementById('bio').value = current.bio || '';
  document.getElementById('photo_url').value = current.photo_url || '';

  loadMyRecipes();
}

function loadMyRecipes() {
  const container = document.getElementById('my-recipes');

  try {
    const recipes = getMyRecipes();
    if (!recipes.length) {
      container.innerHTML = '<p>Aucune recette publiee pour le moment.</p>';
      return;
    }

    container.innerHTML = recipes
      .map(
        (recipe) => `
        <article class="card">
          <h3>${recipe.title}</h3>
          <div class="meta">
            <span class="badge">${recipe.category}</span>
            <span class="badge">${recipe.difficulty}</span>
          </div>
          <div class="controls">
            <a class="btn btn-secondary" href="./ajouter-recette.html?edit=${recipe.id}">Modifier</a>
          </div>
        </article>
      `
      )
      .join('');
  } catch (error) {
    container.innerHTML = `<p>${error.message}</p>`;
  }
}

document.addEventListener('DOMContentLoaded', () => {
  initStorage();
  renderNavbar('profile');
  requireAuth();
  loadProfile();

  const form = document.getElementById('profile-form');
  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const payload = {
      name: document.getElementById('name').value,
      bio: document.getElementById('bio').value,
      photo_url: document.getElementById('photo_url').value
    };

    try {
      updateProfile(payload);
      showMessage('profile-message', 'Profil mis a jour avec succes.', 'success');
      loadProfile();
      renderNavbar('profile');
    } catch (error) {
      showMessage('profile-message', error.message, 'error');
    }
  });
});
