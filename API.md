# Documentación de la API REST - GymShop

## Información General

- **URL base (Producción):** `https://gymshop-backend.onrender.com/api`
- **URL base (Local):** `http://localhost:3000/api`
- **Formato:** JSON (`Content-Type: application/json`), excepto subida de imágenes (`multipart/form-data`).
- **Autenticación:** Token JWT emitido por Supabase Auth enviado en el header:
  ```http
  Authorization: Bearer <access_token>
  ```
- **Niveles de acceso:**
  - `Público`: sin token requerido.
  - `Autenticado`: requiere token JWT válido (`customer` o `admin`).
  - `Admin`: requiere token JWT válido y rol `admin` en `user_roles`.

### Formato estándar de respuestas y errores

**Éxito:**
```json
{
  "success": true,
  "data": {}
}
```

**Error:**
```json
{
  "success": false,
  "message": "Descripción del error"
}
```

Códigos HTTP utilizados: `200 OK`, `201 Created`, `400 Bad Request`, `401 Unauthorized`, `403 Forbidden`, `404 Not Found`, `409 Conflict`, `500 Internal Server Error`.

---

## 1. Salud del servidor (`/health`)

### `GET /api/health`
- **Acceso:** Público
- **Respuesta `200`:**
  ```json
  {
    "success": true,
    "message": "GymShop API funcionando correctamente",
    "timestamp": "2026-12-07T17:00:06.163Z"
  }
  ```

---

## 2. Autenticación (`/auth`)

*(Nota: el registro, inicio de sesión y recuperación de contraseña se realizan directamente contra Supabase Auth desde el frontend; el backend verifica el token JWT).*

### `GET /api/auth/verify`
- **Acceso:** Autenticado (`Authorization: Bearer <token>`)
- **Respuesta `200`:**
  ```json
  {
    "success": true,
    "data": {
      "user": {
        "id": "uuid-auth",
        "email": "usuario@mail.com",
        "fullName": "Nombre Apellido",
        "phone": "3410000000",
        "role": "customer"
      }
    }
  }
  ```

---

## 3. Usuarios y Roles (`/users`)

### `GET /api/users/profile`
- **Acceso:** Autenticado
- **Descripción:** Obtiene el perfil del usuario autenticado.
- **Respuesta `200`:** `{ "success": true, "data": { "id", "userId", "email", "fullName", "phone", "role", "createdAt", "updatedAt" } }`

### `GET /api/users`
- **Acceso:** Admin
- **Descripción:** Lista todos los usuarios con sus roles.

### `GET /api/users/:id`
- **Acceso:** Autenticado
- **Descripción:** Obtiene un usuario por su `id` de la tabla `users`.

### `PUT /api/users/:id`
- **Acceso:** Autenticado (solo el propio usuario)
- **Body:**
  ```json
  {
    "fullName": "Nuevo Nombre",
    "phone": "3415551234",
    "email": "nuevo@mail.com"
  }
  ```

### `PUT /api/users/:userId/role`
- **Acceso:** Admin
- **Body:** `{ "role": "admin" | "customer" }`

### `DELETE /api/users/delete-account/:id`
- **Acceso:** Autenticado (cuenta propia; bloqueado para administradores)
- **Descripción:** Elimina/anonimiza la cuenta del usuario y sus datos asociados.

### `DELETE /api/users/:id`
- **Acceso:** Admin
- **Descripción:** Elimina un usuario por ID.

---

## 4. Direcciones (`/users/:userId/addresses`)

*(El `:userId` corresponde al `user_id` de Supabase Auth y debe coincidir con el usuario autenticado).*

### `GET /api/users/:userId/addresses`
- **Acceso:** Autenticado (propio usuario)
- **Descripción:** Lista todas las direcciones del usuario.

### `GET /api/users/:userId/addresses/:id`
- **Acceso:** Autenticado (propio usuario)

### `POST /api/users/:userId/addresses`
- **Acceso:** Autenticado (propio usuario)
- **Body:**
  ```json
  {
    "street": "Av. Pellegrini 1234",
    "addressLine2": "Piso 3 Dpto B",
    "city": "Rosario",
    "state": "Santa Fe",
    "postalCode": "2000",
    "country": "Argentina"
  }
  ```
- **Respuesta `201`:** Dirección creada.

### `PUT /api/users/:userId/addresses/:id`
- **Acceso:** Autenticado (propio usuario)
- **Body:** Campos opcionales (`street`, `addressLine2`, `city`, `state`, `postalCode`, `country`).

### `DELETE /api/users/:userId/addresses/:id`
- **Acceso:** Autenticado (propio usuario)
- **Descripción:** Si la dirección está asociada a órdenes existentes, copia un snapshot en `orders.address_data` antes de desvincularla y eliminarla.

---

## 5. Productos (`/products`)

### `GET /api/products`
- **Acceso:** Público
- **Query params:** `page` (opcional), `limit` (opcional, default `12`)
- **Respuesta `200`:** `{ "success": true, "data": [...], "pagination": { "page", "limit", "total", "totalPages" } }`

### `GET /api/products/search?q=<termino>`
- **Acceso:** Público
- **Validación:** `q` debe tener al menos 2 caracteres (`400` si es menor).

### `GET /api/products/filter?category=<id>&brand=<nombre>`
- **Acceso:** Público

### `GET /api/products/featured`
- **Acceso:** Público
- **Descripción:** Devuelve productos destacados (`highlighted = true`).

### `GET /api/products/slug/:slug`
- **Acceso:** Público

### `GET /api/products/:id`
- **Acceso:** Admin

### `POST /api/products`
- **Acceso:** Admin
- **Body:**
  ```json
  {
    "name": "Proteína Whey 1kg",
    "slug": "proteina-whey-1kg",
    "description": "24g proteína\nSin azúcar agregada",
    "brand": "ENA",
    "basePrice": 34500,
    "categoryId": "uuid-categoria",
    "images": ["https://..."],
    "isFeatured": true
  }
  ```
- **Respuesta `201`:** Producto creado.

### `PUT /api/products/:id`
- **Acceso:** Admin
- **Body:** Campos opcionales del producto.

### `DELETE /api/products/:id`
- **Acceso:** Admin
- **Respuesta `409`:** Si el producto tiene pedidos asociados (clave foránea `23503`).

---

## 6. Variantes (`/products/:productId/variants`)

### `GET /api/products/:productId/variants`
- **Acceso:** Público

### `GET /api/products/:productId/variants/:id`
- **Acceso:** Público

### `POST /api/products/:productId/variants`
- **Acceso:** Admin
- **Body:**
  ```json
  {
    "price": 34500,
    "stock": 20,
    "color": "#000000",
    "colorName": "Negro",
    "size": "M",
    "flavor": "Chocolate",
    "weight": "1kg"
  }
  ```
- **Respuesta `201`:** Variante creada.

### `PUT /api/products/:productId/variants/:id`
- **Acceso:** Admin
- **Body:** Campos opcionales (`price`, `stock`, `color`, `colorName`, `size`, `flavor`, `weight`).

### `DELETE /api/products/:productId/variants/:id`
- **Acceso:** Admin

---

## 7. Órdenes y Pagos con Mercado Pago (`/orders`)

### `GET /api/orders`
- **Acceso:** Admin
- **Descripción:** Lista todas las órdenes del sistema.

### `GET /api/orders/user/:userId`
- **Acceso:** Autenticado (propio usuario o admin)

### `GET /api/orders/:id`
- **Acceso:** Autenticado (dueño de la orden o admin)

### `POST /api/orders`
- **Acceso:** Autenticado
- **Descripción:** Creación manual de orden con validación y descuento de stock.
- **Body:**
  ```json
  {
    "addressId": "uuid-direccion",
    "items": [
      { "variantId": "uuid-variante", "quantity": 2 }
    ]
  }
  ```

### `POST /api/orders/preference`
- **Acceso:** Autenticado
- **Descripción:** Valida dirección y stock, y genera una preferencia de pago en **Mercado Pago Checkout Pro**.
- **Body:** `{ "addressId": "uuid-direccion", "items": [{ "variantId": "uuid-variante", "quantity": 1 }] }`
- **Respuesta `200`:** `{ "success": true, "data": { "id": "preference-id", "init_point": "https://www.mercadopago.com.ar/checkout/..." } }`

### `POST /api/orders/webhook`
- **Acceso:** Público (invocado por Mercado Pago)
- **Descripción:** Recibe notificaciones de pago (`query` o `body` con `type/topic = payment` y `data.id/id`), consulta el pago en la API de Mercado Pago, evita duplicados por `payment_id`, crea la orden si `status === 'approved'` y descuenta el stock. Responde `200 OK`.

### `GET /api/orders/verify-payment/:paymentId`
- **Acceso:** Autenticado
- **Descripción:** Verificación manual de respaldo al retornar desde Mercado Pago a `/account/pedidos`.

### `PUT /api/orders/:id/status`
- **Acceso:** Admin
- **Body:** `{ "status": "pending" | "processing" | "shipped" | "delivered" | "cancelled" }`
- **Descripción:** Actualiza el estado de la orden; si pasa a `cancelled`, restaura el stock de los ítems.

### `PUT /api/orders/:id/cancel`
- **Acceso:** Autenticado (dueño de la orden o admin)
- **Descripción:** Cancela la orden y restaura el stock.

---

## 8. Subida de Imágenes (`/upload`)

### `POST /api/upload/product-image`
- **Acceso:** Admin
- **Body:** `multipart/form-data` con campo `image` (JPEG, PNG o WebP, máximo 5 MB).
- **Respuesta `201`:** `{ "success": true, "message": "Imagen subida correctamente", "data": { "url": "https://...", "fileName": "..." } }`

### `DELETE /api/upload/product-image`
- **Acceso:** Admin
- **Body:** `{ "fileName": "1730000000-abc123.jpg" }`
