const { Router } = require('express');
const router = Router();
const { getContribuyentes, getContribuyenteById, createContribuyente, updateContribuyente} = require('../controllers/contribuyente.controllers');

router.get('/contribuyentes',getContribuyentes);
router.get('/contribuyentes/:id',getContribuyenteById);
router.post('/contribuyentes', createContribuyente);
router.put('/contribuyentes/:id', updateContribuyente);

// Nav Routes
router.get('/agregar-contribuyentes', (req, res) => { 
    res.render('contribuyentes/new-contribuyente');
});

router.get('/editar-contribuyentes', (req, res) => {
    res.render('contribuyentes/edit-contribuyente');
})
module.exports = router;