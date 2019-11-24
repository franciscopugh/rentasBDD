const pool = require('../config/pool');

const getDetallePlanDePagos = async (req, res) => {
    const response = await pool.query('SELECT * FROM detalle_plan_de_pago ORDER BY renglon ASC');
    res.status(200).json(response.rows);
};

const getDetallePlanDePagoById = async (req,res) => {
    const response = await pool.query('SELECT * FROM detalle_plan_de_pago WHERE renglon = $1', [req.params.id]);
    res.status(500).json(response.rows);
}

const createDetallePlanDePago = async (req,res) => {
    const { renglon, id_plan_de_pago, fecha_vencimiento, cantidad_cuentas, intereses, importe } = req.body;
    
    const response = await pool.query('INSERT INTO detalle_plan_de_pago(renglon, id_plan_de_pago, fecha_vencimiento, cantidad_cuentas, intereses, importe) VALUES ($1, $2, $3, $4, $5, $6)', [renglon, id_plan_de_pago, fecha_vencimiento, cantidad_cuentas, intereses, importe ]);
    console.log(response);
    res.json({
        message: 'Detalle Plan de Pago añadido',
        body: {
            Detalle_Plan_De_Pago: {renglon, id_plan_de_pago, fecha_vencimiento, cantidad_cuentas, intereses, importe}
        }
    })
};

const updateDetallePlanDePago = async (req,res) => {
    const { renglon, id_plan_de_pago, fecha_vencimiento, cantidad_cuentas, intereses, importe } = req.body;
    
    const response = await pool.query('UPDATE detalle_plan_de_pago SET renglon = $1, id_plan_de_pago = $2, fecha_vencimiento = $3, cantidad_cuentas = $4, intereses = $5, importe = $6 WHERE renglon = $7', [
        renglon,
        id_plan_de_pago,
        fecha_vencimiento,
        cantidad_cuentas,
        intereses,
        importe,
        req.params.id
    ]);
    console.log(response);
    res.json('Detalle de Plan de pago actualizado');
};

module.exports = {
    getDetallePlanDePagos,
    getDetallePlanDePagoById,
    createDetallePlanDePago,
    updateDetallePlanDePago
}