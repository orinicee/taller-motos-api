# API REST - Taller de Motos

API REST desarrollada con Node.js, Express, Sequelize y MySQL para la gestión de un taller de motos.

## 🚀 Tecnologías

- **Node.js** (JavaScript ES6+)
- **Express** - Framework web
- **MySQL** - Base de datos
- **Sequelize** - ORM para Node.js

## 📋 Requisitos Previos

- Node.js (v14 o superior)
- Docker Desktop (recomendado) o MySQL instalado localmente
- npm o yarn

## 🐳 Instalación con Docker (Recomendado)

1. Clonar el repositorio o navegar al directorio del proyecto

2. Instalar dependencias:
```bash
npm install
```

3. Configurar variables de entorno:
```bash
cp .env.example .env
```

El archivo `.env` ya está configurado para Docker. Si necesitas cambiar algo, edítalo.

4. Iniciar MySQL con Docker Compose:
```bash
docker-compose up -d
```

Esto creará automáticamente la base de datos `taller_motos`.

5. Ejecutar migraciones:
```bash
npm run migrate
```

6. Iniciar el servidor:
```bash
# Desarrollo (con nodemon)
npm run dev

# Producción
npm start
```

**Ver guía completa de Docker:** [DOCKER_SETUP.md](./DOCKER_SETUP.md)

## 🔧 Instalación sin Docker (MySQL Local)

1. Clonar el repositorio o navegar al directorio del proyecto

2. Instalar dependencias:
```bash
npm install
```

3. Configurar variables de entorno:
```bash
cp .env.example .env
```

Editar el archivo `.env` con tus credenciales de MySQL:
```env
DB_NAME=taller_motos
DB_USER=root
DB_PASSWORD=tu_password
DB_HOST=localhost
DB_PORT=3306
NODE_ENV=development
PORT=3000
```

4. Crear la base de datos en MySQL:
```sql
CREATE DATABASE taller_motos CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

5. Ejecutar migraciones:
```bash
npm run migrate
```

6. Iniciar el servidor:
```bash
# Desarrollo (con nodemon)
npm run dev

# Producción
npm start
```

## 📚 Estructura del Proyecto

```
backend/
├── src/
│   ├── config/
│   │   └── database.js          # Configuración de Sequelize
│   ├── controllers/
│   │   ├── clientController.js
│   │   ├── bikeController.js
│   │   └── workOrderController.js
│   ├── models/
│   │   ├── Client.js
│   │   ├── Bike.js
│   │   ├── WorkOrder.js
│   │   ├── WorkOrderItem.js
│   │   └── index.js             # Relaciones entre modelos
│   ├── routes/
│   │   ├── clientRoutes.js
│   │   ├── bikeRoutes.js
│   │   ├── workOrderRoutes.js
│   │   └── index.js
│   ├── middleware/
│   │   └── errorHandler.js      # Manejo de errores
│   └── utils/
│       └── workOrderStatus.js    # Lógica de estados
├── migrations/                   # Migraciones de Sequelize
├── app.js                        # Archivo principal
├── package.json
└── README.md
```

## 🗄️ Modelos de Datos

### Cliente
- `id` (INT, PK, Auto-increment)
- `name` (STRING, Requerido)
- `phone` (STRING, Requerido)
- `email` (STRING, Opcional)

### Moto
- `id` (INT, PK, Auto-increment)
- `plate` (STRING, Único, Requerido)
- `brand` (STRING, Requerido)
- `model` (STRING, Requerido)
- `cylinder` (INT, Opcional)
- `clientId` (FK a Client)

### Orden de Trabajo
- `id` (INT, PK, Auto-increment)
- `motoId` (FK a Bike)
- `entryDate` (DATE, Requerido)
- `faultDescription` (TEXT, Requerido)
- `status` (ENUM, Requerido)
- `total` (DECIMAL, Requerido)

### Ítem de Orden
- `id` (INT, PK, Auto-increment)
- `workOrderId` (FK a WorkOrder)
- `type` (ENUM: MANO_OBRA | REPUESTO)
- `description` (STRING, Requerido)
- `count` (DECIMAL, Requerido, > 0)
- `unitValue` (DECIMAL, Requerido, >= 0)

## 🔄 Flujo de Estados de Orden

La orden debe seguir el siguiente flujo:
```
RECIBIDA → DIAGNOSTICO → EN_PROCESO → LISTA → ENTREGADA
```

- Se permite **CANCELADA** desde cualquier estado excepto **ENTREGADA**
- Cualquier transición inválida retorna error 400 con mensaje claro

## 📡 Endpoints

### Clientes

- `POST /api/clients` - Crear cliente
- `GET /api/clients?search=` - Listar clientes (con búsqueda opcional)
- `GET /api/clients/:id` - Obtener cliente por ID

### Motos

- `POST /api/bikes` - Crear moto
- `GET /api/bikes?plate=` - Listar motos (con filtro de placa opcional)
- `GET /api/bikes/:id` - Obtener moto por ID

### Órdenes de Trabajo

- `POST /api/work-orders` - Crear orden
- `GET /api/work-orders?status=&plate=&page=&pageSize=` - Listar órdenes (con filtros y paginación)
- `GET /api/work-orders/:id` - Obtener orden por ID
- `PATCH /api/work-orders/:id/status` - Actualizar estado de orden
- `POST /api/work-orders/:id/items` - Agregar ítem a orden
- `DELETE /api/work-orders/items/:itemId` - Eliminar ítem de orden

## 📝 Ejemplos de Uso

### Crear Cliente
```bash
POST /api/clients
Content-Type: application/json

{
  "name": "Juan Pérez",
  "phone": "3001234567",
  "email": "juan@example.com"
}
```

### Crear Moto
```bash
POST /api/bikes
Content-Type: application/json

{
  "plate": "ABC123",
  "brand": "Yamaha",
  "model": "YZF-R1",
  "cylinder": 1000,
  "clientId": 1
}
```

### Crear Orden de Trabajo
```bash
POST /api/work-orders
Content-Type: application/json

{
  "motoId": 1,
  "entryDate": "2024-02-19",
  "faultDescription": "Problema con el motor"
}
```

### Agregar Ítem a Orden
```bash
POST /api/work-orders/1/items
Content-Type: application/json

{
  "type": "MANO_OBRA",
  "description": "Reparación de motor",
  "count": 2,
  "unitValue": 50000
}
```

### Actualizar Estado de Orden
```bash
PATCH /api/work-orders/1/status
Content-Type: application/json

{
  "status": "DIAGNOSTICO"
}
```

## ✅ Validaciones

- **Placa única**: No se permite duplicar placas
- **Moto válida**: No se puede crear orden sin moto válida
- **Cantidad > 0**: Los ítems deben tener cantidad mayor a 0
- **Valor unitario >= 0**: El valor unitario no puede ser negativo
- **Transiciones de estado**: Validación del flujo de estados

## 🛠️ Scripts Disponibles

- `npm start` - Iniciar servidor en producción
- `npm run dev` - Iniciar servidor en desarrollo (con nodemon)
- `npm run migrate` - Ejecutar migraciones
- `npm run migrate:undo` - Revertir última migración

## 📄 Licencia

ISC
