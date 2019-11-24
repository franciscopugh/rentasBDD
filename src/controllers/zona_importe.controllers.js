const pool = require('../config/pool');

const getZonaImporte = async (req, res) => {
    const response = await pool.query('SELECT * FROM zona_importe ORDER BY fecha_desde ASC');
    res.status(200).json(response.rows);
};

const getZonaImporteById = async (req,res) => {
    const response = await pool.query('SELECT * FROM zona_importe WHERE fecha_desde = $1', [req.params.id]);
    res.status(500).json(response.rows);
}

const createZonaImporte = async (req,res) => {
    const { fecha_desde, id_zona, id_cuenta, importe, fecha_hasta} = req.body;
    
    const response = await pool.query('INSERT INTO importe_servicio(fecha_desde, id_zona, id_cuenta, importe, fecha_hasta) VALUES ($1, $2, $3, $4, $5, $6)', [fecha_desde, id_zona, id_cuenta, importe, fecha_hasta]);
    console.log(response);
    res.json({
        message: 'Importe Zona añadido',
        body: {
            importe_zona: {fecha_desde, id_zona, id_cuenta, importe, fecha_hasta}
        }
    })
};

const updateZonaImporte = async (req,res) => {
    const {fecha_desde, id_zona, id_cuenta, importe, fecha_hasta} = req.body;
    
    const response = await pool.query('UPDATE zona_importe SET fecha_desde = $1, id_zona = $2, id_cuenta = $3, importe = $4, fecha_hasta = $5 WHERE fecha_desde = $6', [
        fecha_desde,
        id_zona,
        id_cuenta,
        importe,
        fecha_hasta,
        req.params.id    
    ]);
    console.log(response);
    res.json('Zona importe actualizado');
};

module.exports = {
    getZonaImporte, 
    getZonaImporteById,
    createZonaImporte,
    updateZonaImporte,
}