const express = require('express');
const router = express.Router();

// TODO: Import user controller
// const { getProfile, updateProfile, deleteAccount, changePassword } = require('../controllers/users');

// User routes
router.get('/profile', (req, res) => {
  res.json({ message: 'Get user profile endpoint - TODO: Implement' });
});

router.put('/profile', (req, res) => {
  res.json({ message: 'Update user profile endpoint - TODO: Implement' });
});

router.delete('/account', (req, res) => {
  res.json({ message: 'Delete account endpoint - TODO: Implement' });
});

router.put('/password', (req, res) => {
  res.json({ message: 'Change password endpoint - TODO: Implement' });
});

router.get('/dashboard', (req, res) => {
  res.json({ message: 'Get dashboard data endpoint - TODO: Implement' });
});

router.get('/notifications', (req, res) => {
  res.json({ message: 'Get notifications endpoint - TODO: Implement' });
});

router.put('/notifications/read', (req, res) => {
  res.json({ message: 'Mark notifications as read endpoint - TODO: Implement' });
});

module.exports = router;
