const { Router } = require('express');
const router = Router();
const {getServicios, getServicioById, createServicio, updateServicio } = require('../controllers/servicio.controllers');

router.get('/servicios', getServicios);
router.get('/servicios/:id',getServicioById);
router.post('/servicios', createServicio);
router.put('/servicios/:id', updateServicio);

module.exports = router;