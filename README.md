# GymShop - E-commerce de Productos Fitness

![GymShop Logo](frontend/src/assets/logo.png)

## Descripción del Proyecto

GymShop es una aplicación web de e-commerce completa para la venta de productos fitness, incluyendo suplementos deportivos y ropa deportiva. La plataforma ofrece a los usuarios la posibilidad de navegar por productos, ver detalles, añadir al carrito, gestionar direcciones de envío y realizar pedidos. Además, cuenta con un panel de administración para gestionar productos, variantes, usuarios y pedidos.

## Tecnologías Utilizadas

### Frontend

- **React 19** con **TypeScript**
- **Vite 7** como bundler
- **React Router v7** para navegación
- **TanStack Query** (React Query) para gestión de estado servidor
- **Zustand** para gestión de estado cliente
- **TailwindCSS v4** para estilos
- **React Hook Form + Zod** para formularios y validaciones
- **React Icons** para iconografía
- **React Hot Toast** para notificaciones
- **Axios** para peticiones HTTP
- **Vitest + React Testing Library + Playwright** para tests unitarios y E2E

### Backend

- **Node.js** con **TypeScript**
- **Express 4** como framework de servidor
- **Supabase** (PostgreSQL, Auth y Storage)
- **Mercado Pago SDK v2** para pagos con Checkout Pro y Webhooks
- **Multer, Cors, Dotenv**
- **Vitest + Supertest** para tests unitarios y de integración

## Requisitos Previos

Antes de instalar el proyecto, asegúrate de tener instalado:

- **Node.js** (v16.0.0 o superior)
- **npm** (v7.0.0 o superior) o **pnpm** (v6.0.0 o superior)
- Una cuenta en **Supabase** con un proyecto activo

## Instrucciones de Instalación

### Clonar el Repositorio

```bash
git clone https://github.com/yourusername/gymshop.git
cd gymshop
```

### Instalar Dependencias del Frontend

```bash
cd frontend
pnpm install
cd ..
```

### Instalar Dependencias del Backend

```bash
cd backend
pnpm install
cd ..
```

## Deploy en Producción

- **Frontend (Vercel):** https://gymshop-alpha.vercel.app
- **Backend (Render):** https://gymshop-backend.onrender.com/api/health

## Documentación del Proyecto

- **Documentación de la API REST:** [API.md](./API.md)
- **Arquitectura, Modelo de Datos y Gestión Ágil:** [docs.md](./docs.md)
- **Propuesta y Alcance:** [proposal.md](./proposal.md)
- **Evidencia de Tests Automatizados:** [EVIDENCIA_TESTS.md](./EVIDENCIA_TESTS.md)

## Configuración de Variables de Entorno

Cada carpeta incluye un archivo `.env.example` listo para copiar como `.env`.

### Frontend (`frontend/.env`)

```env
VITE_SUPABASE_URL=https://xxxxxxxxxxxx.supabase.co
VITE_SUPABASE_ANON_KEY=tu-anon-public-key
VITE_API_URL=http://localhost:3000/api
VITE_FRONTEND_URL=http://localhost:5173
```

### Backend (`backend/.env`)

```env
PORT=3000
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
SUPABASE_URL=https://xxxxxxxxxxxx.supabase.co
SUPABASE_KEY=tu-anon-public-key
SUPABASE_SERVICE_KEY=tu-service-role-key
MERCADOPAGO_ACCESS_TOKEN=tu-access-token-de-prueba
MP_WEBHOOK_URL=https://tu-dominio-publico.com/api/orders/webhook
```

## Instrucciones de Ejecución Local

1. **Instalar dependencias** (en `backend/` y `frontend/`):
   ```bash
   npm --prefix backend install
   npm --prefix frontend install
   ```
2. **Levantar Backend** (puerto `3000`):
   ```bash
   npm --prefix backend run dev
   ```
3. **Levantar Frontend** (puerto `5173`):
   ```bash
   npm --prefix frontend run dev
   ```

## Ejecución de Tests Automatizados

- **Backend (unitarios + integración):**
  ```bash
  npm --prefix backend test
  ```
- **Frontend (tests unitarios de componentes):**
  ```bash
  npm --prefix frontend run test:unit
  ```
- **Frontend (test End-to-End con Playwright):**
  ```bash
  npm --prefix frontend run test:e2e
  ```

## Estructura del Proyecto

```bash
gymshop/
├── frontend/             # Código fuente del frontend
│   ├── src/
│   │   ├── actions/      # Funciones para hacer peticiones a la API
│   │   ├── components/   # Componentes React
│   │   │   ├── home/     # Componentes específicos para la página principal
│   │   │   ├── products/ # Componentes relacionados con productos
│   │   │   ├── shared/   # Componentes compartidos (navbar, footer, etc.)
│   │   │   └── skeletons/ # Componentes de carga
│   │   ├── constants/    # Constantes y valores por defecto
│   │   ├── helpers/      # Funciones auxiliares
│   │   ├── hooks/        # Custom hooks de React
│   │   │   ├── auth/     # Hooks de autenticación
│   │   │   └── products/ # Hooks relacionados con productos
│   │   ├── interfaces/   # Interfaces y tipos TypeScript
│   │   ├── layouts/      # Layouts de la aplicación
│   │   ├── pages/        # Páginas de la aplicación
│   │   ├── services/     # Servicios para comunicación con la API
│   │   ├── store/        # Store global (Zustand)
│   │   ├── supabase/     # Configuración de Supabase
│   │   └── main.tsx      # Punto de entrada
│   ├── tests/            # Tests unitarios (Vitest) y E2E (Playwright)
│   ├── public/           # Archivos públicos
│   ├── index.html
│   ├── package.json
│   ├── vite.config.ts
│   ├── vitest.config.ts
│   ├── playwright.config.ts
│   └── tsconfig.json
│
├── backend/              # Código fuente del backend
│   ├── src/
│   │   ├── config/       # Configuraciones (BD, etc.)
│   │   ├── controllers/  # Controladores de rutas
│   │   ├── middlewares/  # Middlewares personalizados
│   │   ├── repositories/ # Acceso a datos (patrón Repository)
│   │   ├── routes/       # Definición de rutas
│   │   ├── services/     # Lógica de negocio
│   │   ├── utils/        # Utilidades
│   │   ├── app.ts        # Configuración de Express
│   │   └── index.ts      # Punto de entrada
│   ├── tests/            # Tests unitarios e integración (Vitest + Supertest)
│   ├── vitest.config.ts
│   └── package.json
│
├── API.md                # Documentación de la API REST
├── docs.md               # Arquitectura, modelo de datos y gestión ágil
├── proposal.md           # Propuesta y alcance del TP
├── EVIDENCIA_TESTS.md    # Evidencia de ejecución de tests
├── .gitignore
└── README.md
```

## Endpoints de la API

Consulta la especificación completa con ejemplos, autenticación y códigos HTTP en [API.md](./API.md).

### Salud y Autenticación
- `GET /api/health` - Estado del servidor
- `GET /api/auth/verify` - Verificar token JWT

### Usuarios y Direcciones
- `GET /api/users/profile` - Perfil del usuario autenticado
- `GET /api/users` - Listar usuarios (admin)
- `GET /api/users/:id` - Obtener usuario por ID
- `PUT /api/users/:id` - Actualizar usuario
- `DELETE /api/users/delete-account/:id` - Eliminar cuenta propia
- `DELETE /api/users/:id` - Eliminar usuario (admin)
- `PUT /api/users/:userId/role` - Cambiar rol (admin)
- `GET/POST/PUT/DELETE /api/users/:userId/addresses` - CRUD de direcciones

### Productos, Variantes e Imágenes
- `GET /api/products` - Listar productos con paginación
- `GET /api/products/slug/:slug` - Obtener producto por slug
- `GET /api/products/search?q=query` - Buscar productos
- `GET /api/products/filter?category=id&brand=name` - Filtrar productos
- `GET /api/products/featured` - Productos destacados
- `POST/GET/PUT/DELETE /api/products/:id` - Gestión de productos (admin)
- `GET/POST/PUT/DELETE /api/products/:productId/variants` - CRUD de variantes
- `POST/DELETE /api/upload/product-image` - Subida/borrado de imágenes en Supabase Storage (admin)

### Órdenes y Mercado Pago
- `GET /api/orders` - Listar todas las órdenes (admin)
- `GET /api/orders/user/:userId` - Órdenes de un usuario
- `GET /api/orders/:id` - Detalle de orden
- `POST /api/orders` - Crear orden manual
- `POST /api/orders/preference` - Crear preferencia de pago en Mercado Pago
- `POST /api/orders/webhook` - Webhook de notificaciones de Mercado Pago
- `GET /api/orders/verify-payment/:paymentId` - Verificación de pago al retornar del checkout
- `PUT /api/orders/:id/status` - Actualizar estado (admin)
- `PUT /api/orders/:id/cancel` - Cancelar orden y restaurar stock

## Autores

- Francisco Papaolo - 50249
- Álvaro Renzi - 49621
