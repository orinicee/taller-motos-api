# 🐳 Configuración con Docker

Esta guía te ayudará a configurar la base de datos MySQL usando Docker Compose.

## 📋 Requisitos Previos

- Docker Desktop instalado ([Descargar Docker Desktop](https://www.docker.com/products/docker-desktop))
- Docker Compose (viene incluido con Docker Desktop)

## 🚀 Pasos para Configurar

### 1. Verificar que Docker está funcionando

```bash
docker --version
docker-compose --version
```

### 2. Crear el archivo .env

Copia el archivo de ejemplo y ajusta si es necesario:

```bash
cp .env.example .env
```

El archivo `.env` ya está configurado para trabajar con Docker Compose.

### 3. Iniciar MySQL con Docker Compose

```bash
docker-compose up -d
```

Este comando:
- Descarga la imagen de MySQL 8.0
- Crea un contenedor llamado `taller_motos_db`
- Crea la base de datos `taller_motos` automáticamente
- Expone el puerto 3306

### 4. Verificar que el contenedor está corriendo

```bash
docker-compose ps
```

Deberías ver algo como:
```
NAME              STATUS          PORTS
taller_motos_db  Up (healthy)    0.0.0.0:3306->3306/tcp
```

### 5. Ver los logs (opcional)

```bash
docker-compose logs mysql
```

### 6. Ejecutar las migraciones

Una vez que MySQL esté corriendo y saludable:

```bash
npm run migrate
```

Esto creará todas las tablas en la base de datos.

### 7. Iniciar la aplicación

```bash
npm run dev
```

La aplicación estará disponible en `http://localhost:3000`

## 🛠️ Comandos Útiles de Docker

### Detener los contenedores
```bash
docker-compose stop
```

### Iniciar los contenedores (si ya están creados)
```bash
docker-compose start
```

### Detener y eliminar los contenedores (pero mantener los datos)
```bash
docker-compose down
```

### Detener y eliminar TODO (incluyendo los datos)
```bash
docker-compose down -v
```

### Ver logs en tiempo real
```bash
docker-compose logs -f mysql
```

### Conectarse a MySQL desde la terminal
```bash
docker-compose exec mysql mysql -u root -prootpassword taller_motos
```

O usando el usuario creado:
```bash
docker-compose exec mysql mysql -u taller_user -ptaller_password taller_motos
```

## 🔧 Configuración

### Cambiar la contraseña de root

Edita el archivo `docker-compose.yml` y cambia:
```yaml
MYSQL_ROOT_PASSWORD: tu_nueva_password
```

Luego actualiza el archivo `.env` con la misma contraseña.

### Cambiar el puerto de MySQL

Si el puerto 3306 ya está en uso, cambia en `docker-compose.yml`:
```yaml
ports:
  - "3307:3306"  # Puerto externo:puerto interno
```

Y actualiza `.env`:
```env
DB_PORT=3307
```

## 📊 Datos Persistentes

Los datos se guardan en un volumen de Docker llamado `mysql_data`. Esto significa que aunque detengas y elimines los contenedores, tus datos se mantendrán.

Para eliminar los datos completamente:
```bash
docker-compose down -v
```

## 🐛 Solución de Problemas

### El puerto 3306 ya está en uso

Cambia el puerto en `docker-compose.yml`:
```yaml
ports:
  - "3307:3306"
```

### Error de conexión

1. Verifica que el contenedor esté corriendo: `docker-compose ps`
2. Verifica los logs: `docker-compose logs mysql`
3. Espera unos segundos después de iniciar el contenedor para que MySQL termine de inicializarse

### Reiniciar desde cero

```bash
docker-compose down -v
docker-compose up -d
npm run migrate
```

## ✅ Verificación

Para verificar que todo funciona:

1. El contenedor está corriendo: `docker-compose ps`
2. Puedes conectarte a MySQL: `docker-compose exec mysql mysql -u root -prootpassword -e "SHOW DATABASES;"`
3. Las migraciones se ejecutaron: `docker-compose exec mysql mysql -u root -prootpassword taller_motos -e "SHOW TABLES;"`
