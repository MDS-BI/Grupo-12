# Tasks: Datos demo realistas y presentación de estados

**Input**: Design documents from `/specs/006-demo-seed-data/`  
**Prerequisites**: `plan.md`, `spec.md`, `research.md`, `data-model.md`, `quickstart.md`

**Tests**: Incluidos para la carga, seguridad de reemplazo, relaciones y recorridos de interfaz, según la constitución del proyecto.

**Organization**: Tareas agrupadas por historia de usuario. Las casillas reflejan el estado validado en el árbol de trabajo; actualmente todas las tareas están completadas.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Puede ejecutarse en paralelo porque trabaja en archivos distintos y no tiene dependencia pendiente.
- **[Story]**: Historia de usuario de `spec.md` a la que corresponde la tarea.
- Las rutas indicadas son relativas a la raíz del repositorio.

## Phase 1: User Story 1 - Explorar el CRM desde el primer inicio (Priority: P1)

**Goal**: Poblar una instalación limpia con datos demo realistas, válidos y coherentes, sin sobreescribir datos existentes ni ejecutarse automáticamente en Vitest.

**Independent Test**: Verificar carga forzada, formatos y relaciones; confirmar que carga automática no modifica datos del usuario y no se activa en Vitest.

### Tests for User Story 1

- [x] T001 [US1] Añadir pruebas de seed para exclusión de Vitest, preservación de registros, conteos mínimos, formatos de validación, fechas e IDs relacionados en `tests/unit/seed-data.test.js`.
- [x] T002 [US1] Añadir casos de almacenamiento con bandera ya existente y JSON inválido para demostrar que el seed automático no reemplaza ni repara silenciosamente las claves en `tests/unit/seed-data.test.js`.

### Implementation for User Story 1

- [x] T003 [US1] Crear la fixture de entidades, clientes, empleados, documentos/oportunidades, interacciones, tareas y actividades; implementar `ensureSeedData({ force = false } = {})`, bandera y protección de escritura en `src/seed-data.js`.
- [x] T004 [US1] Invocar `ensureSeedData()` después de comprobar errores de almacenamiento y antes de `initializeOperationalState()` en `src/app.js`.

**Checkpoint**: Las colecciones ERP/CRM comparten IDs y referencias válidas; el arranque solo siembra cuando el almacenamiento está vacío y el entorno no es de pruebas.

## Phase 2: User Story 2 - Restaurar el conjunto demo como Jefe (Priority: P1)

**Goal**: Permitir a Jefe restaurar el conjunto con confirmación, sin exponer la acción a Empleado.

**Independent Test**: Comprobar visibilidad por rol, confirmación/cancelación y refresco de estado tras restaurar.

### Tests for User Story 2

- [x] T005 [US2] Añadir pruebas de integración que verifiquen botón oculto para Empleado, botón disponible para Jefe y restauración solo tras confirmar en `tests/integration/seed-demo-ui.test.js`.

### Implementation for User Story 2

- [x] T006 [US2] Añadir el control “Restaurar datos demo”, proteger visibilidad y manejador con `canPerformCurrentAction('entities', 'delete')`, reutilizar `openDeleteConfirmDialog` y refrescar estado/vista en `index.html` y `src/app.js`.

**Checkpoint**: Jefe puede restaurar solo después de confirmar; Empleado no ve ni ejecuta la acción.

## Phase 3: User Story 3 - Interpretar etapas y estados rápidamente (Priority: P2)

**Goal**: Diferenciar visualmente etapas de oportunidades y estados de clientes sin alterar contratos del DOM.

**Independent Test**: Renderizar filas de clientes y oportunidades y verificar etiqueta/clase del badge y preservación de IDs y atributos `data-*`.

### Tests for User Story 3

- [x] T007 [US3] Añadir pruebas de integración de badges por estado y etapa, verificando que se mantienen los atributos existentes, en `tests/integration/seed-demo-ui.test.js`.

### Implementation for User Story 3

- [x] T008 [US3] Renderizar badges de cliente y etapa en las tablas de clientes, oportunidades y cierres próximos, y definir colores para estados de cliente en `src/app.js` y `src/styles.css`.

**Checkpoint**: Ganado se muestra en verde, Perdido en rojo, Negociación/Cierre con sus tonos definidos y los estados de cliente son distinguibles.

## Phase 4: Polish & Cross-Cutting Concerns

**Purpose**: Validación de regresiones y recorrido de demostración.

- [x] T009 Ejecutar `npm test -- --run`, ESLint sobre los archivos JavaScript modificados, `npm run build` y `git diff --check`; mantener los pasos reproducibles en `specs/006-demo-seed-data/quickstart.md`.

## Dependencies & Execution Order

### Phase Dependencies

- **US1 (Phase 1)**: Base de datos demo; T004 depende de la función creada en T003.
- **US2 (Phase 2)**: Depende de `ensureSeedData({ force: true })` de US1; la prueba T005 valida la protección de rol y el flujo de confirmación.
- **US3 (Phase 3)**: Independiente de la carga de seed en cuanto a renderizado, aunque puede usar la fixture US1 para probar estados de forma representativa.
- **Polish (Phase 4)**: Depende de completar las historias seleccionadas y sus pruebas.

### User Story Dependencies

- **US1 (P1)**: Historia base independiente.
- **US2 (P1)**: Depende de la API de restauración forzada de US1 y de la autorización existente.
- **US3 (P2)**: Puede desarrollarse independientemente de US2; reutiliza las filas del CRM.

### Parallel Opportunities

- T005 y T007 comparten `tests/integration/seed-demo-ui.test.js`; deben coordinarse en una sola edición y no ejecutarse en paralelo entre sí.
- T006 modifica `index.html` y `src/app.js`; mantenerlo separado de los cambios de US3 en `src/app.js`.

## Implementation Strategy

1. Se validó la carga, los datos referenciales y los casos de borde de almacenamiento (US1).
2. Se validó la visibilidad por rol y la confirmación/cancelación de la restauración (US2).
3. Se validaron los badges y la preservación de atributos DOM (US3).
4. Se ejecutaron suite completa, lint y build.

## Notes

- `[x]` refleja implementación y validación ya presentes en el árbol de trabajo; no equivale a que el cambio esté committed.
- Las pruebas unitarias y de integración de edge cases/UI se ejecutaron junto con la suite completa.
- Las validaciones y la matriz de roles existentes son contratos; no se deben cambiar para completar estas tareas.
