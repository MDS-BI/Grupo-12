const STORAGE_KEYS = Object.freeze({
  entities: 'erp_base_module:entities',
  documents: 'erp_base_module:documents',
  customers: 'crm_module:customers',
  employees: 'crm_module:employees',
  opportunities: 'crm_module:opportunities',
  interactions: 'crm_module:interactions',
  tasks: 'crm_module:tasks',
  calendarActivities: 'crm_module:calendarActivities'
});

export const SEED_FLAG_KEY = 'crm_module:seeded_v1';

const DAY_MS = 24 * 60 * 60 * 1000;

function dateOffset(days, now) {
  return new Date(now.getTime() + days * DAY_MS).toISOString().slice(0, 10);
}

function dateTimeOffset(days, hour, now) {
  return `${dateOffset(days, now)}T${String(hour).padStart(2, '0')}:00:00.000Z`;
}

function createSeedData(now = new Date()) {
  const customers = [
    {
      id: 'demo-client-001',
      companyName: 'Andes Maquinaria SpA',
      contactName: 'Camila Rojas',
      email: 'camila.rojas@andesmaquinaria.cl',
      phone: '987654321',
      status: 'Activo',
      taxId: '76452810-3',
      category: 'Maquinaria industrial',
      creditLimit: 45000000,
      currency: 'CLP',
      archived: false
    },
    {
      id: 'demo-client-002',
      companyName: 'Aceros del Pacífico Ltda.',
      contactName: 'Rodrigo Muñoz',
      email: 'r.munoz@acerosdelpacifico.cl',
      phone: '976543218',
      status: 'Activo',
      taxId: '96789310-K',
      category: 'Siderurgia y metalurgia',
      creditLimit: 32000000,
      currency: 'CLP',
      archived: false
    },
    {
      id: 'demo-client-003',
      companyName: 'Logística Minera Cordillera SpA',
      contactName: 'Daniela Fuentes',
      email: 'd.fuentes@cordilleralogistica.cl',
      phone: '965432187',
      status: 'Posible',
      taxId: '77531842-6',
      category: 'Logística minera',
      creditLimit: 18000000,
      currency: 'CLP',
      archived: false
    },
    {
      id: 'demo-client-004',
      companyName: 'Suministros Industriales del Biobío Ltda.',
      contactName: 'Felipe Soto',
      email: 'felipe.soto@sibiobio.cl',
      phone: '954321876',
      status: 'Activo',
      taxId: '77842615-8',
      category: 'Suministros industriales',
      creditLimit: 26000000,
      currency: 'CLP',
      archived: false
    },
    {
      id: 'demo-client-005',
      companyName: 'Energía y Montajes del Norte SpA',
      contactName: 'Valentina Araya',
      email: 'v.araya@montajesnorte.cl',
      phone: '943218765',
      status: 'Posible',
      taxId: '76915423-1',
      category: 'Energía y mantenimiento',
      creditLimit: 38000000,
      currency: 'CLP',
      archived: false
    },
    {
      id: 'demo-client-006',
      companyName: 'Comercial Portuaria Valparaíso SpA',
      contactName: 'Pablo Contreras',
      email: 'p.contreras@comercialportuaria.cl',
      phone: '932187654',
      status: 'Inactivo',
      taxId: '76182394-5',
      category: 'Equipamiento portuario',
      creditLimit: 12000000,
      currency: 'CLP',
      archived: true
    }
  ].map((customer, index) => ({
    ...customer,
    name: customer.companyName,
    entityId: customer.id,
    contact: customer.contactName,
    createdAt: dateTimeOffset(-45 + index, 10, now)
  }));

  const entities = customers.map((customer, index) => ({
    id: customer.id,
    entity_id: `demo-entity-${String(index + 1).padStart(3, '0')}`,
    name: customer.companyName,
    code: `CLI-${String(index + 1).padStart(3, '0')}`,
    taxId: customer.taxId,
    email: customer.email,
    phone: customer.phone,
    address: [
      'Av. Américo Vespucio 1840, Quilicura, Santiago',
      'Camino a Coronel 5580, San Pedro de la Paz',
      'Av. Apoquindo 4501, Las Condes, Santiago',
      'Av. Las Industrias 920, Talcahuano',
      'Av. Pedro Aguirre Cerda 10450, Antofagasta',
      'Av. Errázuriz 1178, Valparaíso'
    ][index],
    category: customer.category,
    creditLimit: customer.creditLimit,
    currency: 'CLP',
    paymentTerms: index % 2 === 0 ? '30 días' : '45 días',
    archived: customer.archived
  }));

  const employees = [
    { id: 'demo-employee-001', name: 'María José Pérez', role: 'Ejecutiva de cuentas' },
    { id: 'demo-employee-002', name: 'Diego González', role: 'Ejecutivo comercial' },
    { id: 'demo-employee-003', name: 'Fernanda Silva', role: 'Coordinadora de operaciones' },
    { id: 'demo-employee-004', name: 'Cristóbal Herrera', role: 'Ingeniero de propuestas' }
  ].map((employee, index) => ({
    ...employee,
    email: `${employee.name.toLowerCase().replace(/ /g, '.').normalize('NFD').replace(/[\u0300-\u036f]/g, '')}@crm-demo.cl`,
    archived: false,
    createdAt: dateTimeOffset(-35 + index, 9, now)
  }));

  const opportunitySeed = [
    { clientId: customers[0].id, employeeId: employees[0].id, stage: 'Calificación', amount: 12800000, days: 3, description: 'Suministro de bombas centrífugas para línea de proceso' },
    { clientId: customers[1].id, employeeId: employees[1].id, stage: 'Propuesta', amount: 24600000, days: 7, description: 'Acero estructural para ampliación de planta' },
    { clientId: customers[2].id, employeeId: employees[3].id, stage: 'Negociación', amount: 18750000, days: 11, description: 'Contrato de transporte de componentes mineros' },
    { clientId: customers[3].id, employeeId: employees[2].id, stage: 'Cierre', amount: 9650000, days: 15, description: 'Stock anual de válvulas y fittings industriales' },
    { clientId: customers[4].id, employeeId: employees[0].id, stage: 'Ganado', amount: 31400000, days: 19, description: 'Mantención preventiva de subestación eléctrica' },
    { clientId: customers[0].id, employeeId: employees[1].id, stage: 'Perdido', amount: 7200000, days: 22, description: 'Repuestos para sistema de chancado' },
    { clientId: customers[2].id, employeeId: employees[3].id, stage: 'Propuesta', amount: 15300000, days: 25, description: 'Arriendo de equipos para faena cordillerana' },
    { clientId: customers[3].id, employeeId: employees[2].id, stage: 'Negociación', amount: 11250000, days: 29, description: 'Renovación de contrato de insumos de soldadura' }
  ];

  const documents = opportunitySeed.map((opportunity, index) => {
    const id = `demo-opportunity-${String(index + 1).padStart(3, '0')}`;
    const customer = customers.find((item) => item.id === opportunity.clientId);
    return {
      id,
      entity_id: opportunity.clientId,
      entityName: customer.companyName,
      employeeId: opportunity.employeeId,
      series: 'OPP',
      folio: 2026001 + index,
      startDate: dateOffset(0, now),
      endDate: dateOffset(opportunity.days, now),
      quantity: 1,
      subtotal: opportunity.amount,
      discount: 0,
      taxAmount: 0,
      totalAmount: opportunity.amount,
      currency: 'CLP',
      paymentTerms: '30 días',
      notes: opportunity.description,
      status: opportunity.stage
    };
  });

  const opportunities = documents.map((document, index) => ({
    id: document.id,
    clientId: opportunitySeed[index].clientId,
    employeeId: opportunitySeed[index].employeeId,
    amount: document.totalAmount,
    closeDate: document.endDate,
    stage: document.status,
    description: opportunitySeed[index].description,
    archived: false,
    _source: 'legacy-document',
    legacyDocumentId: document.id
  }));

  const interactions = [
    { clientId: customers[0].id, employeeId: employees[0].id, type: 'Llamada', daysAgo: 1, description: 'Levantamiento de caudal y presión requerido para dimensionar bombas.' },
    { clientId: customers[1].id, employeeId: employees[1].id, type: 'Correo', daysAgo: 2, description: 'Envío de propuesta técnica y certificados de calidad del acero.' },
    { clientId: customers[2].id, employeeId: employees[3].id, type: 'Reunión', daysAgo: 3, description: 'Revisión de calendario de transporte y accesos a faena.' },
    { clientId: customers[3].id, employeeId: employees[2].id, type: 'Llamada', daysAgo: 4, description: 'Confirmación de disponibilidad de válvulas para despacho.' },
    { clientId: customers[4].id, employeeId: employees[0].id, type: 'Reunión', daysAgo: 5, description: 'Cierre técnico y coordinación de visita de puesta en marcha.' },
    { clientId: customers[0].id, employeeId: employees[1].id, type: 'Correo', daysAgo: 6, description: 'Seguimiento de alternativas de repuestos para el próximo trimestre.' },
    { clientId: customers[2].id, employeeId: employees[3].id, type: 'Llamada', daysAgo: 7, description: 'Validación de alcance y condiciones de seguridad en terreno.' },
    { clientId: customers[3].id, employeeId: employees[2].id, type: 'Correo', daysAgo: 8, description: 'Envío de ficha técnica y condiciones comerciales actualizadas.' }
  ].map((interaction, index) => ({
    id: `demo-interaction-${String(index + 1).padStart(3, '0')}`,
    clientId: interaction.clientId,
    employeeId: interaction.employeeId,
    type: interaction.type,
    date: dateOffset(-interaction.daysAgo, now),
    description: interaction.description,
    archived: false,
    createdAt: dateTimeOffset(-interaction.daysAgo, 14, now)
  }));

  const tasks = [
    { id: 'demo-task-001', ownerUserId: 'Jefe', clientId: customers[0].id, title: 'Revisar margen de propuesta de bombas', days: 1, priority: 'high' },
    { id: 'demo-task-002', ownerUserId: 'Jefe', clientId: customers[1].id, title: 'Aprobar condiciones de crédito', days: 3, priority: 'medium' },
    { id: 'demo-task-003', ownerUserId: 'Empleado', clientId: customers[2].id, title: 'Preparar minuta de reunión con operaciones', days: 1, priority: 'medium' },
    { id: 'demo-task-004', ownerUserId: 'Empleado', clientId: customers[3].id, title: 'Confirmar inventario para despacho', days: 2, priority: 'high' },
    { id: 'demo-task-005', ownerUserId: 'Empleado', clientId: customers[4].id, title: 'Coordinar visita técnica a subestación', days: 5, priority: 'low' }
  ].map((task) => ({
    ...task,
    dueAt: dateTimeOffset(task.days, 15, now),
    status: 'pending',
    description: 'Seguimiento comercial de la cartera demo.',
    relatedRecords: [{
      type: 'customer',
      id: task.clientId,
      customerId: task.clientId,
      label: customers.find((customer) => customer.id === task.clientId).companyName,
      available: true
    }],
    archived: false,
    createdAt: dateTimeOffset(-1, 10, now),
    updatedAt: dateTimeOffset(-1, 10, now)
  }));

  const calendarActivities = [
    { clientId: customers[0].id, employeeId: employees[0].id, ownerUserId: 'Empleado', title: 'Reunión técnica · Andes Maquinaria', type: 'meeting', days: 1, hour: 10, opportunityId: documents[0].id },
    { clientId: customers[1].id, employeeId: employees[1].id, ownerUserId: 'Jefe', title: 'Revisión de propuesta · Aceros del Pacífico', type: 'commercial_activity', days: 2, hour: 12, opportunityId: documents[1].id },
    { clientId: customers[2].id, employeeId: employees[3].id, ownerUserId: 'Empleado', title: 'Llamada de coordinación · Logística Cordillera', type: 'call', days: 3, hour: 15, opportunityId: documents[2].id },
    { clientId: customers[3].id, employeeId: employees[2].id, ownerUserId: 'Empleado', title: 'Visita de inventario · Suministros Biobío', type: 'follow_up', days: 5, hour: 9, opportunityId: documents[3].id },
    { clientId: customers[4].id, employeeId: employees[0].id, ownerUserId: 'Jefe', title: 'Seguimiento de puesta en marcha · Montajes Norte', type: 'event', days: 7, hour: 11, opportunityId: documents[4].id }
  ].map((activity, index) => ({
    id: `demo-calendar-${String(index + 1).padStart(3, '0')}`,
    title: activity.title,
    description: 'Actividad de seguimiento de la oportunidad asociada.',
    type: activity.type,
    status: 'scheduled',
    startAt: dateTimeOffset(activity.days, activity.hour, now),
    endAt: dateTimeOffset(activity.days, activity.hour + 1, now),
    ownerUserId: activity.ownerUserId,
    employeeId: activity.employeeId,
    clientId: activity.clientId,
    participantUserIds: [activity.ownerUserId],
    relatedRecords: [
      {
        type: 'customer',
        id: activity.clientId,
        customerId: activity.clientId,
        label: customers.find((customer) => customer.id === activity.clientId).companyName,
        available: true
      },
      {
        type: 'opportunity',
        id: activity.opportunityId,
        label: [documents.find((document) => document.id === activity.opportunityId)?.series, documents.find((document) => document.id === activity.opportunityId)?.folio].filter(Boolean).join('-'),
        available: true
      }
    ],
    linkedInteractionId: '',
    createdAt: dateTimeOffset(-1, 9, now),
    updatedAt: dateTimeOffset(-1, 9, now)
  }));

  return {
    [STORAGE_KEYS.entities]: entities,
    [STORAGE_KEYS.documents]: documents,
    [STORAGE_KEYS.customers]: customers,
    [STORAGE_KEYS.employees]: employees,
    [STORAGE_KEYS.opportunities]: opportunities,
    [STORAGE_KEYS.interactions]: interactions,
    [STORAGE_KEYS.tasks]: tasks,
    [STORAGE_KEYS.calendarActivities]: calendarActivities
  };
}

function storageKeyIsEmpty(storage, key) {
  const raw = storage.getItem(key);
  if (raw === null || raw.trim() === '') return true;
  try {
    const parsed = JSON.parse(raw);
    return parsed === null || (Array.isArray(parsed) && parsed.length === 0);
  } catch {
    return false;
  }
}

export function ensureSeedData({ force = false } = {}) {
  const storage = globalThis.localStorage;
  if (!storage) throw new Error('No se pudo cargar la data demo: localStorage no está disponible.');

  const isTestEnvironment = import.meta.env?.MODE === 'test' || Boolean(globalThis.__VITEST__);
  const mainKeys = Object.values(STORAGE_KEYS);
  if (!force && (
    isTestEnvironment
    || storage.getItem(SEED_FLAG_KEY) !== null
    || !mainKeys.every((key) => storageKeyIsEmpty(storage, key))
  )) {
    return false;
  }

  const data = createSeedData();
  const previousValues = new Map([...mainKeys, SEED_FLAG_KEY].map((key) => [key, storage.getItem(key)]));
  try {
    for (const [key, value] of Object.entries(data)) {
      storage.setItem(key, JSON.stringify(value));
    }
    storage.setItem(SEED_FLAG_KEY, 'true');
  } catch (error) {
    let rollbackError = null;
    for (const [key, value] of previousValues) {
      try {
        if (value === null) storage.removeItem(key);
        else storage.setItem(key, value);
      } catch (restoreError) {
        rollbackError ||= restoreError;
      }
    }
    if (rollbackError) {
      throw new AggregateError([error, rollbackError], 'No se pudo guardar ni restaurar completamente la data demo.');
    }
    throw error;
  }
  return true;
}
