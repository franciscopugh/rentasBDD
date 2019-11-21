const pool = require ('../config/pool');

const getTipoInmuebles = async (req, res) => {
    const response = await pool.query('SELECT * FROM tipo_inmueble ORDER BY id_tipo_inmueble ASC');
    res.status(200).json(response.rows);
};

const createTipoInmueble= async (req,res) => {
    const {tipo} = req.body
    const response = await pool.query('INSERT INTO tipo_inmueble(tipo) VALUES ($1)', [tipo]);
    console.log(response);
    res.json({
        message: 'Tipo inmueble añadido',
        body: {
            tipo_inmueble: {tipo}
        }
    })
};

module.exports = {
    getTipoInmuebles, 
    createTipoInmueble,
}