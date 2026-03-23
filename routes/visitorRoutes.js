const express = require('express');
const router = express.Router();

// 🔥 YAHAN FIX HAI


const {
    addVisitor,
    getStats,
    getAllVisitors,
    exitVisitor,
    getReport
} = require('../controllers/visitorController');

router.post('/add', addVisitor);
router.get('/stats/:user_id', getStats);

router.get('/report/:user_id/:date', getReport);
router.get('/all/:user_id', getAllVisitors);
router.put('/exit/:id', exitVisitor);

module.exports = router;