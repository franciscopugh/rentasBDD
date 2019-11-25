const express = require('express');
const exphbs = require('express-handlebars');
const path = require('path');
const methodOverride = require('method-override');
const flash = require('connect-flash');
const session = require('express-session');
const morgan = require('morgan');
const app = express();

// Settings
app.set('port', 4010);
app.set('views', path.join(__dirname, 'views'));
app.engine('.hbs', exphbs({
    defaultLayout: 'main',
    layoutsDir: path.join(app.get('views'), 'layouts'),
    partialsDir: path.join(app.get('views'), 'partials'),
    extname: '.hbs'
  }));
  app.set('view engine', '.hbs');
  

// Middlewares
app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({extends:false}));
app.use(methodOverride('_method'));
app.use(session({
  secret: 'secret',
  resave: true,
  saveUninitialized: true
}));
app.use(flash());

app.use((req, res, next) => {
    res.locals.success_msg = req.flash('success_msg');
    res.locals.error_msg = req.flash('error_msg');
    res.locals.error = req.flash('error');
    res.locals.user = req.user || null;
    next();
  });

// Routes
app.use(require('./routes/index'))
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

// Static Files
app.use(express.static(path.join(__dirname, 'public')));

// Server
app.listen(app.get('port'), () => {
    console.log('Server on port', app.get('port'));
});