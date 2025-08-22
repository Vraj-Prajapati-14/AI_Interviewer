const express = require('express');
const router = express.Router();

// TODO: Import question controller
// const { createQuestion, getQuestions, getQuestion, updateQuestion, deleteQuestion } = require('../controllers/questions');

// Question routes
router.post('/', (req, res) => {
  res.json({ message: 'Create question endpoint - TODO: Implement' });
});

router.get('/', (req, res) => {
  res.json({ message: 'Get questions list endpoint - TODO: Implement' });
});

router.get('/:id', (req, res) => {
  res.json({ message: 'Get question details endpoint - TODO: Implement' });
});

router.put('/:id', (req, res) => {
  res.json({ message: 'Update question endpoint - TODO: Implement' });
});

router.delete('/:id', (req, res) => {
  res.json({ message: 'Delete question endpoint - TODO: Implement' });
});

router.post('/bulk', (req, res) => {
  res.json({ message: 'Bulk create questions endpoint - TODO: Implement' });
});

router.post('/import', (req, res) => {
  res.json({ message: 'Import questions endpoint - TODO: Implement' });
});

router.get('/export', (req, res) => {
  res.json({ message: 'Export questions endpoint - TODO: Implement' });
});

router.get('/categories', (req, res) => {
  res.json({ message: 'Get question categories endpoint - TODO: Implement' });
});

router.post('/categories', (req, res) => {
  res.json({ message: 'Create question category endpoint - TODO: Implement' });
});

module.exports = router;
