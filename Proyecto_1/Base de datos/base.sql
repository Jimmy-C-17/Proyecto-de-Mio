-- ---
-- 0. CONFIGURACIÓN INICIAL
-- ---
CREATE DATABASE IF NOT EXISTS Abril;
USE Abril;

-- Desactivamos la revisión de llaves foráneas para poder borrar tablas sin problemas
SET FOREIGN_KEY_CHECKS=0;

-- ---
-- 1. LIMPIEZA DE TABLAS
-- ---
DROP TABLE IF EXISTS chofer;
DROP TABLE IF EXISTS vehiculo;
DROP TABLE IF EXISTS ruta;
DROP TABLE IF EXISTS variable_operativa;
DROP TABLE IF EXISTS asignacion;
DROP TABLE IF EXISTS reporte;
DROP TABLE IF EXISTS usuario; -- (Nueva)
DROP TABLE IF EXISTS incidente; -- (Nueva)
DROP TABLE IF EXISTS historial_ubicacion; -- (Nueva - Fase 2)

-- ---
-- 2. TABLAS PRINCIPALES (Tu script original)
-- ---

CREATE TABLE chofer (
    id_chofer INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    carnet_identidad VARCHAR(20) NOT NULL UNIQUE,
    num_socio VARCHAR(10),
    telefono VARCHAR(15),
    estado ENUM('Activo', 'Inactivo') DEFAULT 'Activo'
);

CREATE TABLE vehiculo (
    id_vehiculo INT AUTO_INCREMENT PRIMARY KEY,
    id_chofer INT,
    marca VARCHAR(50),
    modelo VARCHAR(50),
    placa VARCHAR(10) UNIQUE,
    num_motor VARCHAR(30),
    num_licencia VARCHAR(30),
    FOREIGN KEY (id_chofer) REFERENCES chofer(id_chofer)
        ON UPDATE CASCADE
        ON DELETE SET NULL
);

CREATE TABLE ruta (
    id_ruta INT AUTO_INCREMENT PRIMARY KEY,
    nombre_ruta VARCHAR(100) NOT NULL,
    origen VARCHAR(100),
    destino VARCHAR(100),
    estado ENUM('Activa', 'Inactiva') DEFAULT 'Activa'
);

CREATE TABLE variable_operativa (
    id_variable INT AUTO_INCREMENT PRIMARY KEY,
    descripcion VARCHAR(50),
    tipo ENUM('Clima', 'Tráfico', 'Otro') DEFAULT 'Otro'
);

CREATE TABLE asignacion (
    id_asignacion INT AUTO_INCREMENT PRIMARY KEY,
    id_chofer INT,
    id_ruta INT,
    fecha DATE NOT NULL,
    -- Añadí 'Cancelada' que puede ser útil
    estado_viaje ENUM('Pendiente', 'En ruta', 'Completada', 'Cancelada') DEFAULT 'Pendiente',
    FOREIGN KEY (id_chofer) REFERENCES chofer(id_chofer)
        ON UPDATE CASCADE
        ON DELETE CASCADE,
    FOREIGN KEY (id_ruta) REFERENCES ruta(id_ruta)
        ON UPDATE CASCADE
        ON DELETE CASCADE
);

-- ---
-- 3. TABLAS NUEVAS (Basadas en tu Figma y Objetivos)
-- ---

-- NUEVA TABLA: Para tu pantalla de LOGIN (Fase 1)
CREATE TABLE usuario (
    id_usuario INT AUTO_INCREMENT PRIMARY KEY,
    id_chofer INT UNIQUE, -- Opcional, solo si el usuario es un chofer
    nombre_usuario VARCHAR(50) NOT NULL UNIQUE,
    contrasena_hash VARCHAR(255) NOT NULL, -- Para guardar la contraseña encriptada (hash)
    rol ENUM('Admin', 'Chofer') NOT NULL,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (id_chofer) REFERENCES chofer(id_chofer) ON DELETE SET NULL
);

-- NUEVA TABLA: Para el botón "Incidente" de tu Figma (Fase 1)
CREATE TABLE incidente (
    id_incidente INT AUTO_INCREMENT PRIMARY KEY,
    id_asignacion INT, -- El viaje donde ocurrió
    tipo_incidente VARCHAR(100), -- Ej: 'Bloqueo', 'Falla mecánica'
    descripcion TEXT,
    fecha_reporte TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    estado ENUM('Reportado', 'Resuelto') DEFAULT 'Reportado',
    -- Estos campos los puedes usar en Fase 2 (Mapas)
    -- latitud DECIMAL(10, 8),
    -- longitud DECIMAL(11, 8),
    FOREIGN KEY (id_asignacion) REFERENCES asignacion(id_asignacion) ON DELETE SET NULL
);

-- ---
-- 4. TABLAS DE REPORTES Y FASE 2 (IA y Mapas)
-- ---

-- MODIFICADA: Tabla 'reporte' (Ahora conectada a 'asignacion' y lista para la IA)
CREATE TABLE reporte (
    id_reporte INT AUTO_INCREMENT PRIMARY KEY,
    id_asignacion INT UNIQUE, -- Un reporte por cada viaje completado
    fecha DATE NOT NULL,
    tiempo_viaje_minutos FLOAT,
    consumo_combustible_lt FLOAT,
    puntualidad FLOAT,
    
    -- CAMPO NUEVO (PARA IA FASE 2):
    -- Este es el dato clave para alimentar tu IA de "demanda de pasajeros"
    pasajeros_registrados INT DEFAULT 0,
    
    FOREIGN KEY (id_asignacion) REFERENCES asignacion(id_asignacion) ON DELETE SET NULL
);

-- NUEVA TABLA (PARA FASE 2 - MAPAS):
-- Aquí se guardarán los "pings" del GPS para tu "mapa interactivo"
CREATE TABLE historial_ubicacion (
    -- BIGINT para tablas que crecerán mucho
    id_ubicacion BIGINT AUTO_INCREMENT PRIMARY KEY, 
    id_vehiculo INT NOT NULL,
    latitud DECIMAL(10, 8) NOT NULL,
    longitud DECIMAL(11, 8) NOT NULL,
    timestamp_gps TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (id_vehiculo) REFERENCES vehiculo(id_vehiculo) ON DELETE CASCADE
);

-- ---
-- 5. DATOS DE PRUEBA Y CIERRE
-- ---

INSERT INTO chofer (nombre, carnet_identidad, num_socio, telefono, estado)
VALUES 
('Juan Pérez', '1234567', '001', '77711111', 'Activo'),
('Marco López', '2345678', '002', '77722222', 'Activo'),
('Gael Torres', '3456789', '003', '77733333', 'Inactivo');

INSERT INTO ruta (nombre_ruta, origen, destino, estado)
VALUES 
('Cochabamba - Tiquipaya', 'Cochabamba', 'Tiquipaya', 'Activa'),
('Sausalito - Esquilen', 'Sausalito', 'Esquilen', 'Inactiva'),
('Circuito Central', 'Colcapirhua', 'Cochabamba', 'Activa');

-- DATO DE PRUEBA (NUEVO): Un usuario Admin para tu Login
-- (Recuerda guardar la contraseña como hash, no en texto plano)
INSERT INTO usuario (nombre_usuario, contrasena_hash, rol)
VALUES
('admin', 'hash_de_admin123', 'Admin');

-- Reactivamos la revisión de llaves foráneas
SET FOREIGN_KEY_CHECKS=1;