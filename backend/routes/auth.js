const express = require('express');
const router = express.Router();
const { login, seedAdmin } = require('../controllers/authController');

// Use /api/auth/login to authenticate and receive a JWT.
router.post('/login', login);

// Seed an admin user (only use once or remove in production).
router.post('/seed', seedAdmin);

module.exports = router;
