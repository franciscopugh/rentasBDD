const { Router } = require('express');
const router = Router();
const {getPagos, getPagoById, createPago, updatePago} = require('../controllers/pago.controllers');

router.get('/pagos', getPagos);
router.get('/pagos/:id', getPagoById);
router.post('/pagos', createPago);
router.put('/pagos/:id', updatePago);

module.exports = router;