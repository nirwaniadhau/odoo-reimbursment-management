const express = require('express');
const router = express.Router();

// Import route files here
// const userRoutes = require('./userRoutes');
// const reimbursementRoutes = require('./reimbursementRoutes');

// Mount routes
// router.use('/users', userRoutes);
// router.use('/reimbursements', reimbursementRoutes);

router.get('/', (req, res) => {
  res.json({ message: 'API is running' });
});

module.exports = router;
