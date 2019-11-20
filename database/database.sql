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
    PRIMARY KEY id_estado_pago SERIAL,
    tipo VARCHAR(30)
);

CREATE TABLE tipo_inmueble (
    PRIMARY KEY id_tipo_inmueble SERIAL,
    tipo VARCHAR(40)
);

CREATE TABLE tipo_pago (
    PRIMARY KEY id_tipo_pago SERIAL ,
    tipo VARCHAR(30)
);

CREATE TABLE contribuyente (
    PRIMARY KEY id_contribuyente SERIAL,
    dni int NOT NULL,
    cuil VARCHAR(30) NOT NULL,
    nombre VARCHAR(40) NOT NULL,
    apellido VARCHAR(40) NOT NULL,
    telefono VARCHAR(30),
    estado_civil type_estado_civil,
);

CREATE TABLE zona (
    PRIMARY KEY id_zona SERIAL ,
    valor_mts_edificado float NOT NULL,
    valor_mts_terreno float NOT NULL
);

CREATE TABLE inmueble (
    PRIMARY KEY id_inmueble SERIAL,
    id_zona int REFERENCES zona(id_zona),
    tipo int REFERENCES tipo_inmueble(id_tipo_inmueble),
    dimension_terreno float NOT NULL,
    dimension_edificado float,
    calle VARCHAR(40),
    nro_cale int,
    piso int, 
    departamento int

);

CREATE TABLE contribuyente_inmueble (
    PRIMARY KEY fecha_desde date,
    PRIMARY KEY fecha_hasta date,
    FOREIGN KEY (id_inmueble) REFERENCES inmueble(id_inmueble),
    FOREIGN KEY (id_contribuyente) REFERENCES contribuyente(id_contribuyente)
);

CREATE TABLE pago (
    PRIMARY KEY id_pago SERIAL,
    FOREIGN KEY (id_contribuyente) REFERENCES contribuyente(id_contribuyente),
    id_tipo_pago int REFERENCES tipo_pago(id_tipo_pago),
    medio_pago type_medio_pago,
    monto_total float NOT NULL,
    fecha_pago date NOT NULL, 
    descripcion text
);

CREATE TABLE plan_de_pago (
    PRIMARY KEY id_plan_de_pago SERIAL,
    FOREIGN KEY (id_contribuyente) REFERENCES contribuyente(id_contribuyente),
    cantidad_cuentas int NOT NULL,
    intereses float NOT NULL,
    importe float NOT NULL, 
    fecha_creacion date,
    fecha_vencimiento date,

);

CREATE TABLE cuenta (
    PRIMARY KEY id_cuenta SERIAL,
    FOREIGN KEY (Id_inmueble) REFERENCES inmueble(id_inmueble),
    id_estado int REFERENCES estado_pago(id_estado_pago),
    fecha_vencimiento date NOT NULL,
    año int NOT NULL,
    mes int NOT NULL
);

CREATE TABLE zona_importe (
    PRIMARY KEY fecha_desde date,
    PRIMARY KEY fecha_hasta date,
    FOREIGN KEY (id_zona) REFERENCES zona(id_zona),
    FOREIGN KEY (id_cuenta) REFERENCES cuenta(id_cuenta),
    importe float NOT NULL,
);

CREATE TABLE servicio (
    PRIMARY KEY id_servicio SERIA ,
    nombre VARCHAR(40) NOT NULL,
    monto float NOT NULL,
    descripcion text
);

CREATE TABLE importe_servicio (
    PRIMARY KEY fecha_desde date,
    PRIMARY KEY fecha_hasta date,
    FOREIGN KEY (id_servicio) REFERENCES servicio(id_servicio),
    FOREIGN KEY (id_cuenta) REFERENCES cuenta(id_cuenta),
    importe float NOT NULL,
);