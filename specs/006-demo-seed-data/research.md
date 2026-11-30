# Research: Datos demo realistas y presentación de estados

**Date**: 2026-11-30

## Hallazgos del repositorio

- `src/storage.js` define dos colecciones ERP y seis colecciones CRM en `localStorage`; también contiene las validaciones de clientes, empleados, oportunidades, interacciones y documentos que deben permanecer sin cambios.
- Las entidades ERP y los clientes CRM se resuelven por IDs compatibles en la ficha 360. Los documentos se reconcilian como oportunidades canónicas usando el mismo ID; su fecha de cierre deriva de `endDate`, su etapa de `status` y el monto de `totalAmount`.
- `getReferentialIntegrityReport()` comprueba las referencias CRM de oportunidades e interacciones. `getUpcomingClosures()` excluye etapas terminales y clientes archivados.
- `src/app.js` centraliza `boot()`, `initializeOperationalState()`, `showView()`, autorización de acciones y el diálogo accesible `openDeleteConfirmDialog`.
- `src/styles.css` ya define estilos reutilizables para etapas de oportunidad; se requieren únicamente las variantes de estado de cliente y un estilo discreto para restaurar.
- Vitest usa jsdom y el proyecto ya cuenta con pruebas unitarias y de integración. El modo de prueba debe impedir el seed automático; la carga forzada queda disponible para pruebas explícitas.

## Decisiones

1. **Persistencia directa de fixtures completas**: usar IDs deterministas y escribir las colecciones relacionadas como una operación lógica, en lugar de generar IDs independientes mediante llamadas CRUD consecutivas.
2. **No cambiar `storage.js`**: validar el fixture contra las validaciones públicas existentes en pruebas; los campos y valores del seed deben satisfacer sus contratos.
3. **Protección contra reemplazo**: exigir que todas las colecciones principales estén vacías y que no exista bandera antes de una carga automática. Marcar `crm_module:seeded_v1` al finalizar.
4. **Restauración explícita**: tratar `force: true` como acción destructiva deliberada, protegida en UI por el permiso de Jefe y un diálogo de confirmación.
5. **Calendario y fechas relativas**: derivar fechas de hoy en tiempo de ejecución para que próximos cierres y actividades sigan siendo útiles tras reinstalar la demo.
6. **Presentación localizada**: renderizar badges usando etiquetas ya admitidas y clases CSS seguras basadas en mapas; preservar selectores, IDs y atributos `data-*`.

## Alternativas descartadas

- Sembrar siempre que falte una colección: puede reconstruir un almacén parcial y sobrescribir datos de usuario.
- Usar las operaciones CRUD para cada fixture: crea IDs distintos, dificulta garantizar la simetría documento/oportunidad y puede añadir efectos laterales de sincronización.
- Añadir nuevas validaciones al almacenamiento: no es necesario para la demo y ampliaría el alcance, con riesgo de alterar tests.
- Mostrar el botón a ambos roles y solo ocultar la acción: contradice el requisito de rol y puede exponer una operación destructiva.
