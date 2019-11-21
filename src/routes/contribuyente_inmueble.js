const { Router } = require('express');
const router = Router();
const {getContribuyentesInmuebles, createContribuyenteInmueble, updateContribuyenteInmueble} = require('../controllers/contribuyente_inmueble.controllers');

router.get('/contribuyente-inmueble', getContribuyentesInmuebles);
router.post('/contribuyente-inmueble', createContribuyenteInmueble);
router.put('/contribuyente-inmueble/:id', updateContribuyenteInmueble);

module.exports = router;