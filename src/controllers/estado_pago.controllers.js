const pool = require('../config/pool');

const getEstadosPagos = async (req, res) => {
    const response = await pool.query('SELECT * FROM estado_pago ORDER BY id_estado_pago ASC');
    res.status(200).json(response.rows);
};

const createEstadosPagos = async (req,res) => {
    const { tipo } = req.body;
    
    const response = await pool.query('INSERT INTO estado_pago(tipo) VALUES ($1)', [tipo]);
    console.log(response);
    res.json({
        message: 'Estado Pago agregado',
        body: {
            Estado_Pago: { tipo }
        }
    })
};

const updateEstadoPago = async (req,res) => {
    const { tipo } = req.body;
    
    const response = await pool.query('UPDATE estado_pago SET tipo = $1 WHERE id_estado_pago = $2', [
        tipo,
        req.params.id
    ]);
    console.log(response);
    res.json('Estado Pago actualizado');
};

module.exports = {
    getEstadosPagos,
    createEstadosPagos,
    updateEstadoPago
}