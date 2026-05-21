const express = require('express');
const { db } = require('../db');
const { authRequired } = require('../middleware/auth');

const router = express.Router();

router.post('/recipes/:id/comments', authRequired, (req, res) => {
  const recipeId = Number(req.params.id);
  const content = req.body.content ? req.body.content.trim() : '';

  if (!content) {
    return res.status(400).json({ error: 'Commentaire vide' });
  }

  db.run(
    'INSERT INTO comments (recipe_id, user_id, content) VALUES (?, ?, ?)',
    [recipeId, req.user.userId, content],
    function (err) {
      if (err) {
        return res.status(500).json({ error: 'Erreur ajout commentaire' });
      }
      return res.status(201).json({ message: 'Commentaire ajoute', commentId: this.lastID });
    }
  );
});

router.delete('/comments/:id', authRequired, (req, res) => {
  const commentId = Number(req.params.id);

  db.get('SELECT * FROM comments WHERE id = ?', [commentId], (err, comment) => {
    if (err) {
      return res.status(500).json({ error: 'Erreur serveur' });
    }
    if (!comment) {
      return res.status(404).json({ error: 'Commentaire introuvable' });
    }
    if (comment.user_id !== req.user.userId) {
      return res.status(403).json({ error: 'Action non autorisee' });
    }

    db.run('DELETE FROM comments WHERE id = ?', [commentId], function (deleteErr) {
      if (deleteErr) {
        return res.status(500).json({ error: 'Erreur suppression commentaire' });
      }
      return res.json({ message: 'Commentaire supprime' });
    });
  });
});

module.exports = router;
