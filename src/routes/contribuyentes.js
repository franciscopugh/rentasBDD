const { Router } = require('express');
const router = Router();
const { getContribuyentes, getContribuyentesConDeudas, getContribuyenteById, createContribuyente, updateContribuyente} = require('../controllers/contribuyente.controllers');

router.get('/contribuyentes', getContribuyentes );
router.get('/contribuyentesDeudas', getContribuyentesConDeudas );
router.get('/contribuyentes/:id',getContribuyenteById);
router.post('/contribuyentes', createContribuyente);
router.put('/contribuyentes/:id', updateContribuyente);

module.exports = router;