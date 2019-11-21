const { Router } = require('express');
const router = Router();
const { getTipoInmuebles, createTipoInmueble} =  require('../controllers/tipo-inmueble.controllers');

router.get('/tipo_inmuebles', getTipoInmuebles );
router.post('/tipo_inmuebles', createTipoInmueble);

module.exports = router;