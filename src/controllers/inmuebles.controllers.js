const pool = require('../config/pool');

const getInmuebles = async (req, res) => {
    const response = await pool.query('SELECT * FROM inmueble ORDER BY id_inmueble ASC');
    res.status(200).json(response.rows);
};

const getInmuebleById = async (req,res) => {
    const response = await pool.query('SELECT * FROM inmueble WHERE id_inmueble = $1', [req.params.id]);
    res.status(500).json(response.rows);
}

const createInmueble = async (req,res) => {
    const {id_zona, tipo, dimension_terreno, dimension_edificado, calle, nro_calle, piso, departamento} = req.body;
    
    const response = await pool.query('INSERT INTO inmueble(id_zona, tipo, dimension_terreno, dimension_edificado, calle, nro_calle, piso, departamento) VALUES ($1, $2, $3, $4, $5, $6, $7, $8)', [id_zona, tipo, dimension_terreno, dimension_edificado, calle, nro_cale, piso, departamento]);
    console.log(response);
    res.json({
        message: 'Inmueble añadido',
        body: {
            Inmueble: {id_zona, tipo, dimension_terreno, dimension_edificado, calle, nro_calle, piso, departamento}
        }
    })
};

const updateInmueble = async (req,res) => {
    const {id_zona, tipo, dimension_terreno, dimension_edificado, calle, nro_calle, piso, departamento} = req.body;
    
    const response = await pool.query('UPDATE inmueble SET id_zona = $1, tipo = $2, dimension_terreno = $3, dimension_edificado = $4, calle = $5, nro_calle = $6, piso = $7, departamento = $8 WHERE id_inmueble = $9', [
        id_zona,
        tipo,
        dimension_terreno,
        dimension_edificado,
        calle,
        nro_calle,
        piso,
        departamento,
        req.params.id
    ]);
    console.log(response);
    res.json('Inmueble actualizado');
};

module.exports = {
    getInmuebles, 
    getInmuebleById,
    createInmueble,
    updateInmueble,
}