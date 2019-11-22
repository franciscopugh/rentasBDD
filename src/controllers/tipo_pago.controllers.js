const pool = require('../config/pool');

const getTipoPagos = async (req, res) => {
    const response = await pool.query('SELECT * FROM tipo_pago ORDER BY id_tipo_pago ASC');
    res.status(200).json(response.rows);
};

const createTipoPagos = async (req,res) => {
    const { tipo } = req.body;
    
    const response = await pool.query('INSERT INTO tipo_pago(tipo) VALUES ($1)', [tipo]);
    console.log(response);
    res.json({
        message: 'Tipo Pago agregado',
        body: {
            Tipo_Pago: { tipo }
        }
    })
};

const updateTipoPago = async (req,res) => {
    const { tipo } = req.body;
    
    const response = await pool.query('UPDATE tipo_pago SET tipo = $1 WHERE id_tipo_pago = $2', [
        tipo,
        req.params.id
    ]);
    console.log(response);
    res.json('Tipo Pago actualizado');
};

module.exports = {
    getTipoPagos,
    createTipoPagos,
    updateTipoPago
}