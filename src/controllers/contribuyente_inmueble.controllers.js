const pool = require('../config/pool');

const getContribuyentesInmuebles = async (req, res) => {
    const response = await pool.query('SELECT * FROM contribuyente-inmueble ORDER BY fecha_desde ASC');
    res.status(200).json(response.rows);
};

const createContribuyenteInmueble = async (req,res) => {
    const {fecha_desde, fecha_hasta, id_contribuyente, id_inmueble} = req.body
    
    const response = await pool.query('INSERT INTO contribuyente_inmueble(fecha_desde, fecha_hasta, id_inmueble, id_contribuyente) VALUES ($1, $2, $3, $4)', [fecha_desde, fecha_hasta, id_contribuyente, id_inmueble]);
    console.log(response);
    res.json({
        message: 'Relacion Contribuyente - Inmueble agregada',
        body: {
            Contribuyente_Inmueble: {fecha_desde, fecha_hasta, id_contribuyente, id_inmueble}
        }
    })
};

const updateContribuyenteInmueble = async (req,res) => {
    const {fecha_desde, fecha_hasta} = req.body;
    
    const response = await pool.query('UPDATE contribuyente_inmueble SET fecha_desde = $1, fecha_hasta = $2 WHERE fecha_desde = $3', [
        fecha_desde,
        fecha_hasta,
        req.params.id
    ]);
    console.log(response);
    res.json('Relacion contribuyente - inmueble actualizada');
};

module.exports = {
    getContribuyentesInmuebles,
    createContribuyenteInmueble,
    updateContribuyenteInmueble
}