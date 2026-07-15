const express = require('express');
const router = express.Router();
const usersController = require('../controllers/users.controller');

router.get('/:gov_id/home', usersController.getHome);

module.exports = router;
