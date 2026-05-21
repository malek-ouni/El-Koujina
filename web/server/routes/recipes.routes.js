const express = require('express');
const { db } = require('../db');
const { authRequired } = require('../middleware/auth');

const router = express.Router();

router.get('/', (req, res) => {
  const category = req.query.category;
  const difficulty = req.query.difficulty;

  let sql = `
    SELECT
      r.*,
      u.name AS author_name,
      COALESCE(l.like_count, 0) AS like_count,
      COALESCE(c.comment_count, 0) AS comment_count
    FROM recipes r
    JOIN users u ON u.id = r.user_id
    LEFT JOIN (
      SELECT recipe_id, COUNT(*) AS like_count
      FROM likes
      GROUP BY recipe_id
    ) l ON l.recipe_id = r.id
    LEFT JOIN (
      SELECT recipe_id, COUNT(*) AS comment_count
      FROM comments
      GROUP BY recipe_id
    ) c ON c.recipe_id = r.id
    WHERE 1 = 1
  `;

  const params = [];

  if (category) {
    sql += ' AND r.category = ?';
    params.push(category);
  }

  if (difficulty) {
    sql += ' AND r.difficulty = ?';
    params.push(difficulty);
  }

  sql += ' ORDER BY r.created_at DESC';

  db.all(sql, params, (err, rows) => {
    if (err) {
      return res.status(500).json({ error: 'Erreur serveur' });
    }
    return res.json(rows);
  });
});

router.get('/:id', (req, res) => {
  const recipeId = Number(req.params.id);

  db.get(
    `SELECT r.*, u.name AS author_name
     FROM recipes r
     JOIN users u ON u.id = r.user_id
     WHERE r.id = ?`,
    [recipeId],
    (err, recipe) => {
      if (err) {
        return res.status(500).json({ error: 'Erreur serveur' });
      }
      if (!recipe) {
        return res.status(404).json({ error: 'Recette introuvable' });
      }

      db.all(
        `SELECT c.id, c.content, c.created_at, u.name AS author_name
         FROM comments c
         JOIN users u ON u.id = c.user_id
         WHERE c.recipe_id = ?
         ORDER BY c.created_at DESC`,
        [recipeId],
        (commentsErr, comments) => {
          if (commentsErr) {
            return res.status(500).json({ error: 'Erreur serveur' });
          }
          return res.json({ ...recipe, comments });
        }
      );
    }
  );
});

router.post('/', authRequired, (req, res) => {
  const { title, image_url, ingredients, steps, prep_time, difficulty, category } = req.body;

  if (!title || !ingredients || !steps || !prep_time || !difficulty || !category) {
    return res.status(400).json({ error: 'Champs obligatoires manquants' });
  }

  db.run(
    `INSERT INTO recipes (user_id, title, image_url, ingredients, steps, prep_time, difficulty, category)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      req.user.userId,
      title.trim(),
      image_url || '',
      ingredients.trim(),
      steps.trim(),
      Number(prep_time),
      difficulty,
      category
    ],
    function (err) {
      if (err) {
        return res.status(500).json({ error: 'Impossible de creer la recette' });
      }
      return res.status(201).json({ message: 'Recette creee', recipeId: this.lastID });
    }
  );
});

router.put('/:id', authRequired, (req, res) => {
  const recipeId = Number(req.params.id);
  const { title, image_url, ingredients, steps, prep_time, difficulty, category } = req.body;

  db.get('SELECT * FROM recipes WHERE id = ?', [recipeId], (err, recipe) => {
    if (err) {
      return res.status(500).json({ error: 'Erreur serveur' });
    }
    if (!recipe) {
      return res.status(404).json({ error: 'Recette introuvable' });
    }
    if (recipe.user_id !== req.user.userId) {
      return res.status(403).json({ error: 'Action non autorisee' });
    }

    db.run(
      `UPDATE recipes
       SET title = COALESCE(?, title),
           image_url = COALESCE(?, image_url),
           ingredients = COALESCE(?, ingredients),
           steps = COALESCE(?, steps),
           prep_time = COALESCE(?, prep_time),
           difficulty = COALESCE(?, difficulty),
           category = COALESCE(?, category)
       WHERE id = ?`,
      [title, image_url, ingredients, steps, prep_time, difficulty, category, recipeId],
      function (updateErr) {
        if (updateErr) {
          return res.status(500).json({ error: 'Impossible de modifier la recette' });
        }
        return res.json({ message: 'Recette mise a jour' });
      }
    );
  });
});

router.delete('/:id', authRequired, (req, res) => {
  const recipeId = Number(req.params.id);

  db.get('SELECT * FROM recipes WHERE id = ?', [recipeId], (err, recipe) => {
    if (err) {
      return res.status(500).json({ error: 'Erreur serveur' });
    }
    if (!recipe) {
      return res.status(404).json({ error: 'Recette introuvable' });
    }
    if (recipe.user_id !== req.user.userId) {
      return res.status(403).json({ error: 'Action non autorisee' });
    }

    db.run('DELETE FROM recipes WHERE id = ?', [recipeId], function (deleteErr) {
      if (deleteErr) {
        return res.status(500).json({ error: 'Impossible de supprimer la recette' });
      }
      return res.json({ message: 'Recette supprimee' });
    });
  });
});

module.exports = router;
