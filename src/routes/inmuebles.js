const {Router} = require('express');
const router = Router();
const { getInmuebles, getInmuebleById, createInmueble, updateInmueble } = require('../controllers/inmuebles.controllers');

router.get('/inmuebles', getInmuebles);
router.get('/inmuebles/:id', getInmuebleById);
router.post('/inmuebles', createInmueble);
router.put('/inmuebles/:id', updateInmueble);

module.exports = router;