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

// Server
app.listen(app.get('port'), () => {
    console.log('Server on port', app.get('port'));
});