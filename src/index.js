const express = require('express');
const app = express();
const morgan = require('morgan');

// Settings
app.set('port', 4000);

// Middlewares
app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({extends:false}));

// Routes
app.use(require('./routes/contribuyentes'));
app.use(require('./routes/inmuebles'));
app.use(require('./routes/tipo_inmuebles'));
app.use(require('./routes/zonas'));
app.use(require('./routes/contribuyente_inmueble'));
app.use(require('./routes/estado_pago'));
app.use(require('./routes/tipo_pago'));
app.use(require('./routes/pago'));
app.use(require('./routes/plan_de_pago'));
app.use(require('./routes/detalle_plan_de_pago'));
app.use(require('./routes/cuenta'));
app.use(require('./routes/servicio'));
app.use(require('./routes/importe_servicio'));
app.use(require('./routes/zona_importe'));

// Server
app.listen(app.get('port'), () => {
    console.log('Server on port', app.get('port'));
});