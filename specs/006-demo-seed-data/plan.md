# Implementation Plan: Datos demo realistas y presentación de estados

**Branch**: `006-demo-seed-data` (propuesta; el trabajo está actualmente en `main`) | **Date**: 2026-11-30 | **Spec**: [spec.md](./spec.md)

## Summary

Proveer datos demo realistas y relacionados para que una instalación vacía muestre clientes, oportunidades, interacciones y actividades útiles desde el primer inicio. La aplicación escribirá las dos claves ERP y las seis claves CRM con IDs compartidos, sin sustituir información existente durante el arranque ni ejecutarse automáticamente en Vitest. Un control de restauración reservado a Jefe permitirá volver a cargar el conjunto bajo confirmación. Badges de etapa y estado harán más legibles las tablas sin cambiar contratos del DOM.

La implementación se integra en la SPA existente: `src/seed-data.js` prepara y persiste el conjunto, `src/app.js` coordina el arranque y restauración, `index.html` aporta el botón, y `src/styles.css` define los estilos de badges. No requiere dependencias nuevas ni cambios a `src/storage.js` o `src/authorization.js`.

## Technical Context

**Language/Version**: JavaScript ES modules, ES2022 en navegador; Node.js/npm para herramientas  
**Primary Dependencies**: Vite 8.x, Vitest 4.x, jsdom y ESLint 9.x existentes  
**Storage**: `localStorage`; claves ERP `erp_base_module:entities`, `erp_base_module:documents` y seis claves `crm_module:*`  
**Testing**: Vitest con jsdom; pruebas unitarias de seed/validación y suite existente de integración  
**Target Platform**: Aplicación web estática en navegadores modernos  
**Project Type**: SPA frontend-only con JavaScript vanilla, HTML y CSS  
**Performance Goals**: Carga síncrona pequeña y determinista de datos locales; sin solicitudes de red  
**Constraints**: Preservar roles Jefe/Empleado y validadores existentes; no auto-seed en Vitest; no sobrescribir datos de usuario en el arranque; respetar IDs y atributos `data-*` actuales  
**Scale/Scope**: 6 clientes/entidades, 4 empleados, 8 oportunidades/documentos, 8 interacciones, tareas para ambos roles y actividades futuras de calendario

## Constitution Check

| Principle | Gate | Status | Notes |
|-----------|------|--------|-------|
| I. Code Quality & Maintainability | Cambios acotados, legibles y coherentes con la SPA | PASS | Usar un módulo de seed pequeño y las funciones de inicialización ya existentes. |
| II. Test-First & Verification | Cubrir datos, relaciones y no sobrescritura; ejecutar regresión | PASS | Agregar pruebas Vitest focalizadas y validar fixture contra las funciones de `storage.js`. |
| III. User Experience Consistency | Restauración clara, accesible y coherente con los diálogos existentes | PASS | Reutilizar `openDeleteConfirmDialog` y badges existentes para etapas. |
| IV. Performance & Reliability | Arranque estable, sin red y resistente a escritura fallida | PASS | Escribir solo al primer inicio vacío; persistir bandera al finalizar y propagar fallos. |

**Post-design re-check**: PASS. No se amplía la arquitectura, no se incorporan dependencias y no se cambian permisos ni validaciones.

## Design

### Carga y preservación de datos

- Exportar `ensureSeedData({ force = false } = {})` desde `src/seed-data.js`.
- En modo normal, cargar solo si las ocho claves principales están vacías, la bandera `crm_module:seeded_v1` no existe y el entorno no es Vitest (`import.meta.env?.MODE !== 'test'` y `!globalThis.__VITEST__`).
- No interpretar almacenamiento no vacío o ilegible como vacío; evitar así sobrescribir información. La bandera se escribe al final de la carga.
- La opción `force` sustituye las ocho claves demo. La interfaz la invoca únicamente después de autorización de Jefe y confirmación accesible, dejando explícito que los datos serán reemplazados.
- Fechas de cierre y actividades se calculan respecto de la fecha de ejecución; las oportunidades abiertas quedan dentro de los siguientes 30 días.

### Conjunto y relaciones

- Usar compañías ficticias plausibles de rubros industriales/comerciales chilenos, RUT con 8–9 caracteres alfanuméricos, teléfonos de 8–10 dígitos y moneda `CLP`.
- Incluir estados de cliente `Posible`, `Activo` e `Inactivo`, con un cliente archivado.
- Usar etapas válidas: `Calificación`, `Propuesta`, `Negociación`, `Cierre`, `Ganado` y `Perdido`.
- Mantener el ID de cliente igual en entidad ERP y cliente CRM; usar el ID del documento como ID de oportunidad canónica, con `clientId`/`entity_id` y `employeeId` vinculados a registros existentes.
- Vincular interacciones y actividades con clientes y empleados existentes. Crear tareas pendientes con `ownerUserId` `Jefe` y `Empleado`.

### Arranque, permisos y presentación

- Invocar `ensureSeedData()` en `boot()` tras comprobar errores de almacenamiento y antes de `initializeOperationalState()`.
- Añadir “Restaurar datos demo” a la barra superior. Mostrarlo solo cuando `canPerformCurrentAction('entities', 'delete')` sea verdadero y volver a verificar permisos en los manejadores.
- Confirmar la restauración mediante `openDeleteConfirmDialog`; después de cargar, ejecutar `initializeOperationalState()` y `showView(readPersistedView())`.
- Reutilizar clases CSS de etapas y agregar clases visuales para `Activo`, `Posible` e `Inactivo`. En las tablas solo envolver el texto en badges, sin cambiar IDs o atributos `data-*`.

## Project Structure

### Documentation (this feature)

```text
specs/006-demo-seed-data/
├── plan.md
├── research.md
├── data-model.md
└── quickstart.md
```

### Source Code (repository root)

```text
index.html                 # Botón de restauración con atributo hidden inicial
src/
├── app.js                  # Arranque, visibilidad/guardas del botón y render de badges
├── seed-data.js            # Fixture, condición segura de carga y restauración forzada
├── storage.js              # Contratos de validación existentes; sin cambios
└── styles.css              # Badges de estado de cliente
tests/
└── unit/
    └── seed-data.test.js   # Carga, preservación, relaciones y validaciones
```

**Structure Decision**: Mantener el proyecto frontend existente. No crear servicios, migraciones, nuevas claves de autenticación ni subproyectos. La fixture usa las claves de negocio ya existentes y una única bandera de versión para evitar que el primer inicio vuelva a sembrar.

## Validation

1. Verificar que la carga ordinaria no hace nada en Vitest, cuando hay registros existentes o cuando existe la bandera.
2. Verificar restauración forzada, conteos mínimos, formatos válidos, fechas futuras e IDs relacionados entre ERP y CRM.
3. Confirmar que el botón queda oculto para Empleado, accesible para Jefe y abre el diálogo antes de restaurar.
4. Ejecutar `npm test -- --run`, `npx eslint src/seed-data.js src/app.js tests/unit/seed-data.test.js` y `npm run build`.
5. Revisar `git diff --check` y confirmar que `src/storage.js`, `src/authorization.js` y contratos existentes del DOM no cambiaron.

## Complexity Tracking

No hay violaciones de la constitución ni dependencias nuevas que requieran justificación.
