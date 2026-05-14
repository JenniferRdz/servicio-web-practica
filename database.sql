-- Crear la base de datos
CREATE DATABASE IF NOT EXISTS nexus_db;
USE nexus_db;

-- Crear la tabla de servicios
CREATE TABLE IF NOT EXISTS servicios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    price DECIMAL(10, 2) NOT NULL,
    status VARCHAR(20) DEFAULT 'Active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insertar algunos datos iniciales
INSERT INTO servicios (name, description, price, status) VALUES 
('Cloud Storage Pro', 'Servicio de almacenamiento seguro con cifrado de grado militar.', 19.99, 'Active'),
('AI Analytics Engine', 'Motor de análisis predictivo basado en redes neuronales.', 49.99, 'Premium'),
('CyberSecurity Shield', 'Protección en tiempo real contra amenazas persistentes.', 29.99, 'Active');
