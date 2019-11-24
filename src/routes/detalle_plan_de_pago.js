const { Router } = require('express');
const router = Router();
const { getDetallePlanDePagos, getDetallePlanDePagoById, createDetallePlanDePago, updateDetallePlanDePago } = require('../controllers/detalle_plan_de_pago.controllers');

router.get('/detalle_plan_de_pagos', getDetallePlanDePagos);
router.get('/detalle_plan_de_pagos/:id', getDetallePlanDePagoById);
router.post('/detalle_plan_de_pagos', createDetallePlanDePago);
router.put('/detalle_plan_de_pagos/:id', updateDetallePlanDePago);

module.exports = router;