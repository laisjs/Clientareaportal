export interface ShipmentItem {
  name: string;
  quantity: number;
}

export interface TrackingEvent {
  date: string;
  description: string;
  location?: string;
}

export interface Shipment {
  id: string;
  orderNumber: string;
  nfNumber?: string;
  trackingCode?: string;
  trackingStatus?: string;
  orderType: 'recurrence' | 'replacement' | 'smartlab';
  orderTypeLabel: string;
  status: 'recebido' | 'a_vencer' | 'atrasado' | 'entregue' | 'em_separacao' | 'aguardando';
  dueDate: string;
  departureDate?: string;
  paymentDate?: string;
  items: ShipmentItem[];
  trackingEvents: TrackingEvent[];
  contractId: string;
  productGroup: string;
  /** Rumi Flow tem dois contratos: a remessa pertence ao de insumos ou ao de químicos */
  contrato?: 'insumos' | 'quimicos';
}

export const mockShipments: Shipment[] = [
  {
    id: 'sh1',
    orderNumber: 'PED-2025-0045',
    nfNumber: '002345',
    trackingCode: 'BR123456789BR',
    trackingStatus: 'Entregue',
    orderType: 'recurrence',
    orderTypeLabel: 'Recorrência',
    status: 'recebido',
    dueDate: '15/01/2025',
    paymentDate: '14/01/2025',
    items: [
      { name: 'Kit Sensor Rúmi Plus', quantity: 2 },
      { name: 'Bateria de Reposição AA', quantity: 8 },
    ],
    trackingEvents: [
      { date: '10/01/2025', description: 'Objeto entregue ao destinatário', location: 'Goiás/GO' },
      { date: '09/01/2025', description: 'Objeto saiu para entrega ao destinatário', location: 'Goiás/GO' },
      { date: '08/01/2025', description: 'Objeto encaminhado para unidade de distribuição', location: 'Belo Horizonte/MG' },
      { date: '06/01/2025', description: 'Objeto postado', location: 'Belo Horizonte/MG' },
    ],
    contractId: '5',
    productGroup: 'On Farm',
  },
  {
    id: 'sh2',
    orderNumber: 'PED-2025-0067',
    nfNumber: '002378',
    trackingCode: 'BR987654321BR',
    trackingStatus: 'Em trânsito',
    orderType: 'smartlab',
    orderTypeLabel: 'SmartLab',
    status: 'a_vencer',
    dueDate: '15/02/2025',
    items: [
      { name: 'Análise de Solo SmartLab Premium', quantity: 1 },
    ],
    trackingEvents: [
      { date: '20/01/2025', description: 'Objeto postado', location: 'Belo Horizonte/MG' },
    ],
    contractId: '5',
    productGroup: 'On Farm',
  },
  {
    id: 'sh3',
    orderNumber: 'PED-2024-0198',
    nfNumber: '001982',
    orderType: 'replacement',
    orderTypeLabel: 'Reposição',
    status: 'recebido',
    dueDate: '10/12/2024',
    paymentDate: '09/12/2024',
    items: [
      { name: 'Colar Sensor Rúmi (Reposição)', quantity: 1 },
    ],
    trackingEvents: [
      { date: '08/12/2024', description: 'Objeto entregue ao destinatário', location: 'Goiás/GO' },
      { date: '07/12/2024', description: 'Objeto saiu para entrega ao destinatário', location: 'Goiás/GO' },
    ],
    contractId: '5',
    productGroup: 'On Farm',
  },
  {
    id: 'sh4',
    orderNumber: 'PED-2025-0091',
    orderType: 'recurrence',
    orderTypeLabel: 'Recorrência',
    status: 'atrasado',
    dueDate: '01/02/2025',
    items: [
      { name: 'Sensor Rúmi Plus Completo', quantity: 1 },
      { name: 'Suporte de Fixação', quantity: 2 },
    ],
    trackingEvents: [],
    contractId: '5',
    productGroup: 'On Farm',
  },
  {
    id: 'pc-sh1',
    orderNumber: 'REM-PC-001',
    nfNumber: '004501',
    orderType: 'recurrence',
    orderTypeLabel: 'Remessa #1',
    status: 'entregue',
    dueDate: '12/11/2024',
    departureDate: '10/11/2024',
    paymentDate: '12/11/2024',
    items: [
      { name: 'Rumi Pro Care DCA 50 L', quantity: 4 },
      { name: 'Rumi Pro Care DCB 50 L', quantity: 4 },
    ],
    trackingEvents: [
      { date: '12/11/2024', description: 'Produto entregue na fazenda', location: 'Uberaba/MG' },
      { date: '11/11/2024', description: 'Veículo em rota de entrega', location: 'Uberaba/MG' },
      { date: '10/11/2024', description: 'Remessa separada e enviada pelo CD', location: 'Belo Horizonte/MG' },
    ],
    contractId: '4',
    productGroup: 'Pro Care',
  },
  {
    id: 'pc-sh2',
    orderNumber: 'REM-PC-002',
    nfNumber: '004812',
    orderType: 'recurrence',
    orderTypeLabel: 'Remessa #2',
    status: 'entregue',
    dueDate: '12/02/2025',
    departureDate: '10/02/2025',
    paymentDate: '12/02/2025',
    items: [
      { name: 'Rumi Pro Care DCA 50 L', quantity: 5 },
      { name: 'Rumi Pro Care DCB 50 L', quantity: 5 },
    ],
    trackingEvents: [
      { date: '12/02/2025', description: 'Produto entregue na fazenda', location: 'Uberaba/MG' },
      { date: '11/02/2025', description: 'Veículo em rota de entrega', location: 'Uberaba/MG' },
      { date: '10/02/2025', description: 'Remessa separada e enviada pelo CD', location: 'Belo Horizonte/MG' },
    ],
    contractId: '4',
    productGroup: 'Pro Care',
  },
  {
    id: 'pc-sh3',
    orderNumber: 'REM-PC-003',
    nfNumber: '005127',
    orderType: 'recurrence',
    orderTypeLabel: 'Remessa #3',
    status: 'entregue',
    dueDate: '12/05/2025',
    departureDate: '10/05/2025',
    paymentDate: '12/05/2025',
    items: [
      { name: 'Rumi Pro Care DCA 50 L', quantity: 6 },
      { name: 'Rumi Pro Care DCB 50 L', quantity: 6 },
    ],
    trackingEvents: [
      { date: '12/05/2025', description: 'Produto entregue na fazenda', location: 'Uberaba/MG' },
      { date: '11/05/2025', description: 'Veículo em rota de entrega', location: 'Uberaba/MG' },
      { date: '10/05/2025', description: 'Remessa separada e enviada pelo CD', location: 'Belo Horizonte/MG' },
    ],
    contractId: '4',
    productGroup: 'Pro Care',
  },
  {
    id: 'pc-sh4',
    orderNumber: 'REM-PC-004',
    orderType: 'recurrence',
    orderTypeLabel: 'Remessa #4',
    status: 'em_separacao',
    dueDate: '12/08/2025',
    departureDate: '10/08/2025',
    items: [
      { name: 'Rumi Pro Care DCA 50 L', quantity: 6 },
      { name: 'Rumi Pro Care DCB 50 L', quantity: 6 },
    ],
    trackingEvents: [],
    contractId: '4',
    productGroup: 'Pro Care',
  },
  {
    id: 'rf-sh1',
    orderNumber: 'REM-RF-Q-001',
    nfNumber: '005301',
    orderType: 'recurrence',
    orderTypeLabel: 'Remessa #1',
    status: 'entregue',
    dueDate: '15/09/2024',
    departureDate: '13/09/2024',
    paymentDate: '15/09/2024',
    items: [
      { name: 'Alphacide 30K 50 L', quantity: 4 },
      { name: 'Alphacide Activator 50 L', quantity: 1 },
    ],
    trackingEvents: [
      { date: '15/09/2024', description: 'Produto entregue na fazenda', location: 'Rio de Janeiro/RJ' },
      { date: '14/09/2024', description: 'Veículo em rota de entrega', location: 'Rio de Janeiro/RJ' },
      { date: '13/09/2024', description: 'Remessa separada e enviada pelo CD', location: 'Belo Horizonte/MG' },
    ],
    contractId: '2',
    productGroup: 'Rumi Flow',
    contrato: 'quimicos',
  },
  {
    id: 'rf-sh2',
    orderNumber: 'REM-RF-Q-002',
    nfNumber: '005688',
    orderType: 'recurrence',
    orderTypeLabel: 'Remessa #2',
    status: 'entregue',
    dueDate: '15/12/2024',
    departureDate: '13/12/2024',
    paymentDate: '15/12/2024',
    items: [
      { name: 'Alphacide 30K 50 L', quantity: 5 },
      { name: 'Alphacide Activator 50 L', quantity: 1 },
    ],
    trackingEvents: [
      { date: '15/12/2024', description: 'Produto entregue na fazenda', location: 'Rio de Janeiro/RJ' },
      { date: '14/12/2024', description: 'Veículo em rota de entrega', location: 'Rio de Janeiro/RJ' },
      { date: '13/12/2024', description: 'Remessa separada e enviada pelo CD', location: 'Belo Horizonte/MG' },
    ],
    contractId: '2',
    productGroup: 'Rumi Flow',
    contrato: 'quimicos',
  },
  {
    id: 'rf-sh3',
    orderNumber: 'REM-RF-Q-003',
    orderType: 'recurrence',
    orderTypeLabel: 'Remessa #3',
    status: 'em_separacao',
    dueDate: '15/03/2025',
    departureDate: '13/03/2025',
    items: [
      { name: 'Alphacide 30K 50 L', quantity: 6 },
      { name: 'Alphacide Activator 50 L', quantity: 1 },
    ],
    trackingEvents: [
    ],
    contractId: '2',
    productGroup: 'Rumi Flow',
    contrato: 'quimicos',
  },
  {
    id: 'rf-sh-i1',
    orderNumber: 'REM-RF-I-001',
    nfNumber: '005640',
    orderType: 'recurrence',
    orderTypeLabel: 'Recorrência',
    status: 'entregue',
    dueDate: '10/12/2024',
    departureDate: '08/12/2024',
    paymentDate: '10/12/2024',
    items: [
      { name: 'Kit de escovas e bicos', quantity: 2 },
      { name: 'Filtro de leite', quantity: 4 },
    ],
    trackingEvents: [
      { date: '10/12/2024', description: 'Produto entregue na fazenda', location: 'Rio de Janeiro/RJ' },
      { date: '09/12/2024', description: 'Veículo em rota de entrega', location: 'Rio de Janeiro/RJ' },
      { date: '08/12/2024', description: 'Remessa separada e enviada pelo CD', location: 'Belo Horizonte/MG' },
    ],
    contractId: '2',
    productGroup: 'Rumi Flow',
    contrato: 'insumos',
  },
  {
    id: 'rf-sh-i2',
    orderNumber: 'REM-RF-I-002',
    orderType: 'recurrence',
    orderTypeLabel: 'Recorrência',
    status: 'em_separacao',
    dueDate: '10/03/2025',
    departureDate: '08/03/2025',
    items: [
      { name: 'Kit de escovas e bicos', quantity: 2 },
      { name: 'Filtro de leite', quantity: 4 },
    ],
    trackingEvents: [
    ],
    contractId: '2',
    productGroup: 'Rumi Flow',
    contrato: 'insumos',
  },
];
