const express = require('express');
const router = express.Router();
const {
    getLeads,
    getLeadById,
    createLead,
    updateLead,
    deleteLead,
    getStats
} = require('../controllers/leadController');
const { protect } = require('../middleware/authMiddleware');

router.route('/')
    .get(protect, getLeads)
    .post(protect, createLead);

router.get('/stats', protect, getStats);

router.route('/:id')
    .get(protect, getLeadById)
    .put(protect, updateLead)
    .delete(protect, deleteLead);

module.exports = router;
