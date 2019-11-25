const pool = require('../config/pool');

const getContribuyentes = async (req, res) => {
    const consult = await pool.query('SELECT * FROM contribuyente ORDER BY id_contribuyente ASC'); 
    const response = consult.rows;
    res.render('contribuyentes/all-contribuyentes', { response });
};

const getContribuyenteById = async (req,res) => {
    const consult = await pool.query('SELECT * FROM contribuyente WHERE id_contribuyente = $1', [req.params.id]);
    const response = consult.rows;
    res.render('contribuyentes/edit-contribuyente', {response});
}

const createContribuyente = async (req,res) => {
    const {dni, cuil, nombre, apellido, telefono, estado_civil} = req.body;
    
    await pool.query('INSERT INTO contribuyente(dni, cuil, nombre, apellido, telefono, estado_civil) VALUES ($1, $2, $3, $4, $5, $6)', [dni, cuil, nombre, apellido, telefono, estado_civil]);
   
    res.render('index.hbs');
};

const updateContribuyente = async (req,res) => {
    const {id_contribuyente, dni, cuil, nombre, apellido, telefono, estado_civil } = req.body;
    
     await pool.query('UPDATE contribuyente SET id_contribuyente = $1, dni = $2, cuil = $3, nombre = $4, apellido = $5, telefono = $6, estado_civil = $7 WHERE id_contribuyente = $8', [
        id_contribuyente,
        dni,
        cuil,
        nombre,
        apellido,
        telefono,
        estado_civil,
        req.params.id
    ]);
    
    res.render('index.hbs');
};

module.exports = {
    getContribuyentes, 
    getContribuyenteById,
    createContribuyente,
    updateContribuyente
}