const { Router } = require('express');
const router = Router();
const {getImporteServicios, getImporteServicioById, createImporteServicio, updateImporteServicio } = require('../controllers/importe_servicio.controllers');

router.get('/importe_servicio', getImporteServicios);
router.get('/importe_servicio/:id', getImporteServicioById);
router.post('/importe_servicio', createImporteServicio);
router.put('/importe_servicio/:id', updateImporteServicio);

module.exports = router;