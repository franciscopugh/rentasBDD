const { Router } = require('express');
const router = Router();
const { getContribuyentes, getContribuyentesConDeudas, getContribuyenteById, createContribuyente, updateContribuyente, deleteContribuyente} = require('../controllers/contribuyente.controllers');


router.get('/contribuyentes', getContribuyentes );
router.get('/contribuyentesDeudas', getContribuyentesConDeudas );
router.get('/contribuyentes/:id',getContribuyenteById);
router.post('/contribuyentes', createContribuyente);
router.put('/contribuyentes/:id', updateContribuyente);
router.delete('/contribuyentes/:id', deleteContribuyente);

module.exports = router;