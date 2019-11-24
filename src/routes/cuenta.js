const { Router } = require('express');
const router = Router();
const {getCuentas, getCuentaById, createCuenta, updateCuenta } = require('../controllers/cuenta.controllers');

router.get('/cuentas', getCuentas );
router.get('/cuentas/:id',getCuentaById);
router.post('/cuentas', createCuenta);
router.put('/cuentas/:id', updateCuenta);

module.exports = router;