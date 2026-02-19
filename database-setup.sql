-- Script para crear la base de datos del Taller de Motos
-- Este script se ejecuta automáticamente cuando Docker crea el contenedor MySQL
-- La base de datos ya se crea automáticamente por las variables de entorno de Docker
-- Este archivo se mantiene por compatibilidad

-- Seleccionar la base de datos (ya existe por MYSQL_DATABASE)
USE taller_motos;

-- Mostrar mensaje de confirmación
SELECT 'Base de datos taller_motos lista para usar' AS mensaje;
