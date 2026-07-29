-- =========================================================================
-- SISTEMA DE FARMACIA - PROGRAMA COMERCIAL 2026
-- Script de creación de base de datos para MySQL
-- Orden de creación pensado para respetar las llaves foráneas (1:M)
-- =========================================================================

CREATE DATABASE IF NOT EXISTS farmacia_2026
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE farmacia_2026;

SET FOREIGN_KEY_CHECKS = 0;

-- -------------------------------------------------------------------------
-- Tablas raíz (sin llaves foráneas)
-- -------------------------------------------------------------------------

DROP TABLE IF EXISTS casa_medica;
CREATE TABLE casa_medica (
  id_casa_medica     INT AUTO_INCREMENT PRIMARY KEY,
  nombre_casa_medica  VARCHAR(150) NOT NULL,
  estado_casa_medica  TINYINT(1)   NOT NULL DEFAULT 1,
  createdAt           DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updatedAt           DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

DROP TABLE IF EXISTS presentacion;
CREATE TABLE presentacion (
  id_presentacion     INT AUTO_INCREMENT PRIMARY KEY,
  nombre_presentacion VARCHAR(100) NOT NULL,
  estado_presentacion TINYINT(1)   NOT NULL DEFAULT 1,
  createdAt           DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updatedAt           DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

DROP TABLE IF EXISTS cliente;
CREATE TABLE cliente (
  id_cliente     INT AUTO_INCREMENT PRIMARY KEY,
  nombre_cliente VARCHAR(150) NOT NULL,
  nit_cliente    VARCHAR(20),
  estado_cliente TINYINT(1)   NOT NULL DEFAULT 1,
  createdAt      DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updatedAt      DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

DROP TABLE IF EXISTS roles;
CREATE TABLE roles (
  id_rol     INT AUTO_INCREMENT PRIMARY KEY,
  nombre_rol VARCHAR(100) NOT NULL,
  estado_rol TINYINT(1)   NOT NULL DEFAULT 1,
  createdAt  DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updatedAt  DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

DROP TABLE IF EXISTS metodos_pago;
CREATE TABLE metodos_pago (
  id_metodo_pago     INT AUTO_INCREMENT PRIMARY KEY,
  nombre_metodo_pago VARCHAR(100) NOT NULL,
  cuenta_metodo_pago VARCHAR(100),
  estado_metodo_pago TINYINT(1)   NOT NULL DEFAULT 1,
  createdAt          DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updatedAt          DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- -------------------------------------------------------------------------
-- Tablas con dependencia de primer nivel
-- -------------------------------------------------------------------------

DROP TABLE IF EXISTS proveedor;
CREATE TABLE proveedor (
  id_proveedor                 INT AUTO_INCREMENT PRIMARY KEY,
  nombre_proveedor             VARCHAR(150)   NOT NULL,
  estado_proveedor             TINYINT(1)     NOT NULL DEFAULT 1,
  telefono_proveedor           VARCHAR(20),
  direccion_proveedor          VARCHAR(255),
  correo_proveedor             VARCHAR(150),
  total_adquirido_proveedor    DECIMAL(12,2)  NOT NULL DEFAULT 0,
  cantidad_adquirido_proveedor INT            NOT NULL DEFAULT 0,
  id_casa_medica               INT            NOT NULL,
  createdAt                    DATETIME       NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updatedAt                    DATETIME       NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_proveedor_casa_medica
    FOREIGN KEY (id_casa_medica) REFERENCES casa_medica(id_casa_medica)
    ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB;

DROP TABLE IF EXISTS medicamento;
CREATE TABLE medicamento (
  id_medicamento                INT AUTO_INCREMENT PRIMARY KEY,
  codigo_barras_medicamento     VARCHAR(50) UNIQUE,
  nombre_medicamento            VARCHAR(150)   NOT NULL,
  cantidad_por_paquete          INT            NOT NULL DEFAULT 1,
  precio_mayorista              DECIMAL(10,2)  NOT NULL DEFAULT 0,
  precio_minimo                 DECIMAL(10,2)  NOT NULL DEFAULT 0,
  precio_venta                  DECIMAL(10,2)  NOT NULL DEFAULT 0,
  componente_activo             VARCHAR(150),
  estado_medicamento            TINYINT(1)     NOT NULL DEFAULT 1,
  venta_libre                   TINYINT(1)     NOT NULL DEFAULT 1,
  existencia_total_medicamento  INT            NOT NULL DEFAULT 0,
  id_presentacion                INT           NOT NULL,
  createdAt                     DATETIME       NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updatedAt                     DATETIME       NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_medicamento_presentacion
    FOREIGN KEY (id_presentacion) REFERENCES presentacion(id_presentacion)
    ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB;

DROP TABLE IF EXISTS usuarios;
CREATE TABLE usuarios (
  id_usuario        INT AUTO_INCREMENT PRIMARY KEY,
  usuario           VARCHAR(50)  NOT NULL UNIQUE,
  password          VARCHAR(255) NOT NULL,
  nombre_usuario    VARCHAR(150) NOT NULL,
  telefono_usuario  VARCHAR(20),
  correo_usuario    VARCHAR(150),
  dpi_usuario       VARCHAR(20),
  estado_usuario    TINYINT(1)   NOT NULL DEFAULT 1,
  id_rol            INT          NOT NULL,
  createdAt         DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updatedAt         DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_usuarios_rol
    FOREIGN KEY (id_rol) REFERENCES roles(id_rol)
    ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB;

-- -------------------------------------------------------------------------
-- Tablas con dependencia de segundo nivel
-- -------------------------------------------------------------------------

DROP TABLE IF EXISTS lote;
CREATE TABLE lote (
  id_lote            INT AUTO_INCREMENT PRIMARY KEY,
  fecha_vencimiento  DATE          NOT NULL,
  fecha_produccion   DATE,
  precio_lote        DECIMAL(10,2) NOT NULL DEFAULT 0,
  estado_lote        TINYINT(1)    NOT NULL DEFAULT 1,
  existencia_lote    INT           NOT NULL DEFAULT 0,
  id_medicamento     INT           NOT NULL,
  createdAt          DATETIME      NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updatedAt          DATETIME      NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_lote_medicamento
    FOREIGN KEY (id_medicamento) REFERENCES medicamento(id_medicamento)
    ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB;

DROP TABLE IF EXISTS compra;
CREATE TABLE compra (
  id_compra      INT AUTO_INCREMENT PRIMARY KEY,
  fecha_compra   DATE          NOT NULL,
  total_compra   DECIMAL(12,2) NOT NULL DEFAULT 0,
  estado_compra  TINYINT(1)    NOT NULL DEFAULT 1,
  id_proveedor   INT           NOT NULL,
  createdAt      DATETIME      NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updatedAt      DATETIME      NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_compra_proveedor
    FOREIGN KEY (id_proveedor) REFERENCES proveedor(id_proveedor)
    ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB;

DROP TABLE IF EXISTS venta;
CREATE TABLE venta (
  id_venta      INT AUTO_INCREMENT PRIMARY KEY,
  fecha_venta   DATE          NOT NULL DEFAULT (CURRENT_DATE),
  estado_venta  TINYINT(1)    NOT NULL DEFAULT 1,
  total_venta   DECIMAL(12,2) NOT NULL DEFAULT 0,
  id_usuario    INT           NOT NULL,
  id_cliente    INT           NOT NULL,
  createdAt     DATETIME      NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updatedAt     DATETIME      NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_venta_usuario
    FOREIGN KEY (id_usuario) REFERENCES usuarios(id_usuario)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_venta_cliente
    FOREIGN KEY (id_cliente) REFERENCES cliente(id_cliente)
    ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB;

-- -------------------------------------------------------------------------
-- Tablas de detalle (dependencia de tercer nivel)
-- -------------------------------------------------------------------------

DROP TABLE IF EXISTS detalle_compra;
CREATE TABLE detalle_compra (
  id_detalle_compra  INT AUTO_INCREMENT PRIMARY KEY,
  id_compra          INT           NOT NULL,
  id_proveedor       INT           NOT NULL,
  id_medicamento     INT           NOT NULL,
  cantidad_compra    INT           NOT NULL,
  subtotal_compra    DECIMAL(12,2) NOT NULL DEFAULT 0,
  estado_compra      TINYINT(1)    NOT NULL DEFAULT 1,
  createdAt          DATETIME      NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updatedAt          DATETIME      NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_detalle_compra_compra
    FOREIGN KEY (id_compra) REFERENCES compra(id_compra)
    ON UPDATE CASCADE ON DELETE CASCADE,
  CONSTRAINT fk_detalle_compra_proveedor
    FOREIGN KEY (id_proveedor) REFERENCES proveedor(id_proveedor)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_detalle_compra_medicamento
    FOREIGN KEY (id_medicamento) REFERENCES medicamento(id_medicamento)
    ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB;

DROP TABLE IF EXISTS detalle_venta;
CREATE TABLE detalle_venta (
  id_detalle_venta        INT AUTO_INCREMENT PRIMARY KEY,
  cantidad_detalle_venta  INT           NOT NULL,
  subtotal_detalle_venta  DECIMAL(12,2) NOT NULL DEFAULT 0,
  estado_detalle_venta    TINYINT(1)    NOT NULL DEFAULT 1,
  id_medicamento          INT           NOT NULL,
  id_venta                INT           NOT NULL,
  createdAt               DATETIME      NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updatedAt               DATETIME      NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_detalle_venta_medicamento
    FOREIGN KEY (id_medicamento) REFERENCES medicamento(id_medicamento)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_detalle_venta_venta
    FOREIGN KEY (id_venta) REFERENCES venta(id_venta)
    ON UPDATE CASCADE ON DELETE CASCADE
) ENGINE=InnoDB;

DROP TABLE IF EXISTS detalle_metodos_pago;
CREATE TABLE detalle_metodos_pago (
  id_detalle_metodos_pago       INT AUTO_INCREMENT PRIMARY KEY,
  cantidad_detalle_metodos_pago DECIMAL(12,2) NOT NULL,
  estado_detalle_metodos_pago   TINYINT(1)    NOT NULL DEFAULT 1,
  id_venta                      INT           NOT NULL,
  id_metodo_pago                INT           NOT NULL,
  createdAt                     DATETIME      NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updatedAt                     DATETIME      NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_detalle_metodos_pago_venta
    FOREIGN KEY (id_venta) REFERENCES venta(id_venta)
    ON UPDATE CASCADE ON DELETE CASCADE,
  CONSTRAINT fk_detalle_metodos_pago_metodo
    FOREIGN KEY (id_metodo_pago) REFERENCES metodos_pago(id_metodo_pago)
    ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB;

SET FOREIGN_KEY_CHECKS = 1;

DROP TABLE IF EXISTS descuento;
CREATE TABLE descuento (
  id_descuento      INT AUTO_INCREMENT PRIMARY KEY,
  nombre_descuento  VARCHAR(150)  NOT NULL,
  tipo_descuento    ENUM('porcentaje','monto_fijo') NOT NULL,
  valor_descuento   DECIMAL(10,2) NOT NULL,
  id_medicamento    INT           NULL, -- NULL = promoción global (todos los medicamentos)
  fecha_inicio      DATE          NOT NULL,
  fecha_fin         DATE          NOT NULL,
  estado_descuento  TINYINT(1)    NOT NULL DEFAULT 1,
  createdAt         DATETIME      NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updatedAt         DATETIME      NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_descuento_medicamento
    FOREIGN KEY (id_medicamento) REFERENCES medicamento(id_medicamento)
    ON UPDATE CASCADE ON DELETE CASCADE
) ENGINE=InnoDB;

-- =========================================================================
-- DATOS INICIALES (catálogos básicos para empezar a trabajar)
-- =========================================================================

INSERT INTO roles (nombre_rol) VALUES
  ('Administrador'),
  ('Vendedor'),
  ('Bodeguero');

INSERT INTO metodos_pago (nombre_metodo_pago, cuenta_metodo_pago) VALUES
  ('Efectivo', NULL),
  ('Tarjeta de crédito', NULL),
  ('Tarjeta de débito', NULL),
  ('Transferencia bancaria', NULL);

INSERT INTO presentacion (nombre_presentacion) VALUES
  ('Tableta'),
  ('Cápsula'),
  ('Jarabe'),
  ('Suspensión'),
  ('Inyectable'),
  ('Crema / Ungüento');

-- Usuario administrador de ejemplo (password: admin123, ya hasheado con bcrypt).
-- Si prefieres crearlo desde la aplicación, elimina este INSERT.
INSERT INTO usuarios (usuario, password, nombre_usuario, estado_usuario, id_rol) VALUES
  ('admin', '$2a$10$Ycnr.YYiQAWWTq5QbKcCqOIBz1.KUf/XCmkxssl3Oz7ofY2UOO6O.', 'Administrador General', 1, 1);


