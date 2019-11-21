const pool = require ('../config/pool');

const getZonas = async (req, res) => {
    const response = await pool.query('SELECT * FROM zona ORDER BY id_zona ASC');
    res.status(200).json(response.rows);
};

const createZona= async (req,res) => {
    const {valor_mts_edificado, valor_mts_terreno} = req.body
    
    const response = await pool.query('INSERT INTO zona(valor_mts_edificado, valor_mts_terreno) VALUES ($1, $2)', [valor_mts_edificado, valor_mts_terreno]);
    console.log(response);
    res.json({
        message: 'Zona agregada',
        body: {
            Zona: {valor_mts_edificado, valor_mts_terreno}
        }
    })
};

const updateZona = async (req,res) => {
    const {valor_mts_edificado, valor_mts_terreno} = req.body;
    
    const response = await pool.query('UPDATE zona SET valor_mts_edificado = $1, valor_mts_terreno = $2 WHERE id_zona = $3', [
        valor_mts_edificado,
        valor_mts_terreno,
        req.params.id
    ]);
    console.log(response);
    res.json('Zona actualizado');
};

module.exports = {
    getZonas, 
    createZona,
    updateZona
}