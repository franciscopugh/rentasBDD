const { Router } = require('express');
const router = Router();
const { getTipoPagos, createTipoPagos, updateTipoPago} = require('../controllers/tipo_pago.controllers');

router.get('/tipo_pago', getTipoPagos);
router.post('/tipo_pago', createTipoPagos);
router.put('/tipo_pago/:id', updateTipoPago);

module.exports = router;