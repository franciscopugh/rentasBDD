const pool = require('../config/pool');

const getServicios = async (req, res) => {
    const response = await pool.query('SELECT * FROM servicio ORDER BY id_servicio ASC');
    res.status(200).json(response.rows);
};

const getServicioById = async (req,res) => {
    const response = await pool.query('SELECT * FROM servicio WHERE id_servicio = $1', [req.params.id]);
    res.status(500).json(response.rows);
}

const createServicio = async (req,res) => {
    const { nombre, monto, descripcion } = req.body;
    
const response = await pool.query('INSERT INTO servicio(nombre, monto, descripcion) VALUES ($1, $2, $3)', [servicio, monto, descripcion]);
    console.log(response);
    res.json({
        message: 'Servicio añadido',
        body: {
            Servicio: { nombre, monto, descripcion }
        }
    })
};

const updateServicio = async (req,res) => {
    const { nombre, monto, descripcion } = req.body;
    
    const response = await pool.query('UPDATE servicio SET nombre = $1, monto = $2, descripcion = $3 WHERE id_SERVICIO = $4', [
        nombre,
        monto,
        descripcion,
        req.params.id
    ]);
    console.log(response);
    res.json('Servicio actualizado');
};

module.exports = {
    getServicios,
    getServicioById,
    createServicio,
    updateServicio
}