# Propuesta de Trabajo Práctico - GymShop (TP DSW)

## 1. Integrantes del Grupo
- **Francisco Papaolo** — Legajo: 50249
- **Álvaro Renzi** — Legajo: 49621

## 2. Tema y Alcance
**GymShop** es una aplicación web e-commerce full stack orientada a la venta de productos fitness (suplementos deportivos e indumentaria deportiva).

El sistema cuenta con dos partes desacopladas comunicadas mediante una API REST:
- **Frontend:** SPA desarrollada en React + TypeScript + Vite + Tailwind CSS.
- **Backend:** API REST en Node.js + Express + TypeScript, con arquitectura en capas y patrón Repository sobre PostgreSQL (Supabase), e integración de pagos con Mercado Pago Checkout Pro.

## 3. Alcance Funcional (2 integrantes)

### CRUDs implementados
- **Productos** (CRUD simple — admin): alta, listado, edición, baja y carga de imágenes en Supabase Storage.
- **Categorías** (lectura/asociación con productos).
- **Variantes de Productos** (CRUD dependiente de `Product` — admin): precio, stock, color, talle, sabor y peso según categoría.
- **Usuarios y Roles** (gestión de perfil propio, cambio de rol `customer`/`admin`, baja/anonimización de cuenta).
- **Direcciones de Envío** (CRUD dependiente de `User`): gestión de direcciones con preservación de historial (`address_data`) en órdenes existentes.
- **Órdenes / Pedidos** (creación por pago aprobado, consulta por cliente/admin, cambio de estado y cancelación con reposición automática de stock).

### Listados con filtros y vista de detalle
- **Catálogo de Productos (`/productos`):** filtrado por categoría, marca y productos destacados, paginación y vista de detalle (`/productos/:slug`).
- **Buscador de productos:** búsqueda por nombre o marca.
- **Mis Pedidos (`/account/pedidos`) y Administración de Pedidos (`/admin/orders`):** filtrado por estado y vista de detalle (`/orders/:orderId`).

### Casos de Uso / Epics principales relacionados
1. **Registro, Perfil y Gestión de Direcciones:** el cliente se registra, completa su perfil y carga sus direcciones de envío; esas direcciones sirven como input obligatorio para iniciar una compra.
2. **Carrito, Checkout con Mercado Pago y Gestión de Pedidos:** el cliente agrega variantes al carrito, selecciona una dirección, genera una preferencia en Mercado Pago Checkout Pro, realiza el pago y el webhook/verificación crea la orden descontando stock; posteriormente el cliente y el administrador pueden consultar y gestionar el estado del pedido.

## 4. Requisitos de Aprobación Directa / Examen
- **Autenticación y Autorización:** Supabase Auth (JWT) con 2 niveles de acceso (`customer` y `admin`) protegidos tanto en backend (`authenticate`, `authorize('admin')`) como en frontend.
- **Tests automatizados:**
  - Backend: 2 suites unitarias (1 por integrante: `product.service.test.ts` y `order.service.test.ts`) + 1 suite de integración (`api.integration.test.ts`).
  - Frontend: 2 suites unitarias de componentes (`CardProduct.test.tsx`, `Pagination.test.tsx`) + 1 test End-to-End con Playwright (`store.spec.ts`).
- **Documentación:** [README.md](./README.md), [API.md](./API.md), [docs.md](./docs.md) y [EVIDENCIA_TESTS.md](./EVIDENCIA_TESTS.md).

## 5. Links del Repositorio, Pull Requests y Deploy
- **Repositorio GitHub:** https://github.com/Papaolofran/gymshop
- **Pull Requests (Backend / Frontend):** https://github.com/Papaolofran/gymshop/pulls *(agregar links directos a PRs si se trabajó en ramas adicionales)*
- **Deploy Frontend (Vercel):** https://gymshop-alpha.vercel.app
- **Deploy Backend (Render):** https://gymshop-backend.onrender.com
