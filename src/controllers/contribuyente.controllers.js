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
    const {dni, cuil, nombre, apellido, telefono, estado_civil, deuda} = req.body;
    
    const response = await pool.query('INSERT INTO contribuyente(dni, cuil, nombre, apellido, telefono, estado_civil, deuda) VALUES ($1, $2, $3, $4, $5, $6)', [dni, cuil, nombre, apellido, telefono, estado_civil]);
    console.log(response);
    res.json({
        message: 'Contribuyente añadido',
        body: {
            Contribuyente: {dni, cuil, nombre, apellido, telefono, estado_civil, deuda}
        }
    })
};

const updateContribuyente = async (req,res) => {
    const {dni, cuil, nombre, apellido, telefono, estado_civil, deuda} = req.body;
    
    const response = await pool.query('UPDATE contribuyente SET dni = $1, cuil = $2, nombre = $3, apellido = $4, telefono = $5, estado_civil = $6 WHERE id_contribuyente = $7', [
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

const deleteContribuyente = async (req,res) => {
    const response = await pool.query('DELETE FROM contribuyente WHERE id_contribuyente= $1', [req.params.id]);
    console.log(response);
    res.json(`Contribuyente ${req.params.id} eliminado`);
};

module.exports = {
    getContribuyentes, 
    getContribuyentesConDeudas,
    getContribuyenteById,
    createContribuyente,
    updateContribuyente,
    deleteContribuyente 
}