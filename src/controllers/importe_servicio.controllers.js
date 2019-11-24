const pool = require('../config/pool');

const getImporteServicios = async (req, res) => {
    const response = await pool.query('SELECT * FROM importe_servicio ORDER BY fecha_desde ASC');
    res.status(200).json(response.rows);
};

const getImporteServicioById = async (req,res) => {
    const response = await pool.query('SELECT * FROM importe_servicio WHERE fecha_desde = $1', [req.params.id]);
    res.status(500).json(response.rows);
}

const createImporteServicio = async (req,res) => {
    const { fecha_desde, id_servicio, id_cuenta, importe, fecha_hasta} = req.body;
    
    const response = await pool.query('INSERT INTO importe_servicio(fecha_desde, id_servicio, id_cuenta, importe, fecha_hasta) VALUES ($1, $2, $3, $4, $5, $6)', [fecha_desde, id_servicio, id_cuenta, importe, fecha_hasta]);
    console.log(response);
    res.json({
        message: 'Importe Servicio añadido',
        body: {
            importe_servicio: {fecha_desde, id_servicio, id_cuenta, importe, fecha_hasta}
        }
    })
};

const updateImporteServicio = async (req,res) => {
    const {fecha_desde, id_servicio, id_cuenta, importe, fecha_hasta} = req.body;
    
    const response = await pool.query('UPDATE importe_servicio SET fecha_desde = $1, id_servicio = $2, id_cuenta = $3, importe = $4, fecha_hasta = $5 WHERE fecha_desde = $6', [
        fecha_desde,
        id_servicio,
        id_cuenta,
        importe,
        fecha_hasta,
        req.params.id    
    ]);
    console.log(response);
    res.json('Importe Servicio actualizado');
};

module.exports = {
    getImporteServicios, 
    getImporteServicioById,
    createImporteServicio,
    updateImporteServicio,
}