const pool = require('../config/pool');

const getContribuyentes = async (req, res) => {
    const response = await pool.query('SELECT * FROM contribuyente ORDER BY id_contribuyente ASC');
    res.status(200).json(response.rows);
};

const getContribuyentesConDeudas = async (req, res) => {
    const response = await pool.query('SELECT * FROM contribuyente ORDER BY id_contribuyente ASC');
    res.status(200).json(response.rows);
};

const getContribuyenteById = async (req,res) => {
    const response = await pool.query('SELECT * FROM contribuyente WHERE id_contribuyente = $1', [req.params.id]);
    res.status(500).json(response.rows);
}

const createContribuyente = async (req,res) => {
    const {dni, cuil, nombre, apellido, telefono, estado_civil} = req.body;
    
    const response = await pool.query('INSERT INTO contribuyente(dni, cuil, nombre, apellido, telefono, estado_civil) VALUES ($1, $2, $3, $4, $5, $6)', [dni, cuil, nombre, apellido, telefono, estado_civil]);
    console.log(response);
    res.json({
        message: 'Contribuyente añadido',
        body: {
            Contribuyente: {dni, cuil, nombre, apellido, telefono, estado_civil}
        }
    })
};

const updateContribuyente = async (req,res) => {
    const {id_contribuyente, dni, cuil, nombre, apellido, telefono, estado_civil } = req.body;
    
    const response = await pool.query('UPDATE contribuyente SET id_contribuyente = $1, dni = $2, cuil = $3, nombre = $4, apellido = $5, telefono = $6, estado_civil = $7 WHERE id_contribuyente = $8', [
        id_contribuyente,
        dni,
        cuil,
        nombre,
        apellido,
        telefono,
        estado_civil,
        req.params.id
    ]);
    console.log(response);
    res.json('Contribuyente actualizado');
};

module.exports = {
    getContribuyentes, 
    getContribuyentesConDeudas,
    getContribuyenteById,
    createContribuyente,
    updateContribuyente
}