# 🚀 Inicio Rápido con Docker

## Paso 1: Iniciar Docker Desktop

1. Abre **Docker Desktop** desde el menú de inicio
2. Espera a que Docker Desktop se inicie completamente (verás el ícono de Docker en la bandeja del sistema)
3. Verifica que está corriendo: deberías ver "Docker Desktop is running" en la interfaz

## Paso 2: Iniciar MySQL con Docker Compose

Una vez que Docker Desktop esté corriendo, ejecuta:

```bash
docker compose up -d
```

Esto:
- ✅ Descargará la imagen de MySQL 8.0 (solo la primera vez)
- ✅ Creará el contenedor `taller_motos_db`
- ✅ Creará automáticamente la base de datos `taller_motos`
- ✅ Configurará usuario y contraseña

## Paso 3: Verificar que MySQL está corriendo

```bash
docker compose ps
```

Deberías ver algo como:
```
NAME              STATUS          PORTS
taller_motos_db   Up (healthy)    0.0.0.0:3306->3306/tcp
```

## Paso 4: Ejecutar las migraciones

```bash
npm run migrate
```

Esto creará todas las tablas en la base de datos.

## Paso 5: Iniciar la aplicación

```bash
npm run dev
```

¡Listo! La API estará disponible en `http://localhost:3000`

---

## 🔍 Comandos Útiles

### Ver logs de MySQL
```bash
docker compose logs mysql
```

### Detener MySQL
```bash
docker compose stop
```

### Iniciar MySQL (si ya está creado)
```bash
docker compose start
```

### Detener y eliminar contenedor (mantiene datos)
```bash
docker compose down
```

### Reiniciar desde cero
```bash
docker compose down -v
docker compose up -d
npm run migrate
```

---

## ⚠️ Solución de Problemas

### Error: "Docker Desktop is not running"
- Abre Docker Desktop y espera a que inicie completamente

### Error: "Port 3306 is already in use"
- Cambia el puerto en `docker-compose.yml`:
  ```yaml
  ports:
    - "3307:3306"
  ```
- Actualiza `.env`:
  ```env
  DB_PORT=3307
  ```

### El contenedor no está "healthy"
- Espera unos segundos más, MySQL tarda en inicializarse
- Verifica los logs: `docker compose logs mysql`
