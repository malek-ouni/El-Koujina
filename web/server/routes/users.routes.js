const express = require('express');
const { db } = require('../db');
const { authRequired } = require('../middleware/auth');

const router = express.Router();

router.get('/me', authRequired, (req, res) => {
  db.get(
    'SELECT id, name, email, bio, photo_url, created_at FROM users WHERE id = ?',
    [req.user.userId],
    (err, user) => {
      if (err) {
        return res.status(500).json({ error: 'Erreur serveur' });
      }
      if (!user) {
        return res.status(404).json({ error: 'Utilisateur introuvable' });
      }
      return res.json(user);
    }
  );
});

router.put('/me', authRequired, (req, res) => {
  const { name, bio, photo_url } = req.body;

  db.run(
    `UPDATE users
     SET name = COALESCE(?, name),
         bio = COALESCE(?, bio),
         photo_url = COALESCE(?, photo_url)
     WHERE id = ?`,
    [name, bio, photo_url, req.user.userId],
    function (err) {
      if (err) {
        return res.status(500).json({ error: 'Impossible de mettre a jour le profil' });
      }
      return res.json({ message: 'Profil mis a jour' });
    }
  );
});

router.get('/:id/recipes', (req, res) => {
  db.all(
    `SELECT r.*, u.name AS author_name
     FROM recipes r
     JOIN users u ON u.id = r.user_id
     WHERE r.user_id = ?
     ORDER BY r.created_at DESC`,
    [Number(req.params.id)],
    (err, rows) => {
      if (err) {
        return res.status(500).json({ error: 'Erreur serveur' });
      }
      return res.json(rows);
    }
  );
});

module.exports = router;
