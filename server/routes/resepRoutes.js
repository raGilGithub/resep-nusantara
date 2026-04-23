const express = require('express');
const router = express.Router();
const { getAllResep, getResepDetail, createResep, deleteResep } = require('../controllers/resepController');
const validateResep = require('../middlewares/validateResep');

router.get('/', getAllResep);
router.get('/:id', getResepDetail);
router.post('/', validateResep, createResep);
router.delete('/:id', deleteResep);

module.exports = router;