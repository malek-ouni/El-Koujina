const express = require('express');
const { db } = require('../db');
const { authRequired } = require('../middleware/auth');

const router = express.Router();

router.get('/', (req, res) => {
  db.all('SELECT * FROM competitions ORDER BY created_at DESC', [], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: 'Erreur serveur' });
    }
    return res.json(rows);
  });
});

router.post('/', authRequired, (req, res) => {
  const { title, description, start_date, end_date } = req.body;

  if (!title || !description || !start_date || !end_date) {
    return res.status(400).json({ error: 'Champs obligatoires manquants' });
  }

  db.run(
    'INSERT INTO competitions (title, description, start_date, end_date, status) VALUES (?, ?, ?, ?, ?)',
    [title.trim(), description.trim(), start_date, end_date, 'active'],
    function (err) {
      if (err) {
        return res.status(500).json({ error: 'Impossible de creer la competition' });
      }
      return res.status(201).json({ message: 'Competition creee', competitionId: this.lastID });
    }
  );
});

router.post('/:id/submit', authRequired, (req, res) => {
  const competitionId = Number(req.params.id);
  const recipeId = Number(req.body.recipe_id);

  if (!recipeId) {
    return res.status(400).json({ error: 'Recipe ID manquant' });
  }

  db.get('SELECT * FROM recipes WHERE id = ?', [recipeId], (recipeErr, recipe) => {
    if (recipeErr) {
      return res.status(500).json({ error: 'Erreur serveur' });
    }
    if (!recipe) {
      return res.status(404).json({ error: 'Recette introuvable' });
    }
    if (recipe.user_id !== req.user.userId) {
      return res.status(403).json({ error: 'Tu ne peux soumettre que tes propres recettes' });
    }

    db.run(
      'INSERT INTO competition_entries (competition_id, recipe_id, user_id) VALUES (?, ?, ?)',
      [competitionId, recipeId, req.user.userId],
      function (err) {
        if (err) {
          if (err.message.includes('UNIQUE')) {
            return res.status(409).json({ error: 'Recette deja soumise a cette competition' });
          }
          return res.status(500).json({ error: 'Impossible de soumettre la recette' });
        }
        return res.status(201).json({ message: 'Recette soumise a la competition' });
      }
    );
  });
});

router.post('/:id/vote', authRequired, (req, res) => {
  const competitionId = Number(req.params.id);
  const recipeId = Number(req.body.recipe_id);

  if (!recipeId) {
    return res.status(400).json({ error: 'Recipe ID manquant' });
  }

  db.get(
    'SELECT * FROM competition_entries WHERE competition_id = ? AND recipe_id = ?',
    [competitionId, recipeId],
    (entryErr, entry) => {
      if (entryErr) {
        return res.status(500).json({ error: 'Erreur serveur' });
      }
      if (!entry) {
        return res.status(400).json({ error: 'Cette recette ne participe pas a cette competition' });
      }

      db.run(
        'INSERT INTO votes (competition_id, recipe_id, user_id) VALUES (?, ?, ?)',
        [competitionId, recipeId, req.user.userId],
        function (err) {
          if (err) {
            if (err.message.includes('UNIQUE')) {
              return res.status(409).json({ error: 'Tu as deja vote dans cette competition' });
            }
            return res.status(500).json({ error: 'Impossible de voter' });
          }
          return res.status(201).json({ message: 'Vote enregistre' });
        }
      );
    }
  );
});

router.get('/:id/ranking', (req, res) => {
  const competitionId = Number(req.params.id);

  db.all(
    `SELECT
       r.id AS recipe_id,
       r.title,
       r.category,
       u.name AS author_name,
       COUNT(v.id) AS votes
     FROM competition_entries ce
     JOIN recipes r ON r.id = ce.recipe_id
     JOIN users u ON u.id = r.user_id
     LEFT JOIN votes v ON v.recipe_id = ce.recipe_id AND v.competition_id = ce.competition_id
     WHERE ce.competition_id = ?
     GROUP BY r.id, r.title, r.category, u.name
     ORDER BY votes DESC, r.created_at ASC`,
    [competitionId],
    (err, rows) => {
      if (err) {
        return res.status(500).json({ error: 'Erreur serveur' });
      }

      const winner = rows.length > 0 ? rows[0] : null;
      return res.json({ ranking: rows, winner });
    }
  );
});

module.exports = router;
