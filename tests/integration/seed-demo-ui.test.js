import { beforeEach, describe, expect, it } from 'vitest';
import { ensureSeedData } from '../../src/seed-data.js';
import { loadCustomers } from '../../src/storage.js';
import { bootApp, clearStorages, seedAuth } from './live-dom.js';

describe('datos demo: restauración y badges', () => {
  beforeEach(() => {
    clearStorages();
  });

  it('oculta y bloquea la restauración para Empleado', async () => {
    ensureSeedData({ force: true });
    seedAuth('Empleado');
    await bootApp();

    const button = document.querySelector('#restore-demo-data');
    expect(button.hidden).toBe(true);
    button.click();
    expect(document.querySelector('#delete-confirm-dialog').hidden).toBe(true);
    expect(loadCustomers()).toHaveLength(6);
  });

  it('restaura los datos para Jefe solo después de confirmar', async () => {
    ensureSeedData({ force: true });
    const originalName = loadCustomers()[0].companyName;
    const customers = loadCustomers();
    customers[0] = { ...customers[0], companyName: 'Cambio manual del usuario' };
    localStorage.setItem('crm_module:customers', JSON.stringify(customers));
    seedAuth('Jefe');
    await bootApp();

    const button = document.querySelector('#restore-demo-data');
    expect(button.hidden).toBe(false);
    button.click();
    expect(document.querySelector('#delete-confirm-dialog').hidden).toBe(false);
    expect(document.querySelector('#delete-confirm-accept').textContent).toBe('Restaurar datos demo');
    document.querySelector('#delete-confirm-cancel').click();
    expect(loadCustomers()[0].companyName).toBe('Cambio manual del usuario');

    button.click();
    document.querySelector('#delete-confirm-accept').click();
    expect(loadCustomers()).toHaveLength(6);
    expect(loadCustomers()[0].companyName).toBe(originalName);
  });

  it('renderiza badges de estado y etapa sin cambiar los atributos data-* de las filas', async () => {
    ensureSeedData({ force: true });
    seedAuth('Jefe');
    await bootApp();

    const activeClientRow = document.querySelector('#entity-list [data-entity-id="demo-client-001"]');
    expect(activeClientRow.dataset.entityId).toBe('demo-client-001');
    expect(activeClientRow.querySelector('.badge--client-active').textContent).toBe('Activo');
    expect(activeClientRow.querySelector('[data-action="view-client-360"]').dataset.entityId).toBe('demo-client-001');
    const possibleClientRow = document.querySelector('#entity-list [data-entity-id="demo-client-003"]');
    expect(possibleClientRow.querySelector('.badge--client-possible').textContent).toBe('Posible');

    const clientArchiveToggle = document.querySelector('#entity-show-archived');
    clientArchiveToggle.checked = true;
    clientArchiveToggle.dispatchEvent(new Event('change', { bubbles: true }));
    const inactiveClientRow = document.querySelector('#entity-list [data-entity-id="demo-client-006"]');
    expect(inactiveClientRow.querySelector('.badge--client-inactive').textContent).toBe('Inactivo');

    const wonRow = document.querySelector('#document-list [data-document-id="demo-opportunity-005"]');
    const lostRow = document.querySelector('#document-list [data-document-id="demo-opportunity-006"]');
    const closingRow = document.querySelector('#document-list [data-document-id="demo-opportunity-004"]');
    const negotiationRow = document.querySelector('#document-list [data-document-id="demo-opportunity-003"]');
    expect(wonRow.dataset.documentId).toBe('demo-opportunity-005');
    expect(wonRow.querySelector('.status-badge--ganado').textContent).toBe('Ganado');
    expect(lostRow.querySelector('.status-badge--perdido').textContent).toBe('Perdido');
    expect(closingRow.querySelector('.status-badge--cierre').textContent).toBe('Cierre');
    expect(negotiationRow.querySelector('.status-badge--negociacion').textContent).toBe('Negociación');
    expect(wonRow.querySelector('[data-action="edit"]').dataset.documentId).toBe('demo-opportunity-005');

    const upcomingAction = document.querySelector('#upcoming-closures-list [data-action="open-upcoming-opportunity"]');
    expect(upcomingAction.dataset.documentId).toMatch(/^demo-opportunity-/);
    expect(upcomingAction.closest('tr').querySelector('.status-badge')).toBeTruthy();
  });
});
