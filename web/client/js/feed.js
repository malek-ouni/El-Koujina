function recipeCardTemplate(recipe, options = {}) {
  const showActions = options.showActions ?? true;
  const canEdit = options.canEdit ?? false;
  const comments = options.comments || [];
  const userRating = recipe.current_user_rating || 0;
  const average = Number(recipe.rating_average || 0);
  const ratingText = recipe.rating_count
    ? `${average.toFixed(1)}/5 (${recipe.rating_count} votes)`
    : 'Pas encore de note';
  const stars = [1, 2, 3, 4, 5]
    .map(
      (value) =>
        `<button class="star-btn ${userRating >= value ? 'active' : ''}" onclick="rateRecipe(${recipe.id}, ${value})" title="Noter ${value} etoile(s)">★</button>`
    )
    .join('');

  return `
    <article class="card">
      <img class="recipe-image" src="${
        recipe.image_url ||
        'https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=800&q=80'
      }" alt="${recipe.title}" />
      <h3>${recipe.title}</h3>
      <p><strong>Auteur:</strong> ${recipe.author_name || 'Recette par defaut'}</p>
      <div class="meta">
        <span class="badge">${recipe.category}</span>
        <span class="badge">${recipe.difficulty}</span>
        <span class="badge">${recipe.prep_time} min</span>
      </div>
      <p><strong>Ingredients:</strong> ${recipe.ingredients}</p>
      <p><strong>Etapes:</strong> ${recipe.steps}</p>
      ${
        showActions
          ? `<div class="rating-row">
               <span class="rating-label">Note:</span>
               <div class="stars">${stars}</div>
               <span class="badge">${ratingText}</span>
             </div>
             <div class="controls">
               <button class="btn btn-secondary" onclick="toggleLike(${recipe.id})">Like (${recipe.like_count || 0})</button>
               <button class="btn btn-secondary" onclick="openCommentBox(${recipe.id})">Commenter (${recipe.comment_count || 0})</button>
               ${
                 canEdit
                   ? `<button class="btn btn-secondary" onclick="editRecipe(${recipe.id})">Modifier</button>
                      <button class="btn btn-danger" onclick="deleteRecipe(${recipe.id})">Supprimer</button>`
                   : ''
               }
             </div>
             <div id="comment-box-${recipe.id}" style="display:none; margin-top:10px;">
               <textarea id="comment-input-${recipe.id}" placeholder="Ton commentaire"></textarea>
               <button class="btn btn-primary" onclick="submitComment(${recipe.id})">Envoyer</button>
             </div>
             <div class="comment-list">
               ${
                 comments.length
                   ? comments
                       .map(
                         (comment) => `<div class="comment"><strong>${comment.author_name}:</strong> ${comment.content}</div>`
                       )
                       .join('')
                   : '<div class="comment">Pas encore de commentaires.</div>'
               }
             </div>`
          : ''
      }
    </article>
  `;
}

function loadDefaultRecipes() {
  const container = document.getElementById('default-recipes');
  if (!container) {
    return;
  }

  container.innerHTML = listDefaultRecipes().map((recipe) => recipeCardTemplate(recipe, { showActions: false })).join('');
}


function loadDynamicRecipes() {
  const container = document.getElementById('dynamic-recipes');
  if (!container) {
    return;
  }

  const category = document.getElementById('category-filter')?.value || '';
  const difficulty = document.getElementById('difficulty-filter')?.value || '';
  const recipes = listCommunityRecipes({ category, difficulty });
  const user = getCurrentUser();

  if (recipes.length === 0) {
    container.innerHTML = '<p>Aucune recette partagee pour le moment.</p>';
    return;
  }

  container.innerHTML = recipes
    .map((recipe) => {
      const comments = getCommentsByRecipe(recipe.id);
      return recipeCardTemplate(recipe, {
        showActions: true,
        canEdit: user && user.id === recipe.user_id,
        comments
      });
    })
    .join('');
}

function openCommentBox(recipeId) {
  if (!getCurrentUser()) {
    window.location.href = './login.html';
    return;
  }

  const box = document.getElementById(`comment-box-${recipeId}`);
  if (box) {
    box.style.display = box.style.display === 'none' ? 'block' : 'none';
  }
}

function submitComment(recipeId) {
  const input = document.getElementById(`comment-input-${recipeId}`);
  if (!input || !input.value.trim()) {
    return;
  }

  try {
    addComment(recipeId, input.value.trim());
    input.value = '';
    loadDynamicRecipes();
  } catch (error) {
    alert(error.message);
  }
}

function toggleLike(recipeId) {
  if (!getCurrentUser()) {
    window.location.href = './login.html';
    return;
  }

  try {
    toggleRecipeLike(recipeId);
    loadDynamicRecipes();
  } catch (error) {
    alert(error.message);
  }
}

function rateRecipe(recipeId, stars) {
  if (!getCurrentUser()) {
    window.location.href = './login.html';
    return;
  }

  try {
    setRecipeRating(recipeId, stars);
    loadDynamicRecipes();
  } catch (error) {
    alert(error.message);
  }
}

function editRecipe(recipeId) {
  window.location.href = `./ajouter-recette.html?edit=${recipeId}`;
}

function deleteRecipe(recipeId) {
  if (!confirm('Supprimer cette recette ?')) {
    return;
  }

  try {
    removeRecipeById(recipeId);
    loadDynamicRecipes();
  } catch (error) {
    alert(error.message);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  initStorage();
  const page = document.body.dataset.page;
  renderNavbar(page === 'home' ? 'home' : 'recipes');

  const categoryFilter = document.getElementById('category-filter');
  const difficultyFilter = document.getElementById('difficulty-filter');

  if (categoryFilter) {
    categoryFilter.addEventListener('change', loadDynamicRecipes);
  }

  if (difficultyFilter) {
    difficultyFilter.addEventListener('change', loadDynamicRecipes);
  }

  loadDynamicRecipes();
  loadDefaultRecipes();
});
