const { Router } = require('express');
const router = Router();
const { getEstadosPagos, createEstadosPagos, updateEstadoPago } = require('../controllers/estado_pago.controllers');

router.get('/estado_pago', getEstadosPagos);
router.post('/estado_pago', createEstadosPagos);
router.put('/estado_pago/:id', updateEstadoPago);

module.exports = router;