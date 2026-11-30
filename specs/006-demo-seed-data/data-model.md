# Data Model: Datos demo realistas

## Almacenes

Las colecciones son arreglos JSON persistidos en `localStorage`. El seed inicial carga las ocho claves principales y marca la versión en `crm_module:seeded_v1`.

| Clave | Registros previstos | Relación principal |
|-------|---------------------|--------------------|
| `erp_base_module:entities` | 6 entidades | `id` compartido con `crm_module:customers.id`; cada registro conserva `entity_id` ERP |
| `erp_base_module:documents` | 8 documentos/oportunidades | `entity_id` apunta a una entidad existente; `id` comparte identidad con oportunidad CRM |
| `crm_module:customers` | 6 clientes | `id` coincide con la entidad ERP; `entityId` enlaza la contraparte ERP |
| `crm_module:employees` | 4 empleados | `id` referenciado por oportunidades e interacciones |
| `crm_module:opportunities` | 8 oportunidades | `id` coincide con documento ERP; `clientId` y `employeeId` referencian clientes y empleados |
| `crm_module:interactions` | 8 interacciones | `clientId` y `employeeId` referencian clientes y empleados |
| `crm_module:tasks` | 5 tareas pendientes | `ownerUserId` corresponde a `Jefe` o `Empleado`; relaciones describen clientes existentes |
| `crm_module:calendarActivities` | 5 actividades programadas | `clientId`, `employeeId`, responsable y relaciones enlazan registros existentes |

## Restricciones de dominio

- Entidad/cliente: RUT con 8–9 caracteres alfanuméricos, correo válido, teléfono de 8–10 dígitos sin prefijo y moneda `CLP`.
- Cliente: estado dentro de `Posible`, `Activo`, `Inactivo`; un cliente archivado para probar el filtro.
- Oportunidad: etapa dentro de `Prospección`, `Calificación`, `Evaluación`, `Propuesta`, `Negociación`, `Cierre`, `Ganado`, `Perdido`; monto no negativo y fecha ISO `YYYY-MM-DD`.
- Documento: `entity_id` válido, folio positivo, fechas ISO con cierre no anterior al inicio y estado de oportunidad válido.
- Interacción: tipo `Llamada`, `Correo` o `Reunión`; fecha ISO y referencias presentes.
- Calendario: tipo de actividad y estado existentes, fechas/horas válidas y `endAt >= startAt`.

## Política de generación

IDs `demo-*` estables permiten comprobar que las dos vistas usan la misma identidad tras cada restauración. Los registros archivados no serán referenciados por oportunidades, interacciones ni nuevas actividades. Las fechas de oportunidades se calculan con offsets entre 1 y 30 días; las interacciones usan fechas recientes anteriores a hoy.
