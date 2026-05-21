const express = require('express');
const { db } = require('../db');
const { authRequired } = require('../middleware/auth');

const router = express.Router();

router.post('/recipes/:id/like', authRequired, (req, res) => {
  const recipeId = Number(req.params.id);

  db.get(
    'SELECT id FROM likes WHERE recipe_id = ? AND user_id = ?',
    [recipeId, req.user.userId],
    (err, existingLike) => {
      if (err) {
        return res.status(500).json({ error: 'Erreur serveur' });
      }

      if (existingLike) {
        db.run(
          'DELETE FROM likes WHERE recipe_id = ? AND user_id = ?',
          [recipeId, req.user.userId],
          function (deleteErr) {
            if (deleteErr) {
              return res.status(500).json({ error: 'Erreur serveur' });
            }
            return res.json({ message: 'Like retire', liked: false });
          }
        );
      } else {
        db.run(
          'INSERT INTO likes (recipe_id, user_id) VALUES (?, ?)',
          [recipeId, req.user.userId],
          function (insertErr) {
            if (insertErr) {
              return res.status(500).json({ error: 'Erreur serveur' });
            }
            return res.status(201).json({ message: 'Like ajoute', liked: true });
          }
        );
      }
    }
  );
});

module.exports = router;
