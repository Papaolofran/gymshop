# Evidencia de Ejecución de Tests Automatizados

Fecha de ejecución: 2026-12-07

## 1. Backend (`npm --prefix backend test`)
- **Framework:** Vitest v3.2.7 + Supertest
- **Archivos ejecutados:**
  - `backend/tests/product.service.test.ts` (3 tests - passed)
  - `backend/tests/order.service.test.ts` (3 tests - passed)
  - `backend/tests/api.integration.test.ts` (6 tests - passed)
- **Resultado:** `Test Files 3 passed (3)` — `Tests 12 passed (12)` (1.27s)

## 2. Frontend - Unitarios (`npm --prefix frontend run test:unit`)
- **Framework:** Vitest v3.2.7 + React Testing Library + jsdom
- **Archivos ejecutados:**
  - `frontend/tests/unit/Pagination.test.tsx` (2 tests - passed)
  - `frontend/tests/unit/CardProduct.test.tsx` (3 tests - passed)
- **Resultado:** `Test Files 2 passed (2)` — `Tests 5 passed (5)` (1.57s)

## 3. Frontend - End-to-End (`npm --prefix frontend run test:e2e`)
- **Framework:** Playwright (`@playwright/test`) sobre Google Chrome
- **Archivo ejecutado:**
  - `frontend/tests/e2e/store.spec.ts` (1 test - passed)
- **Resultado:** `1 passed (3.2s)`

## 4. Compilación verificada
- `npm --prefix backend run build` (`tsc`): exit code `0`
- `npm --prefix frontend run build` (`tsc -b && vite build`): `built in 3.51s`, exit code `0`
