# Feature Specification: Datos demo realistas y presentación de estados

**Feature Branch**: `006-demo-seed-data`  
**Created**: 2026-11-30  
**Status**: Draft  
**Input**: Solicitud del usuario para poblar la SPA con datos demo relacionados, restaurables por Jefe y con badges de estado/etapa.

## User Scenarios & Testing

### User Story 1 - Explorar el CRM desde el primer inicio (Priority: P1)

Al iniciar la aplicación sin datos, un usuario encuentra un CRM poblado con empresas, oportunidades y actividad reciente en vez de vistas vacías.

**Why this priority**: La demo debe permitir probar los flujos principales inmediatamente y mostrar KPIs y cierres relevantes.

**Independent Test**: Con las claves principales vacías, iniciar la app fuera de Vitest y comprobar que las colecciones se pueblan, las referencias existen y los cierres abiertos caen dentro de los siguientes 30 días.

**Acceptance Scenarios**:

1. **Given** las ocho claves principales vacías, sin bandera de seed y fuera de pruebas, **When** la aplicación inicia, **Then** se cargan clientes, entidades, empleados, oportunidades/documentos, interacciones, tareas y actividades de calendario con referencias válidas.
2. **Given** una instalación con datos existentes en cualquiera de las claves principales, **When** la aplicación inicia, **Then** los registros preexistentes no se sobrescriben.
3. **Given** una ejecución de Vitest con almacenamiento vacío, **When** se inicia la app sin `force`, **Then** no se cargan datos automáticamente.

### User Story 2 - Restaurar el conjunto demo como Jefe (Priority: P1)

Jefe puede reponer el conjunto demo tras confirmar que quiere reemplazar los datos de las colecciones demo; Empleado no ve ni puede invocar esta acción.

**Why this priority**: La restauración hace repetible la demostración, pero reemplaza datos y debe estar protegida por rol y confirmación.

**Independent Test**: Iniciar sesión como Jefe y como Empleado, verificar visibilidad, cancelar una restauración y luego confirmarla como Jefe; comprobar el refresco del CRM.

**Acceptance Scenarios**:

1. **Given** una sesión de Jefe, **When** consulta la barra superior, **Then** ve “Restaurar datos demo”.
2. **Given** una sesión de Empleado, **When** consulta o intenta invocar la acción, **Then** el control está oculto y el manejador rechaza la acción.
3. **Given** una sesión de Jefe, **When** confirma la restauración, **Then** `ensureSeedData({ force: true })` vuelve a cargar el conjunto y la vista actual se actualiza.

### User Story 3 - Interpretar etapas y estados rápidamente (Priority: P2)

El usuario distingue visualmente las etapas de oportunidad y los estados de cliente en las tablas sin perder los contratos existentes de la interfaz.

**Why this priority**: Los indicadores visuales mejoran la lectura de la demo sin alterar las acciones ni la navegación.

**Independent Test**: Renderizar tablas con las etapas y estados admitidos y comprobar sus clases de badge, textos, IDs y atributos `data-*`.

**Acceptance Scenarios**:

1. **Given** una oportunidad Ganada o Perdida, **When** se muestra en una tabla, **Then** el badge usa respectivamente un tratamiento verde o rojo.
2. **Given** una oportunidad en Negociación o Cierre, **When** se muestra, **Then** el badge usa el color definido para esa etapa.
3. **Given** un cliente Activo, Posible o Inactivo, **When** se muestra, **Then** su estado aparece como badge diferenciado y los atributos existentes permanecen intactos.

## Edge Cases

- Una sola clave tiene registros y las demás están vacías: el seed automático no reemplaza ni completa silenciosamente los datos.
- La bandera de seed existe aunque algunas claves estén vacías: no se vuelve a sembrar automáticamente.
- Una clave contiene JSON inválido: no se considera vacía para la decisión de carga.
- Una restauración forzada falla al escribir: el error se informa y no se presenta como éxito.
- El usuario intenta restaurar como Empleado o el rol cambia antes de confirmar: se vuelve a comprobar el permiso.
- El seed incluye un cliente archivado: sus referencias y oportunidades activas no deben producir errores de integridad.

## Requirements

### Functional Requirements

- **FR-001**: La aplicación MUST proporcionar al menos 6 entidades/clientes, 4 empleados, 8 oportunidades/documentos, 6 interacciones recientes, tareas para Jefe y Empleado, y actividades programadas de calendario.
- **FR-002**: Los datos MUST usar RUT de 8–9 caracteres alfanuméricos, teléfonos de 8–10 dígitos, moneda CLP, estados admitidos y etapas admitidas por el almacenamiento actual.
- **FR-003**: Entidades/clientes y documentos/oportunidades MUST compartir IDs; las relaciones a clientes y empleados MUST apuntar a registros existentes.
- **FR-004**: El sistema MUST exportar `ensureSeedData({ force = false } = {})`; sin `force`, solo puede sembrar con todas las claves principales vacías, sin bandera `crm_module:seeded_v1` y fuera de Vitest.
- **FR-005**: La carga inicial MUST NOT reemplazar registros creados o editados por el usuario.
- **FR-006**: Con `force: true`, el sistema MUST restaurar el conjunto demo y registrar la bandera de seed.
- **FR-007**: La aplicación MUST llamar a `ensureSeedData()` en `boot()` antes de `initializeOperationalState()`.
- **FR-008**: La restauración MUST estar visible solo para Jefe, usar `openDeleteConfirmDialog` y refrescar el estado operativo y la vista tras confirmar.
- **FR-009**: La interfaz MUST usar badges de color para etapas de oportunidad y estados de cliente sin modificar IDs o atributos `data-*` existentes.
- **FR-010**: La implementación MUST conservar los roles Jefe/Empleado y las validaciones de `src/storage.js`; no añadirá reglas o excepciones que cambien dichos contratos.

### Key Entities

- **Entidad/Cliente**: Empresa B2B chilena con identidad compartida en el almacén ERP y CRM, contacto, estado, teléfono, RUT, rubro y datos comerciales.
- **Empleado**: Persona asignada a oportunidades e interacciones; el usuario responsable de tareas se identifica con `Jefe` o `Empleado`.
- **Oportunidad/Documento**: Registro de pipeline con ID compartido, cliente, empleado, etapa, monto CLP y fecha de cierre.
- **Interacción**: Actividad reciente de tipo Llamada, Correo o Reunión relacionada con cliente y empleado.
- **Tarea/Actividad de calendario**: Seguimiento pendiente o actividad programada con propietario y referencias opcionales a clientes/oportunidades.

## Success Criteria

### Measurable Outcomes

- **SC-001**: En una instalación vacía fuera de pruebas, quedan al menos 6 clientes, 4 empleados y 8 oportunidades visibles en las colecciones de almacenamiento correspondientes.
- **SC-002**: El 100% de las oportunidades y las interacciones seed tiene referencias existentes a cliente y empleado; la relación documento/oportunidad preserva su ID.
- **SC-003**: Todas las oportunidades seed tienen etapa admitida y fecha de cierre dentro de los siguientes 30 días.
- **SC-004**: El seed automático no cambia ninguna colección si al menos una clave contiene datos o si la ejecución es Vitest.
- **SC-005**: Empleado no puede ver ni completar la restauración; Jefe debe confirmarla antes de reemplazar los datos.
- **SC-006**: Las pruebas Vitest existentes y nuevas, ESLint y build terminan sin fallos.

## Assumptions

- Los nombres y dominios de las compañías demo son ficticios, aunque representan rubros plausibles de Chile.
- Los IDs demo son estables para que la correspondencia ERP/CRM se pueda verificar y restaurar de forma repetible.
- La restauración forzada reemplaza las ocho colecciones demo; la interfaz lo advierte antes de continuar.
- Las funciones de validación existentes son la fuente de verdad y no se modifican como parte de esta feature.
