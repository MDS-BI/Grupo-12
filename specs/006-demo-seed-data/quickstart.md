# Quickstart: Verificar los datos demo

## Preparación

1. Instalar dependencias del proyecto si aún no existen: `npm install`.
2. Ejecutar `npm run dev` y abrir la URL local indicada por Vite.
3. Iniciar sesión con la identidad de prueba `Jefe` para comprobar todas las funciones.

## Comprobaciones manuales

1. En un perfil de navegador limpio, iniciar la app y revisar el Dashboard: KPIs y cierres próximos deben reflejar las oportunidades demo.
2. Abrir **Clientes** y comprobar estados visuales y cliente archivado usando el filtro de archivados.
3. Abrir **Oportunidades** y confirmar etapas con badges. Abrir una ficha 360 y revisar oportunidades e interacciones relacionadas.
4. Abrir **Empleados**, **Interacciones** y **Calendario** para verificar registros vinculados.
5. Cerrar sesión e ingresar como `Empleado`; confirmar que “Restaurar datos demo” no aparece.
6. Volver a `Jefe`, pulsar “Restaurar datos demo”, cancelar y comprobar que los registros se mantienen. Confirmar después y verificar que se refresquen los datos.
7. Añadir o editar un registro, recargar y confirmar que el seed automático no lo reemplaza.

## Validación automatizada

```powershell
npm test -- --run
npx eslint src/seed-data.js src/app.js tests/unit/seed-data.test.js
npm run build
```
