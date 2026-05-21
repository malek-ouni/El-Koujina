let competitionFlash = null;

function currentMonthKey() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  return `${year}-${month}`;
}

function formatMonth(monthKey) {
  const parts = String(monthKey || '').split('-');
  if (parts.length !== 2) {
    return monthKey;
  }

  const year = Number(parts[0]);
  const month = Number(parts[1]);
  if (!year || !month) {
    return monthKey;
  }

  return new Date(year, month - 1, 1).toLocaleDateString('fr-FR', {
    month: 'long',
    year: 'numeric'
  });
}

function normalizeMonthKey(record) {
  if (record && record.month_key) {
    return record.month_key;
  }

  if (record && record.created_at) {
    const date = new Date(record.created_at);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    return `${year}-${month}`;
  }

  return currentMonthKey();
}

function findMyState(competitionId, monthKey, userId) {
  const data = getData();

  const myEntry = data.entries.find(
    (entry) =>
      entry.competition_id === competitionId &&
      entry.user_id === userId &&
      normalizeMonthKey(entry) === monthKey
  );

  const myVote = data.votes.find(
    (vote) => vote.competition_id === competitionId && vote.user_id === userId && normalizeMonthKey(vote) === monthKey
  );

  return { myEntry, myVote };
}

function renderCompetitionInterface() {
  const root = document.getElementById('competitions-list');
  if (!root) {
    return;
  }

  const monthKey = currentMonthKey();
  const data = getSingleCompetitionData(monthKey);
  const competition = data.competition;
  const user = getCurrentUser();

  const ranking = data.ranking || [];
  const totalVotes = ranking.reduce((sum, item) => sum + item.votes, 0);

  let myRecipes = [];
  let myEntry = null;
  let myVote = null;

  if (user) {
    myRecipes = getMyRecipes();
    const state = findMyState(competition.id, monthKey, user.id);
    myEntry = state.myEntry;
    myVote = state.myVote;
  }

  const submittedRecipeIds = new Set(
    ranking
      .filter((item) => typeof item.recipe_id === 'number')
      .map((item) => item.recipe_id)
  );

  const availableRecipes = myRecipes.filter((recipe) => !submittedRecipeIds.has(recipe.id));
  const winnersHistory = (data.monthly_winners || []).filter((item) => item.month_key !== monthKey);

  root.innerHTML = `
    <article class="card">
      <h2>${competition.title}</h2>
      <p>${competition.description}</p>
      <div class="meta">
        <span class="badge">Statut: ${competition.status}</span>
        <span class="badge">Mois en cours: ${formatMonth(monthKey)}</span>
        <span class="badge">Recettes en lice: ${ranking.length}</span>
        <span class="badge">Votes ce mois: ${totalVotes}</span>
      </div>
      <p id="competition-message" class="message ${competitionFlash ? competitionFlash.type : ''}">${
        competitionFlash ? competitionFlash.text : ''
      }</p>
    </article>

    <article class="card">
      <h3>Soumettre une recette pour ce mois</h3>
      ${
        !user
          ? '<p>Connecte-toi pour participer.</p><a class="btn btn-primary" href="./login.html">Se connecter</a>'
          : myEntry
            ? `<p>Tu participes deja ce mois avec la recette ID ${myEntry.recipe_id}.</p>`
            : availableRecipes.length === 0
              ? '<p>Tu n as pas encore de recette disponible. Ajoute une recette puis reviens ici.</p><a class="btn btn-primary" href="./ajouter-recette.html">Ajouter une recette</a>'
              : `<form id="submit-entry-form">
                   <label>Choisis ta recette
                     <select id="competition-recipe-select" required>
                       ${availableRecipes
                         .map((recipe) => `<option value="${recipe.id}">${recipe.title}</option>`)
                         .join('')}
                     </select>
                   </label>
                   <button type="submit" class="btn btn-primary">Soumettre cette recette</button>
                 </form>`
      }
    </article>

    <article class="card">
      <h3>Classement du mois</h3>
      ${
        ranking.length === 0
          ? '<p>Aucune recette inscrite pour ce mois.</p>'
          : ranking
              .map((item, index) => {
                const canVote =
                  user &&
                  !myEntry &&
                  !myVote &&
                  user.id !== item.user_id &&
                  competition.status === 'Active';

                return `<div class="comment" style="margin-bottom:10px;">
                  <p><strong>#${index + 1} ${item.title}</strong></p>
                  <p>Auteur: ${item.author_name}</p>
                  <p>Votes: ${item.votes}</p>
                  ${
                    canVote
                      ? `<button class="btn btn-secondary" data-vote-recipe-id="${item.recipe_id}">Voter pour cette recette</button>`
                      : ''
                  }
                </div>`;
              })
              .join('')
      }
    </article>

    <article class="card">
      <h3>Gagnant du mois</h3>
      ${
        data.winner
          ? `<p><strong>${data.winner.title}</strong> par ${data.winner.author_name}</p>
             <p>${data.winner.votes} vote(s)</p>`
          : '<p>Pas encore de gagnant ce mois-ci.</p>'
      }
    </article>

    <article class="card">
      <h3>Historique des gagnants mensuels</h3>
      ${
        winnersHistory.length === 0
          ? '<p>Aucun gagnant archive pour le moment.</p>'
          : winnersHistory
              .map(
                (item) =>
                  `<p><strong>${formatMonth(item.month_key)}:</strong> ${item.winner.title} par ${item.winner.author_name} (${item.winner.votes} vote(s))</p>`
              )
              .join('')
      }
    </article>
  `;

  competitionFlash = null;

  const entryForm = document.getElementById('submit-entry-form');
  if (entryForm) {
    entryForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const select = document.getElementById('competition-recipe-select');

      try {
        submitRecipeToCompetition(competition.id, Number(select.value), monthKey);
        competitionFlash = { type: 'success', text: 'Recette soumise avec succes pour ce mois.' };
      } catch (error) {
        competitionFlash = { type: 'error', text: error.message };
      }

      renderCompetitionInterface();
    });
  }

  const voteButtons = document.querySelectorAll('[data-vote-recipe-id]');
  voteButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const recipeId = Number(button.getAttribute('data-vote-recipe-id'));

      try {
        voteForRecipe(competition.id, recipeId, monthKey);
        competitionFlash = { type: 'success', text: 'Vote enregistre pour ce mois.' };
      } catch (error) {
        competitionFlash = { type: 'error', text: error.message };
      }

      renderCompetitionInterface();
    });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initStorage();
  renderNavbar('competitions');
  renderCompetitionInterface();
});
