CREATE DATABASE rentas;

CREATE TYPE type_estado_civil AS enum (
    'soltero', 
    'soltera',
    'comprometido',
    'comprometida', 
    'casado', 
    'casada',
    'divorciado',
    'divorciada', 
    'viudo', 
    'viuda',
    'union civil'
);

CREATE TYPE type_medio_pago AS enum (
    'efectivo',
    'credito',
    'debito',
    'otro'    
);
CREATE TABLE estado_pago (
    id_estado_pago SERIAL PRIMARY KEY,
    tipo VARCHAR(30)
);

CREATE TABLE tipo_inmueble (
    id_tipo_inmueble SERIAL PRIMARY KEY,
    tipo VARCHAR(40)
);

CREATE TABLE tipo_pago (
    id_tipo_pago SERIAL PRIMARY KEY,
    tipo VARCHAR(30)
);

CREATE TABLE contribuyente (
    id_contribuyente SERIAL PRIMARY KEY,
    dni int NOT NULL,
    cuil VARCHAR(30) NOT NULL,
    nombre VARCHAR(40) NOT NULL,
    apellido VARCHAR(40) NOT NULL,
    telefono VARCHAR(30),
    estado_civil type_estado_civil
);

CREATE TABLE zona (
    id_zona SERIAL PRIMARY KEY,
    valor_mts_edificado float NOT NULL,
    valor_mts_terreno float NOT NULL
);

CREATE TABLE inmueble (
    id_inmueble SERIAL PRIMARY KEY,
    id_zona int REFERENCES zona(id_zona),
    tipo int REFERENCES tipo_inmueble(id_tipo_inmueble),
    dimension_terreno float NOT NULL,
    dimension_edificado float,
    calle VARCHAR(40),
    nro_calle int,
    piso int, 
    departamento int

);

CREATE TABLE contribuyente_inmueble (
    fecha_desde date PRIMARY KEY,
    fecha_hasta date,
    id_inmueble int,
    id_contribuyente int
);

ALTER TABLE contribuyente_inmueble ADD FOREIGN KEY (id_inmueble) REFERENCES inmueble(id_inmueble);
ALTER TABLE contribuyente_inmueble ADD FOREIGN KEY (id_contribuyente) REFERENCES contribuyente(id_contribuyente);

CREATE TABLE pago (
    id_pago SERIAL PRIMARY KEY,
    id_contribuyente int,
    id_tipo_pago int REFERENCES tipo_pago(id_tipo_pago),
    medio_pago type_medio_pago,
    monto_total float NOT NULL,
    fecha_pago date NOT NULL, 
    descripcion text
);

CREATE TABLE plan_de_pago (
    id_plan_de_pago SERIAL PRIMARY KEY,
    id_contribuyente int,
    fecha date
);

ALTER TABLE plan_de_pago ADD FOREIGN KEY (id_contribuyente) REFERENCES contribuyente(id_contribuyente);

CREATE TABLE detalle_plan_de_pago (
    renglon int PRIMARY KEY ,
    id_plan_de_pago int,
    fecha_vencimiento date NOT NULL,
    cantidad_cuentas int NOT NULL,
    intereses float NOT NULL,
    importe float NOT NULL
);

ALTER TABLE detalle_plan_de_pago ADD FOREIGN KEY (id_plan_de_pago) REFERENCES plan_de_pago(id_plan_de_pago);

CREATE TABLE cuenta (
    id_cuenta SERIAL PRIMARY KEY ,
    renglon int REFERENCES detalle_plan_de_pago(renglon) NOT NULL,
    id_estado int REFERENCES estado_pago(id_estado_pago) NOT NULL,
    id_inmueble int NOT NULL,
    fecha_vencimiento date NOT NULL,
    año int NOT NULL,
    mes int NOT NULL
);

ALTER TABLE cuenta ADD FOREIGN KEY (id_inmueble) REFERENCES inmueble(id_inmueble);

CREATE TABLE zona_importe (
    fecha_desde date PRIMARY KEY,
    id_zona int NOT NULL,
    id_cuenta int NOT NULL,
    fecha_hasta date,
    importe float NOT NULL
);

ALTER TABLE zona_importe ADD FOREIGN KEY (id_zona) REFERENCES zona(id_zona);
ALTER TABLE zona_importe ADD FOREIGN KEY (id_cuenta) REFERENCES cuenta(id_cuenta);

CREATE TABLE servicio (
    id_servicio SERIAL PRIMARY KEY,
    nombre VARCHAR(40) NOT NULL,
    monto float NOT NULL,
    descripcion text
);

CREATE TABLE importe_servicio (
    fecha_desde date PRIMARY KEY,
    id_servicio int,
    id_cuenta int,
    FOREIGN KEY (id_cuenta) REFERENCES cuenta(id_cuenta),
    importe float NOT NULL,
    fecha_hasta date
);

ALTER TABLE importe_servicio ADD FOREIGN KEY (id_servicio) REFERENCES servicio(id_servicio);
ALTER TABLE importe_servicio ADD FOREIGN KEY (id_cuenta) REFERENCES cuenta(id_cuenta);