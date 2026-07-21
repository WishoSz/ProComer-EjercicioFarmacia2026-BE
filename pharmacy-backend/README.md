# Backend · Sistema de Farmacia 2026

API REST construida con **Node.js 22 + Express + Sequelize (MySQL)**, siguiendo arquitectura **MVC**.

## Estructura

```
pharmacy-backend/
├── database.sql                 # Script completo para crear la BD en MySQL
├── server.js                    # Punto de entrada
├── .env.example                 # Variables de entorno de ejemplo
└── src/
    ├── config/
    │   └── database.js          # Conexión Sequelize
    ├── models/                  # Modelos (uno por entidad) + index.js con asociaciones
    ├── controllers/             # Controladores (uno por entidad) + crudFactory.js
    ├── routes/                  # Rutas REST (una por entidad) + index.js
    └── middlewares/
        └── errorHandler.js
```

## 1. Requisitos

- Node.js 22+
- MySQL 8+ corriendo localmente (o remoto)

## 2. Crear la base de datos

Ejecuta el script `database.sql` en tu servidor MySQL:

```bash
mysql -u root -p < database.sql
```

Esto crea la base `farmacia_2026`, todas las tablas con sus llaves foráneas, y algunos catálogos iniciales (roles, métodos de pago, presentaciones) más un usuario `admin` de ejemplo (contraseña: `admin123`).

## 3. Configurar variables de entorno

```bash
cp .env.example .env
```

Edita `.env` con tus credenciales de MySQL:

```
PORT=3000
DB_HOST=localhost
DB_PORT=3306
DB_NAME=farmacia_2026
DB_USER=root
DB_PASSWORD=tu_password
DB_DIALECT=mysql
```

## 4. Instalar dependencias y correr

```bash
npm install
npm run dev     # con recarga automática (node --watch)
# o
npm start
```

El servidor levanta en `http://localhost:3000` y expone todos los endpoints bajo `/api`.

## Endpoints disponibles

Cada uno de los siguientes recursos expone el mismo patrón REST:
`GET /api/<recurso>`, `GET /api/<recurso>/:id`, `POST /api/<recurso>`, `PUT /api/<recurso>/:id`, `DELETE /api/<recurso>/:id`

| Recurso | Endpoint |
|---|---|
| Casas médicas | `/api/casas-medicas` |
| Proveedores | `/api/proveedores` |
| Presentaciones | `/api/presentaciones` |
| Medicamentos | `/api/medicamentos` |
| Lotes | `/api/lotes` |
| Compras | `/api/compras` |
| Detalle de compras | `/api/detalle-compras` |
| Clientes | `/api/clientes` |
| Roles | `/api/roles` |
| Usuarios | `/api/usuarios` |
| Ventas | `/api/ventas` |
| Detalle de ventas | `/api/detalle-ventas` |
| Métodos de pago | `/api/metodos-pago` |
| Detalle métodos de pago | `/api/detalle-metodos-pago` |

## Notas de diseño

- **Cardinalidad 1:M únicamente**, tal como se pidió: todas las asociaciones de Sequelize son `hasMany` / `belongsTo`, sin tablas puente M:N.
- Se agregaron `id_compra` en `DetalleCompra` y `id_venta` / `id_metodo_pago` en `DetalleMetodosPago`. El diagrama original no los listaba explícitamente en los campos, pero las flechas del diagrama (Compra → DetalleCompra, Venta → DetalleMetodosPago, MetodosPago → DetalleMetodosPago) exigen esas llaves foráneas para que la relación 1:M sea funcional. Está documentado con un comentario en cada modelo.
- Las contraseñas de `Usuario` se hashean automáticamente con `bcryptjs` antes de guardarse (hooks `beforeCreate` / `beforeUpdate`).
- `crudFactory.js` centraliza la lógica CRUD para no repetir código en cada controlador; cada controlador solo indica el modelo y las relaciones (`include`) que debe traer.
