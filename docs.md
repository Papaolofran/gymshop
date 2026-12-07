# Documentación Técnica y Gestión del Proyecto - GymShop

## 1. Arquitectura General

El sistema sigue una arquitectura cliente-servidor desacoplada con separación de responsabilidades:

```mermaid
flowchart LR
    User["Usuario (Navegador)"] -->|"HTTPS"| FE["Frontend React + Vite\n(Vercel)"]
    FE -->|"Auth / Catálogo público\n(Supabase JS)"| Supa["Supabase\n(Auth + PostgreSQL + Storage)"]
    FE -->|"API REST JSON\n(Bearer JWT)"| BE["Backend Express + TS\n(Render)"]
    BE -->|"Consultas DB / Storage\n(service_role / RLS)"| Supa
    BE -->|"Crear Preferencia /\nConsultar Pago"| MP["Mercado Pago\nCheckout Pro"]
    MP -->|"Webhook POST\n/api/orders/webhook"| BE
```

### Capas del Backend (`backend/src/`)
1. **Routes (`routes/`):** definen los endpoints REST y aplican los middlewares `authenticate` y `authorize('admin')`.
2. **Controllers (`controllers/`):** extraen parámetros/body, invocan los servicios y delegan errores con `asyncHandler` al `errorHandler`.
3. **Services (`services/`):** concentran la lógica de negocio (validación de stock, cálculo de totales, integración con Mercado Pago, reglas de cancelación y permisos).
4. **Repositories (`repositories/`):** encapsulan el acceso a las tablas de PostgreSQL en Supabase mediante el patrón Repository usando `supabaseAdmin`.
5. **Middlewares (`middlewares/`):** validación de JWT (`authenticate`), control de roles (`authorize`) y manejo uniforme de errores (`errorHandler`, `ApiError`).

---

## 2. Modelo de Datos (Supabase / PostgreSQL)

```mermaid
erDiagram
    users ||--o{ addresses : "tiene"
    users ||--o{ orders : "realiza"
    users ||--o{ user_roles : "posee rol"
    categories ||--o{ products : "agrupa"
    products ||--o{ variants : "tiene"
    addresses ||--o{ orders : "destino"
    orders ||--|{ order_items : "contiene"
    variants ||--o{ order_items : "incluida en"
    orders ||--o{ payments : "registra"

    users {
        uuid id PK
        uuid user_id
        string email
        string full_name
        string phone
    }
    user_roles {
        int id PK
        uuid user_id
        string role
    }
    addresses {
        uuid id PK
        uuid user_id FK
        string address_line1
        string city
        string state
        string postal_code
        string country
    }
    categories {
        uuid id PK
        string name
        string image
    }
    products {
        uuid id PK
        uuid category_id FK
        string name
        string slug
        string brand
        string[] features
        string[] images
        boolean highlighted
    }
    variants {
        uuid id PK
        uuid product_id FK
        number price
        int stock
        string color
        string size
        string flavor
        string weight
    }
    orders {
        int id PK
        uuid user_id FK
        uuid direction_id FK
        string state
        number shipping_cost
        string delivery_date
        string payment_id
        json address_data
    }
    order_items {
        uuid id PK
        int order_id FK
        uuid variant_id FK
        int quantity
        number price
    }
    payments {
        uuid id PK
        int order_id FK
        number amount
        string method
    }
```

### Seguridad y Row Level Security (RLS)
- **Tablas públicas de catálogo (`products`, `categories`, `variants`):** permiten lectura desde el cliente web.
- **Tablas privadas (`users`, `user_roles`, `addresses`, `orders`, `order_items`, `payments`):** tienen RLS habilitado en Supabase. El backend opera con `supabaseAdmin` (`SUPABASE_SERVICE_KEY`) únicamente después de validar el token JWT del usuario y su rol.

---

## 3. Tecnologías y Documentación Complementaria

- **Frontend:** React 19, TypeScript, Vite 7, Tailwind CSS v4, React Router v7, TanStack Query, Zustand, React Hook Form + Zod, Axios, Vitest + React Testing Library, Playwright.
- **Backend:** Node.js, Express 4, TypeScript, `@supabase/supabase-js`, SDK `mercadopago` v2, Multer, Vitest + Supertest.
- **Infraestructura:** Vercel (Frontend), Render (Backend), Supabase (PostgreSQL, Auth, Storage), Mercado Pago (Checkout Pro + Webhooks).
- **Documentación relacionada:**
  - Especificación de endpoints: [API.md](./API.md)
  - Propuesta y alcance: [proposal.md](./proposal.md)
  - Evidencia de tests automatizados: [EVIDENCIA_TESTS.md](./EVIDENCIA_TESTS.md)
  - Guía de instalación y ejecución: [README.md](./README.md)

---

## 4. Gestión del Proyecto (Metodología y Seguimiento)

- **Metodología utilizada:** Desarrollo ágil iterativo e incremental (inspirado en Scrum / Kanban) con entregas por hitos versionados en Git (`1.8.0` → `2.6.5`) sobre el repositorio de GitHub.
- **Herramienta de control de versiones y seguimiento:** GitHub ([github.com/Papaolofran/gymshop](https://github.com/Papaolofran/gymshop)). *(Si utilizan un tablero externo como GitHub Projects o Trello, agregar el link aquí antes de la entrega).*

### Registro de Iteraciones / Avances (basado en historial Git)

| Iteración / Versión | Fecha | Hitos / Features desarrolladas |
| :--- | :--- | :--- |
| **Iteración 1 (`1.8.0` – `1.15.0`)** | 09/11/2025 – 10/11/2025 | Configuración inicial del backend Express + TS, middlewares de autenticación/autorización, CRUD de usuarios, productos, variantes dependientes, direcciones y sistema de órdenes con validación de stock. |
| **Iteración 2 (`2.0.0` – `2.3.4`)** | 11/11/2025 – 20/02/2026 | Implementación del frontend completo (perfil, direcciones, catálogo, carrito, panel admin CRUDs, gestión de órdenes), mejoras UX/UI, documentación inicial (`README.md`) y estabilización. |
| **Iteración 3 (`2.4.0` – `2.6.1`)** | 20/02/2026 – 05/03/2026 | Reorganización de estructura `frontend/` y `backend/`, fix de eliminación de direcciones con snapshot en órdenes, productos destacados e integración completa de Mercado Pago (preferencias, webhook y verificación). |
| **Iteración 4 (`2.6.2` – `2.6.5`)** | 31/03/2026 – 07/12/2026 | Estandarización de `.env.example`, deploy en Vercel + Render, corrección de acceso RLS con `supabaseAdmin`, manejo seguro de controladores async (`asyncHandler`), suite de tests automatizados (unitarios, integración y E2E) y documentación final. |
