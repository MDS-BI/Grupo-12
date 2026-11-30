import { beforeEach, describe, expect, it } from 'vitest';
import { ensureSeedData, SEED_FLAG_KEY } from '../../src/seed-data.js';
import {
  getCustomer360,
  getReferentialIntegrityReport,
  getUpcomingClosures,
  loadCustomers,
  loadDocuments,
  loadEmployees,
  loadEntities,
  loadInteractions,
  loadOpportunities,
  loadTasks,
  validateCustomer,
  validateDocument,
  validateEmployee,
  validateEntity,
  validateInteraction,
  validateOpportunity
} from '../../src/storage.js';

beforeEach(() => {
  localStorage.clear();
});

describe('seed data de demostración', () => {
  it('no se carga automáticamente en Vitest aunque el almacenamiento esté vacío', () => {
    expect(ensureSeedData()).toBe(false);
    expect(localStorage.getItem('erp_base_module:entities')).toBeNull();
    expect(localStorage.getItem(SEED_FLAG_KEY)).toBeNull();
  });

  it('carga registros coherentes al forzar la demo y sincroniza los dos almacenes', () => {
    expect(ensureSeedData({ force: true })).toBe(true);

    expect(loadEntities()).toHaveLength(6);
    expect(loadCustomers()).toHaveLength(6);
    expect(loadEmployees()).toHaveLength(4);
    expect(loadDocuments()).toHaveLength(8);
    expect(loadOpportunities()).toHaveLength(8);
    expect(loadInteractions()).toHaveLength(8);
    expect(loadTasks()).toHaveLength(5);
    expect(localStorage.getItem(SEED_FLAG_KEY)).toBe('true');

    const entities = loadEntities();
    const customers = loadCustomers();
    const employees = loadEmployees();
    const documents = loadDocuments();
    const interactions = loadInteractions();
    const opportunities = loadOpportunities();
    const entitiesById = new Map(entities.map((entity) => [entity.id, entity]));
    for (const customer of customers) {
      expect(entitiesById.has(customer.id)).toBe(true);
      expect(customer.phone).toMatch(/^\d{9}$/);
      expect(customer.currency).toBe('CLP');
      expect(validateCustomer(customer).valid).toBe(true);
    }

    for (const entity of entities) expect(validateEntity(entity).valid).toBe(true);
    for (const employee of employees) expect(validateEmployee(employee).valid).toBe(true);

    const documentsById = new Map(documents.map((document) => [document.id, document]));
    for (const document of documents) expect(validateDocument(document).valid).toBe(true);
    for (const opportunity of opportunities) {
      expect(documentsById.has(opportunity.id)).toBe(true);
      expect(entitiesById.has(opportunity.clientId)).toBe(true);
      const daysUntilClose = (
        new Date(`${opportunity.closeDate}T00:00:00Z`).getTime()
        - new Date(`${new Date().toISOString().slice(0, 10)}T00:00:00Z`).getTime()
      ) / (24 * 60 * 60 * 1000);
      expect(daysUntilClose).toBeGreaterThanOrEqual(1);
      expect(daysUntilClose).toBeLessThanOrEqual(30);
      expect(validateOpportunity(opportunity).valid).toBe(true);
    }
    for (const interaction of interactions) expect(validateInteraction(interaction).valid).toBe(true);

    expect(getReferentialIntegrityReport().items).toEqual([]);
    expect(getUpcomingClosures()).toHaveLength(6);
    expect(getCustomer360('demo-client-001').opportunities).toHaveLength(2);
    expect(getCustomer360('demo-client-001').interactions.length).toBeGreaterThan(0);
    expect(loadCustomers().find((customer) => customer.id === 'demo-client-006').archived).toBe(true);
  });

  it('no reemplaza datos existentes durante la carga automática', () => {
    const existing = JSON.stringify([{ id: 'user-created-client' }]);
    localStorage.setItem('erp_base_module:entities', existing);

    expect(ensureSeedData()).toBe(false);
    expect(localStorage.getItem('erp_base_module:entities')).toBe(existing);
    expect(localStorage.getItem(SEED_FLAG_KEY)).toBeNull();
  });

  it('no vuelve a sembrar cuando ya existe la bandera de versión', () => {
    localStorage.setItem(SEED_FLAG_KEY, 'true');

    expect(ensureSeedData()).toBe(false);
    expect(localStorage.getItem('erp_base_module:entities')).toBeNull();
  });

  it('no trata una clave con JSON inválido como almacenamiento vacío', () => {
    localStorage.setItem('erp_base_module:entities', '{invalid');

    expect(ensureSeedData()).toBe(false);
    expect(localStorage.getItem('erp_base_module:entities')).toBe('{invalid');
    expect(localStorage.getItem(SEED_FLAG_KEY)).toBeNull();
  });
});
