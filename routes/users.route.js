const express = requires('express');
const router = express.Router();

router.get('/', (req, res) => {
  res.json({ message: 'The route you have accessed: /api/users/' });
});

module.exports = express
