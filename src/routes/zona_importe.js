const { Router } = require('express');
const router = Router();
const { getZonaImporte, getZonaImporteById, createZonaImporte, updateZonaImporte} = require('../controllers/zona_importe.controllers');

router.get('/zona_importe', getZonaImporte);
router.get('/zona_importe/:id', getZonaImporteById);
router.post('/zona_importe', createZonaImporte);
router.put('/zona_importe/:id', updateZonaImporte);

module.exports = router;