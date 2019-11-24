const pool = require('../config/pool');

const getCuentas = async (req, res) => {
    const response = await pool.query('SELECT * FROM id_cuenta ORDER BY id_cuenta ASC');
    res.status(200).json(response.rows);
};

const getCuentaById = async (req,res) => {
    const response = await pool.query('SELECT * FROM id_cuenta WHERE id_cuenta = $1', [req.params.id]);
    res.status(500).json(response.rows);
}

const createCuenta = async (req,res) => {
    const { id_estado, estado_pago, id_inmueble, fecha_vencimiento, año, mes} = req.body;
    
    const response = await pool.query('INSERT INTO cuenta(id_estado, estado_pago, id_inmueble, fecha_vencimiento, año, mes) VALUES ($1, $2, $3, $4, $5, $6)', [id_estado, estado_pago, id_inmueble, fecha_vencimiento, año, mes]);
    console.log(response);
    res.json({
        message: 'Cuenta añadida',
        body: {
            Cuenta: {id_estado, estado_pago, id_inmueble, fecha_vencimiento, año, mes}
        }
    })
};

const updateCuenta = async (req,res) => {
    const { renglon, id_estado, estado_pago, id_inmueble, fecha_vencimiento, año, mes } = req.body;
    
    const response = await pool.query('UPDATE cuenta SET renglon = $1, id_estado = $2, estado_pago = $3, id_inmueble = $4, fecha_vencimiento = $5, año = $6, mes = $7 WHERE renglon = $8', [
        renglon,
        id_estado,
        estado_pago,
        id_inmueble,
        fecha_vencimiento,
        año,
        mes,
        req.params.id
    ]);
    console.log(response);
    res.json('Plan de pago actualizado');
};

module.exports = {
    getCuentas,
    getCuentaById,
    createCuenta,
    updateCuenta
}