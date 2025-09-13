# 📒 Diario de avance — Proyecto Agente Financiero Personal con IA

## Día 0 — 2025-09-08
- [x] Instalación y configuración de entorno (VS Code, Git, Node.js, Python).
- [x] Crear carpeta del proyecto y primer commit.
- [x] Hello World en Node.js y Python.
- [x] Configuración inicial del frontend con Expo Router (TypeScript) funcionando en móvil y web.
- [x] Implementación del backend básico con FastAPI (incluyendo endpoint `/hello`).
- [x] Estructura de archivos base del proyecto (`.gitignore`, `.env.example`, `README.md`).
- [x] Primer commit limpio.

## Día 1 — 2025-09-09
- [x] Crear modelo `Expense` en SQLModel con SQLite.
- [x] Endpoints `POST /expenses` y `GET /expenses`.
- [x] Probar API en Swagger UI.
- [x] Crear formulario simple en Expo para enviar gastos.
- [x] Conectar formulario con backend usando `fetch`.
- [x] Validación inicial con Zod en frontend.
- [x] Confirmar comunicación **Expo ↔ FastAPI**.

## Día 2 — 2025-09-10
- [x] Agregar middleware **CORS** en FastAPI.
- [x] Confirmar que Expo puede consumir la API desde web/móvil.
- [x] Crear pantalla `expenses-list.tsx` en Expo para mostrar gastos con `FlatList`.
- [x] Conectar lista con backend usando `GET /expenses`.
- [ ] Validación más estricta de inputs (pendiente).

## Día 3 — 2025-09-11
- [x] Consolidar flujo: agregar gasto en Expo → guardar en backend SQLite → mostrar en lista.
- [ ] Mejorar manejo de errores en frontend (pendiente).
- [ ] Preparar integración de estado global (pendiente).

## Día 4 — 2025-09-12
- [x] Instalar y configurar **Zustand** para estado global.
- [x] Crear `store/useExpenses.ts` para manejar lista de gastos.
- [x] Conectar lista de gastos al store.
- [x] Conectar formulario al store para actualizar gastos en tiempo real.
- [x] Añadir validación con **Zod + react-hook-form** en formulario.
- [ ] Refinar validación avanzada (pendiente).

## Día 5 — 2025-09-13
- [x] Flujo completo funcionando: `POST → backend → respuesta → estado global → lista actualizada`.
- [ ] Empezar migración de SQLite a PostgreSQL (pendiente).
- [ ] Instalar PostgreSQL localmente (pendiente).
- [ ] Conectar FastAPI a PostgreSQL (pendiente).
