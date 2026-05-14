const express = require('express');
const router = express.Router();
const { getTeacherPositions, createTeacherPosition } = require('../controllers/teacherPosition.controller');

router.get('/', getTeacherPositions);
router.post('/', createTeacherPosition);

module.exports = router;
