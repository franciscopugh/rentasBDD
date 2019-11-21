const { Router } = require('express');
const router = Router();
const { getZonas, updateZona, createZona } = require ('../controllers/zona.controllers');

router.get('/zonas', getZonas);
router.post('/zonas', createZona);
router.put('/zonas/:id', updateZona);

module.exports = router;