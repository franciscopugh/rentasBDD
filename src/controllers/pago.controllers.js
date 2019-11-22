const pool = require('../config/pool');

const getPagos = async (req, res) => {
    const response = await pool.query('SELECT * FROM pago ORDER BY id_pago ASC');
    res.status(200).json(response.rows);
};

const getPagoById = async (req,res) => {
    const response = await pool.query('SELECT * FROM pago WHERE id_pago = $1', [req.params.id]);
    res.status(500).json(response.rows);
}

const createPago = async (req,res) => {
    const {id_contribuyente, id_tipo_pago, medio_pago, monto_total, fecha_pago, descripcion} = req.body;
    
    const response = await pool.query('INSERT INTO pago(id_contribuyente, id_tipo_pago, medio_pago, monto_total, fecha_pago, descripcion) VALUES ($1, $2, $3, $4, $5, $6)', [id_contribuyente, id_tipo_pago, medio_pago, monto_total, fecha_pago, descripcion]);
    console.log(response);
    res.json({
        message: 'Pago añadido',
        body: {
            Pago: {id_contribuyente, id_tipo_pago, medio_pago, monto_total, fecha_pago, descripcion}
        }
    })
};

const updatePago = async (req,res) => {
    const {id_contribuyente, id_tipo_pago, medio_pago, monto_total, fecha_pago, descripcion} = req.body;
    
    const response = await pool.query('UPDATE pago SET id_contribuyente = $1, id_tipo_pago = $2, medio_pago = $3, monto_total = $4, fecha_pago = $5, descripcion = $6 WHERE id_pago = $7', [
        id_contribuyente,
        id_tipo_pago,
        medio_pago,
        monto_total,
        fecha_pago,
        descripcion,
        req.params.id
    ]);
    console.log(response);
    res.json('Pago actualizado');
};

module.exports = {
    getPagos,
    getPagoById,
    createPago,
    updatePago
}