const pool = require('../config/pool');

const getPlanDePagos = async (req, res) => {
    const response = await pool.query('SELECT * FROM plan_de_pago ORDER BY id_plan_de_pago ASC');
    res.status(200).json(response.rows);
};

const getPlanDePagoById = async (req,res) => {
    const response = await pool.query('SELECT * FROM plan_de_pago WHERE id_plan_de_pago = $1', [req.params.id]);
    res.status(500).json(response.rows);
}

const createPlanDePago = async (req,res) => {
    const { id_contribuyente, fecha } = req.body;
    
    const response = await pool.query('INSERT INTO plan_de_pago(id_contribuyente, fecha) VALUES ($1, $2)', [id_contribuyente,fecha]);
    console.log(response);
    res.json({
        message: 'Plan de Pago añadido',
        body: {
            Plan_de_Pago: {id_contribuyente, fecha}
        }
    })
};

const updatePlanDePago = async (req,res) => {
    const {id_contribuyente, fecha} = req.body;
    
    const response = await pool.query('UPDATE plan_de_pago SET id_contribuyente = $1, fecha = $2 WHERE id_plan_de_pago = $3', [
        id_contribuyente,
        fecha,
        req.params.id
    ]);
    console.log(response);
    res.json('Plan de pago actualizado');
};

module.exports = {
    getPlanDePagos,
    getPlanDePagoById,
    createPlanDePago,
    updatePlanDePago
}