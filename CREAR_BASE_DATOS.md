# Cómo Crear la Base de Datos

Hay varias formas de crear la base de datos MySQL. Elige la que prefieras:

## Opción 1: Desde la Línea de Comandos de MySQL (Recomendado)

1. Abre una terminal o PowerShell
2. Conéctate a MySQL:
```bash
mysql -u root -p
```
(Te pedirá tu contraseña de MySQL)

3. Ejecuta el script SQL:
```sql
CREATE DATABASE IF NOT EXISTS taller_motos 
CHARACTER SET utf8mb4 
COLLATE utf8mb4_unicode_ci;
```

4. Verifica que se creó:
```sql
SHOW DATABASES;
```

5. Sal de MySQL:
```sql
EXIT;
```

## Opción 2: Ejecutar el Script SQL Directamente

Si tienes el archivo `database-setup.sql` en tu proyecto:

```bash
mysql -u root -p < database-setup.sql
```

O desde dentro de MySQL:
```bash
mysql -u root -p
source database-setup.sql
```

## Opción 3: Desde MySQL Workbench (Interfaz Gráfica)

1. Abre MySQL Workbench
2. Conéctate a tu servidor MySQL
3. Haz clic derecho en "Schemas" → "Create Schema"
4. Nombre: `taller_motos`
5. Charset: `utf8mb4`
6. Collation: `utf8mb4_unicode_ci`
7. Haz clic en "Apply"

## Opción 4: Desde phpMyAdmin

1. Abre phpMyAdmin en tu navegador
2. Ve a la pestaña "Bases de datos"
3. Ingresa el nombre: `taller_motos`
4. Selecciona Collation: `utf8mb4_unicode_ci`
5. Haz clic en "Crear"

## Después de Crear la Base de Datos

Una vez creada la base de datos, asegúrate de que tu archivo `.env` tenga las credenciales correctas:

```env
DB_NAME=taller_motos
DB_USER=root
DB_PASSWORD=tu_password_aqui
DB_HOST=localhost
DB_PORT=3306
```

Luego ejecuta las migraciones:

```bash
npm run migrate
```

Esto creará todas las tablas necesarias en la base de datos.
