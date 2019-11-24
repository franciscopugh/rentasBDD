const { Router } = require('express');
const router = Router();
const {getPlanDePagos, getPlanDePagoById, createPlanDePago, updatePlanDePago} = require('../controllers/plan_de_pago.controllers');

router.get('/plan_de_pagos', getPlanDePagos);
router.get('/plan_de_pagos/:id', getPlanDePagoById);
router.post('/plan_de_pagos', createPlanDePago);
router.put('/plan_de_pagos/:id', updatePlanDePago);

module.exports = router;