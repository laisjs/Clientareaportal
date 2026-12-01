export interface Payment {
  id: string;
  date: string;
  amount: number;
  status: 'Pago' | 'Pendente' | 'Falhou';
}

export interface Customer {
  companyName: string;
  tradeName: string;
  document: string;
}

export interface ContractValues {
  currentValue: number;
  originalValue?: number;
  discounts?: number;
  finalValue: number;
}

export interface BillingInfo {
  financialStatus: 'Adimplente' | 'Inadimplente';
  lastBillingDate: string;
  nextBillingDate: string;
  frequency: string;
  paymentMethod: string;
}

export interface TermRecord {
  id: string;
  version: string;
  termDate: string;
  status: 'accepted' | 'pending';
  isNewVersion?: boolean;
  acceptedAt?: string;
}

export interface AgreementTerm {
  hasAdhesionTerm: boolean;
  termDate?: string;
  termAcceptanceStatus?: 'accepted' | 'pending';
  termVersion?: string;
  terms?: TermRecord[];
}

export interface AdditionalService {
  name: string;
  value: number;
  status: 'Ativo' | 'Inativo';
}

export interface Farm {
  id: string;
  name: string;
  location: string;
  area: string;
  status: 'Ativo' | 'Inativo';
  activationDate: string;
  rewardPoints?: number;
}

export interface IncludedProduct {
  name: string;
  description: string;
  icon?: string;
}

/**
 * Como uma alteração de quantidade vale ao longo do contrato:
 * - 'pontual': só naquela remessa; as seguintes voltam ao padrão.
 * - 'permanente': vira o novo padrão daquela remessa em diante.
 * Nenhuma das duas muda o contrato assinado (não gera aditivo).
 */
export type TipoAlteracao = 'pontual' | 'permanente';

export interface ShipmentOrderItem {
  name: string;
  quantity: number;
  /** Quantidade anterior, quando a quantidade do item foi alterada */
  previousQuantity?: number;
}

export interface ShipmentOrder {
  id: string;
  type: 'recurrence' | 'smartlab' | 'replacement' | 'out_of_route';
  orderTypeLabel: string;
  status: string;
  expectedDate: string;
  items: ShipmentOrderItem[];
  /** Quantidade total anterior, quando a quantidade da remessa foi alterada */
  previousTotalQuantity?: number;
  /** Se a alteração vale só para esta remessa ou para as próximas */
  tipoAlteracao?: TipoAlteracao;
}

export interface PartnershipPlan {
  enabled: boolean;
  partnerName: string;
  discountRate: number;
  ratioUnit: string;
}

export interface ContractFreezing {
  isFrozen: boolean;
  type: string;
  startDate: string;
  endDate?: string;
  reason?: string;
}

export interface ProCareQuimico {
  codigo: string;
  nome: string;
  formulacao: string;
  /** Consumo do Pro Care, por vaca e por ordenha */
  mlVacaOrdenha?: number;
  /** Consumo do Rumi Flow, por vaca e por mês (já ajustado às ordenhas da fazenda) */
  litrosVacaMes?: number;
  precoLitro: number;
  volumeEmbalagem: number;
}

export interface ProCareEntrega {
  id: string;
  numero: number;
  saida: string;
  previsaoEntrega: string;
  galoes: number;
  valorEntrega: number;
  status: 'entregue' | 'programada';
  boletos: Payment[];
  foraDaRota?: boolean;
  /** Galões previstos antes da alteração de quantidade */
  galoesAnteriores?: number;
  /** Valor previsto antes da alteração. Só é preciso quando os produtos da remessa têm preços diferentes (Rumi Flow). */
  valorAnterior?: number;
  /** Galões de cada produto na remessa (Rumi Flow, que tem dois produtos de preços diferentes) */
  itens?: { nome: string; galoes: number }[];
  /** Se a alteração vale só para esta remessa ou para as próximas */
  tipoAlteracao?: TipoAlteracao;
}

export interface ProCareData {
  quimicos: ProCareQuimico[];
  /** Volume estimado para o ano — não é uma quantidade fixa de compra */
  galoesAno: number;
  /** Compromisso mínimo de compra no ano (85% do estimado) */
  galoesMinimo: number;
  /** Quantidade padrão de cada remessa na rota, definida na contratação */
  galoesPadrao: number;
  valorContrato: number;
  mediaMensal: number;
  vacasLactacao: number;
  ordenhasPorDia: number;
  rota: {
    nome: string;
    proximaSaida: string;
    dataCorte: string;
    previsaoEntrega: string;
  };
  calendario: ProCareEntrega[];
  /**
   * Boleto da diferença quando o ano do contrato fecha abaixo do mínimo:
   * os galões que faltaram para o mínimo são cobrados ao preço contratado.
   */
  cobrancaMinimo?: Payment;
}

/**
 * Contrato de químicos do Rumi Flow. O Rumi Flow tem dois contratos: o de insumos
 * (os dados do próprio Contract) e este, de químicos, que segue as mesmas regras do
 * Pro Care: volume estimado no ano, mínimo de 85%, remessas trimestrais e galões de 50 L.
 */
export interface ContratoQuimicosRumiFlow {
  identifier: string;
  status: 'Vigente' | 'Encerrado';
  startDate: string;
  endDate?: string;
  summary: string;
  pdfUrl: string;
  billing: BillingInfo;
  agreementTerm: AgreementTerm;
  shipmentOrders: ShipmentOrder[];
  dados: ProCareData;
}

export interface Contract {
  id: string;
  identifier: string;
  status: 'Vigente' | 'Encerrado';
  clientName: string;
  planName: string;
  productName: string;
  startDate: string;
  endDate?: string;
  summary: string;
  pdfUrl: string;
  customer: Customer;
  values: ContractValues;
  billing: BillingInfo;
  paymentHistory: Payment[];
  agreementTerm: AgreementTerm;
  additionalServices?: AdditionalService[];
  farms?: Farm[];
  includedProducts?: IncludedProduct[];
  isOnFarm?: boolean;
  isProCare?: boolean;
  /** Rumi Flow: dois contratos — insumos (este) e químicos (`quimicosRumiFlow`) */
  isRumiFlow?: boolean;
  quimicosRumiFlow?: ContratoQuimicosRumiFlow;
  paymentLink?: {
    status: 'pending' | 'expired' | 'failed';
    url: string;
  };
  partnershipPlan?: PartnershipPlan;
  freezing?: ContractFreezing;
  shipmentOrders?: ShipmentOrder[];
  procare?: ProCareData;
}

/**
 * Visão do contrato de químicos do Rumi Flow no formato do Pro Care, para as telas
 * mostrarem os dois com o mesmo layout e as mesmas regras (volume estimado, mínimo
 * de 85%, alteração pontual ou permanente). `isProCare` aqui só liga esse layout.
 */
export function contratoQuimicosRumiFlow(contrato: Contract): Contract | null {
  const q = contrato.quimicosRumiFlow;
  if (!q) return null;
  return {
    ...contrato,
    id: `${contrato.id}-Q`,
    identifier: q.identifier,
    status: q.status,
    startDate: q.startDate,
    endDate: q.endDate,
    summary: q.summary,
    pdfUrl: q.pdfUrl,
    values: { currentValue: q.dados.valorContrato, finalValue: q.dados.valorContrato },
    billing: q.billing,
    paymentHistory: [],
    agreementTerm: q.agreementTerm,
    shipmentOrders: q.shipmentOrders,
    procare: q.dados,
    isProCare: true,
    isRumiFlow: false,
    quimicosRumiFlow: undefined,
    additionalServices: undefined,
    includedProducts: undefined,
    paymentLink: undefined,
    partnershipPlan: undefined,
    freezing: undefined,
  };
}

export const mockContracts: Contract[] = [
  {
    id: '1',
    identifier: 'CTR-2025-001',
    status: 'Vigente',
    clientName: 'Fazenda Boa Vista',
    planName: 'Ideagri Pro',
    productName: 'Ideagri',
    startDate: '01/01/2025',
    summary: 'Contrato de fornecimento de sistema de gestão de fazendas para controle de produção leiteira, rastreamento de gado e análise de dados. Inclui suporte técnico e atualizações mensais.',
    pdfUrl: '#',
    customer: {
      companyName: 'Boa Vista Agropecuária Ltda',
      tradeName: 'Fazenda Boa Vista',
      document: '12.345.678/0001-90',
    },
    values: {
      currentValue: 2200.00,
      finalValue: 2500.00,
    },
    billing: {
      financialStatus: 'Adimplente',
      lastBillingDate: '01/01/2025',
      nextBillingDate: '01/02/2025',
      frequency: 'Mensal',
      paymentMethod: 'Cartão de Crédito',
    },
    paymentLink: {
      status: 'expired',
      url: '#',
    },
    paymentHistory: [
      { id: 'p1', date: '01/01/2025', amount: 2500.00, status: 'Pago' },
      { id: 'p2', date: '01/12/2024', amount: 2500.00, status: 'Pago' },
      { id: 'p3', date: '01/11/2024', amount: 2500.00, status: 'Pago' },
    ],
    agreementTerm: {
      hasAdhesionTerm: true,
      termDate: '01/01/2025',
      termAcceptanceStatus: 'pending',
      termVersion: '2026-01',
      terms: [
        { id: 'ta1-v1', version: '2025-01', termDate: '01/01/2025', status: 'accepted', acceptedAt: '01/01/2025' },
        { id: 'ta1-v2', version: '2026-01', termDate: '01/03/2026', status: 'pending', isNewVersion: true },
      ],
    },
    additionalServices: [
      { name: 'API de Parceiros', value: 150.00, status: 'Ativo' },
      { name: 'SkyOne', value: 150.00, status: 'Ativo' },
    ],
    farms: [
      { id: 'f1', name: 'Fazenda Boa Vista - Matriz', location: 'São Paulo/SP', area: '500', status: 'Ativo', activationDate: '01/01/2025' },
      { id: 'f1b', name: 'Fazenda Boa Vista - Anexo Sul', location: 'São Paulo/SP', area: '350', status: 'Ativo', activationDate: '15/01/2025' },
    ],
    includedProducts: [
      { name: 'Ideagri App', description: 'Aplicativo móvel para gestão em campo', icon: 'Ideagri' },
      { name: 'Ideagri Desktop', description: 'Sistema de gestão completo para desktop', icon: 'Ideagri' },
      { name: 'Rúmi', description: 'Plataforma de monitoramento de ruminação bovina', icon: 'Rumi Flow' },
      { name: 'Rúmina Insights', description: 'Analytics avançado com IA para decisões estratégicas', icon: 'Rumi Analyzer' },
    ],
  },
  {
    id: '2',
    identifier: 'CTR-2024-089',
    status: 'Vigente',
    clientName: 'Fazenda Santa Clara',
    planName: 'Rumi Flow',
    productName: 'Rumi Flow',
    startDate: '15/06/2024',
    endDate: '15/06/2026',
    summary: 'Contrato de licenciamento do Rumi Flow para monitoramento de ruminação e saúde do rebanho com sensores inteligentes. Inclui análise preditiva de doenças e relatórios de bem-estar animal.',
    pdfUrl: '#',
    customer: {
      companyName: 'Santa Clara Produção Rural S.A.',
      tradeName: 'Fazenda Santa Clara',
      document: '98.765.432/0001-10',
    },
    values: {
      currentValue: 3200.00,
      originalValue: 3500.00,
      discounts: 300.00,
      finalValue: 3200.00,
    },
    billing: {
      financialStatus: 'Adimplente',
      lastBillingDate: '15/12/2024',
      nextBillingDate: '15/01/2025',
      frequency: 'Mensal',
      paymentMethod: 'Boleto',
    },
    partnershipPlan: {
      enabled: true,
      partnerName: 'AgroTech Solutions Ltda',
      discountRate: 10,
      ratioUnit: 'porcentagem',
    },
    freezing: {
      isFrozen: true,
      type: 'Parcial',
      startDate: '01/03/2025',
      endDate: '30/06/2025',
      reason: 'Período de entressafra — suspensão temporária acordada contratualmente.',
    },
    paymentHistory: [
      { id: 'p4', date: '15/12/2024', amount: 3200.00, status: 'Pago' },
      { id: 'p5', date: '15/11/2024', amount: 3200.00, status: 'Pago' },
      { id: 'p6', date: '15/10/2024', amount: 3500.00, status: 'Pago' },
      { id: 'p7', date: '15/09/2024', amount: 3500.00, status: 'Pago' },
    ],
    // Rumi Flow e Pro Care não têm termo de aceite.
    agreementTerm: { hasAdhesionTerm: false },
    isRumiFlow: true,
    quimicosRumiFlow: {
      identifier: 'CTR-2024-089-Q',
      status: 'Vigente',
      startDate: '15/06/2024',
      endDate: '14/06/2025',
      summary: 'Fornecimento trimestral de químicos (Alphacide 30K e Activator) para 400 vacas em lactação, com 2 ordenhas/dia. Contrato anual, com compra mínima de 85% do volume estimado.',
      pdfUrl: '#',
      billing: {
        financialStatus: 'Adimplente',
        lastBillingDate: '15/12/2024',
        nextBillingDate: '15/01/2025',
        frequency: 'Trimestral',
        paymentMethod: 'Boleto',
      },
      // Rumi Flow e Pro Care não têm termo de aceite.
      agreementTerm: { hasAdhesionTerm: false },
      shipmentOrders: [
        {
          id: 'rf-so0',
          type: 'out_of_route',
          orderTypeLabel: 'Primeira remessa · Fora da rota',
          status: 'entregue',
          expectedDate: '19/06/2024',
          items: [
            { name: 'Alphacide 30K 50 L', quantity: 2 },
            { name: 'Alphacide Activator 50 L', quantity: 1 },
          ],
        },
        {
          id: 'rf-so1',
          type: 'recurrence',
          orderTypeLabel: 'Remessa #1',
          status: 'entregue',
          expectedDate: '15/09/2024',
          items: [
            { name: 'Alphacide 30K 50 L', quantity: 4 },
            { name: 'Alphacide Activator 50 L', quantity: 1 },
          ],
        },
        {
          id: 'rf-so2',
          type: 'recurrence',
          orderTypeLabel: 'Remessa #2',
          status: 'entregue',
          expectedDate: '15/12/2024',
          items: [
            { name: 'Alphacide 30K 50 L', quantity: 5, previousQuantity: 4 },
            { name: 'Alphacide Activator 50 L', quantity: 1 },
          ],
          previousTotalQuantity: 5,
          tipoAlteracao: 'pontual',
        },
        {
          id: 'rf-so3',
          type: 'recurrence',
          orderTypeLabel: 'Remessa #3',
          status: 'em_separacao',
          expectedDate: '15/03/2025',
          items: [
            { name: 'Alphacide 30K 50 L', quantity: 6, previousQuantity: 4 },
            { name: 'Alphacide Activator 50 L', quantity: 1 },
          ],
          previousTotalQuantity: 5,
          tipoAlteracao: 'permanente',
        },
      ],
      dados: {
        quimicos: [
          {
            codigo: 'PRD-RF-30K-050',
            nome: 'Alphacide 30K 50 L',
            formulacao: 'Base',
            litrosVacaMes: 0.147,
            precoLitro: 45.89,
            volumeEmbalagem: 50,
          },
          {
            codigo: 'PRD00350',
            nome: 'Alphacide Activator 50 L',
            formulacao: 'Ativador',
            litrosVacaMes: 0.04,
            precoLitro: 106.84,
            volumeEmbalagem: 50,
          },
        ],
        galoesAno: 20,
        galoesMinimo: 17,
        galoesPadrao: 5,
        valorContrato: 58080,
        mediaMensal: 4840,
        vacasLactacao: 400,
        ordenhasPorDia: 2,
        rota: {
          nome: 'Sul Fluminense — RJ',
          proximaSaida: '13/03/2025',
          dataCorte: '06/03/2025',
          previsaoEntrega: '15/03/2025',
        },
        calendario: [
          {
            id: 'rf-e0',
            numero: 0,
            saida: '17/06/2024',
            previsaoEntrega: '19/06/2024',
            galoes: 3,
            itens: [{ nome: 'Alphacide 30K', galoes: 2 }, { nome: 'Alphacide Activator', galoes: 1 }],
            valorEntrega: 9931,
            status: 'entregue',
            foraDaRota: true,
            boletos: [
              { id: 'rf-b0-1', date: '19/07/2024', amount: 3310.33, status: 'Pago' },
              { id: 'rf-b0-2', date: '19/08/2024', amount: 3310.33, status: 'Pago' },
              { id: 'rf-b0-3', date: '19/09/2024', amount: 3310.34, status: 'Pago' },
            ],
          },
          {
            id: 'rf-e1',
            numero: 1,
            saida: '13/09/2024',
            previsaoEntrega: '15/09/2024',
            galoes: 5,
            itens: [{ nome: 'Alphacide 30K', galoes: 4 }, { nome: 'Alphacide Activator', galoes: 1 }],
            valorEntrega: 14520,
            status: 'entregue',
            boletos: [
              { id: 'rf-b1-1', date: '15/10/2024', amount: 4840, status: 'Pago' },
              { id: 'rf-b1-2', date: '15/11/2024', amount: 4840, status: 'Pago' },
              { id: 'rf-b1-3', date: '15/12/2024', amount: 4840, status: 'Pago' },
            ],
          },
          {
            id: 'rf-e2',
            numero: 2,
            saida: '13/12/2024',
            previsaoEntrega: '15/12/2024',
            galoes: 6,
            galoesAnteriores: 5,
            valorAnterior: 14520,
            tipoAlteracao: 'pontual',
            itens: [{ nome: 'Alphacide 30K', galoes: 5 }, { nome: 'Alphacide Activator', galoes: 1 }],
            valorEntrega: 16814.5,
            status: 'entregue',
            boletos: [
              { id: 'rf-b2-1', date: '15/01/2025', amount: 5604.83, status: 'Pendente' },
              { id: 'rf-b2-2', date: '15/02/2025', amount: 5604.83, status: 'Pendente' },
              { id: 'rf-b2-3', date: '15/03/2025', amount: 5604.84, status: 'Pendente' },
            ],
          },
          {
            id: 'rf-e3',
            numero: 3,
            saida: '13/03/2025',
            previsaoEntrega: '15/03/2025',
            galoes: 7,
            galoesAnteriores: 5,
            valorAnterior: 14520,
            tipoAlteracao: 'permanente',
            itens: [{ nome: 'Alphacide 30K', galoes: 6 }, { nome: 'Alphacide Activator', galoes: 1 }],
            valorEntrega: 19109,
            status: 'programada',
            boletos: [],
          },
          {
            id: 'rf-e4',
            numero: 4,
            saida: '13/06/2025',
            previsaoEntrega: '15/06/2025',
            galoes: 7,
            itens: [{ nome: 'Alphacide 30K', galoes: 6 }, { nome: 'Alphacide Activator', galoes: 1 }],
            valorEntrega: 19109,
            status: 'programada',
            boletos: [],
          },
        ],
      },
    },
    farms: [
      { id: 'f2', name: 'Fazenda Santa Clara', location: 'Rio de Janeiro/RJ', area: '300', status: 'Ativo', activationDate: '15/06/2024' },
    ],
  },
  {
    id: '3',
    identifier: 'CTR-2023-042',
    status: 'Encerrado',
    clientName: 'Fazenda Primavera',
    planName: 'Ideagri Pro',
    productName: 'Ideagri',
    startDate: '10/03/2023',
    endDate: '10/03/2024',
    summary: 'Contrato de prestação de serviços de consultoria em gestão de fazendas e implementação do sistema. Contrato finalizado conforme cronograma estabelecido.',
    pdfUrl: '#',
    customer: {
      companyName: 'Primavera Agronegócios Ltda',
      tradeName: 'Fazenda Primavera',
      document: '11.222.333/0001-44',
    },
    values: {
      currentValue: 1800.00,
      finalValue: 1800.00,
    },
    billing: {
      financialStatus: 'Adimplente',
      lastBillingDate: '10/03/2024',
      nextBillingDate: '—',
      frequency: 'Mensal',
      paymentMethod: 'Cartão de Crédito',
    },
    paymentHistory: [
      { id: 'p8', date: '10/03/2024', amount: 1800.00, status: 'Pago' },
      { id: 'p9', date: '10/02/2024', amount: 1800.00, status: 'Pago' },
      { id: 'p10', date: '10/01/2024', amount: 1800.00, status: 'Pago' },
    ],
    // Rumi Flow e Pro Care não têm termo de aceite.
    agreementTerm: { hasAdhesionTerm: false },
    farms: [
      { id: 'f3', name: 'Fazenda Primavera', location: 'Belo Horizonte/MG', area: '400', status: 'Inativo', activationDate: '10/03/2023' },
    ],
    includedProducts: [
      { name: 'Ideagri App', description: 'Aplicativo móvel para gestão em campo', icon: 'Ideagri' },
      { name: 'Ideagri Desktop', description: 'Sistema de gestão completo para desktop', icon: 'Ideagri' },
      { name: 'Rúmi', description: 'Plataforma de monitoramento de ruminação bovina', icon: 'Rumi Flow' },
      { name: 'Rúmina Insights', description: 'Analytics avançado com IA para decisões estratégicas', icon: 'Rumi Analyzer' },
    ],
  },
  {
    id: '4',
    identifier: 'CTR-2024-105',
    status: 'Vigente',
    clientName: 'Fazenda Esperança',
    planName: 'Pro Care',
    productName: 'Pro Care',
    startDate: '20/11/2024',
    summary: 'Fornecimento trimestral de desinfetantes de pós-dip (Rumi Pro Care DCA/DCB) para 180 vacas em lactação, com 2 ordenhas/dia.',
    pdfUrl: '#',
    isProCare: true,
    customer: {
      companyName: 'João Silva - ME',
      tradeName: 'Fazenda Esperança',
      document: '123.456.789-00',
    },
    values: {
      currentValue: 43200.00,
      finalValue: 43200.00,
    },
    billing: {
      financialStatus: 'Adimplente',
      lastBillingDate: '12/06/2025',
      nextBillingDate: '12/07/2025',
      frequency: 'Trimestral',
      paymentMethod: 'Boleto',
    },
    paymentHistory: [
      { id: 'pc-p1', date: '12/11/2024', amount: 10800, status: 'Pago' },
      { id: 'pc-p2', date: '12/02/2025', amount: 13500, status: 'Pago' },
      { id: 'pc-p3', date: '12/05/2025', amount: 16200, status: 'Pago' },
      { id: 'pc-p4', date: '12/08/2025', amount: 16200, status: 'Pendente' },
    ],
    shipmentOrders: [
      {
        id: 'pc-so0',
        type: 'out_of_route',
        orderTypeLabel: 'Primeira remessa · Fora da rota',
        status: 'entregue',
        expectedDate: '05/11/2024',
        items: [
          { name: 'Rumi Pro Care DCA 50 L', quantity: 2 },
          { name: 'Rumi Pro Care DCB 50 L', quantity: 2 },
        ],
      },
      {
        id: 'pc-so1',
        type: 'recurrence',
        orderTypeLabel: 'Remessa #1',
        status: 'entregue',
        expectedDate: '12/11/2024',
        items: [
          { name: 'Rumi Pro Care DCA 50 L', quantity: 4 },
          { name: 'Rumi Pro Care DCB 50 L', quantity: 4 },
        ],
      },
      {
        id: 'pc-so2',
        type: 'recurrence',
        orderTypeLabel: 'Remessa #2',
        status: 'entregue',
        expectedDate: '12/02/2025',
        items: [
          { name: 'Rumi Pro Care DCA 50 L', quantity: 5, previousQuantity: 4 },
          { name: 'Rumi Pro Care DCB 50 L', quantity: 5, previousQuantity: 4 },
        ],
        previousTotalQuantity: 8,
        tipoAlteracao: 'pontual',
      },
      {
        id: 'pc-so3',
        type: 'recurrence',
        orderTypeLabel: 'Remessa #3',
        status: 'entregue',
        expectedDate: '12/05/2025',
        items: [
          { name: 'Rumi Pro Care DCA 50 L', quantity: 6, previousQuantity: 4 },
          { name: 'Rumi Pro Care DCB 50 L', quantity: 6, previousQuantity: 4 },
        ],
        previousTotalQuantity: 8,
        tipoAlteracao: 'permanente',
      },
      {
        id: 'pc-so4',
        type: 'recurrence',
        orderTypeLabel: 'Remessa #4',
        status: 'em_separacao',
        expectedDate: '12/08/2025',
        items: [
          { name: 'Rumi Pro Care DCA 50 L', quantity: 6 },
          { name: 'Rumi Pro Care DCB 50 L', quantity: 6 },
        ],
      },
    ],
    // Rumi Flow e Pro Care não têm termo de aceite.
    agreementTerm: { hasAdhesionTerm: false },
    farms: [
      { id: 'f4', name: 'Fazenda Esperança', location: 'Uberaba/MG', area: '320 ha', status: 'Ativo', activationDate: '20/11/2024' },
    ],
    procare: {
      quimicos: [
        {
          codigo: 'PRD00433',
          nome: 'Rumi Pro Care DCA 50 L',
          formulacao: 'Dióxido de cloro — Base',
          mlVacaOrdenha: 5,
          precoLitro: 27.00,
          volumeEmbalagem: 50,
        },
        {
          codigo: 'PRD00434',
          nome: 'Rumi Pro Care DCB 50 L',
          formulacao: 'Dióxido de cloro — Ativador',
          mlVacaOrdenha: 5,
          precoLitro: 27.00,
          volumeEmbalagem: 50,
        },
      ],
      galoesAno: 32,
      galoesMinimo: 27,
      galoesPadrao: 8,
      valorContrato: 43200,
      mediaMensal: 3600,
      vacasLactacao: 180,
      ordenhasPorDia: 2,
      rota: {
        nome: 'Triângulo Sul — MG',
        proximaSaida: '10/08/2025',
        dataCorte: '03/08/2025',
        previsaoEntrega: '12/08/2025',
      },
      calendario: [
        {
          id: 'e0',
          numero: 0,
          saida: '03/11/2024',
          previsaoEntrega: '05/11/2024',
          galoes: 4,
          valorEntrega: 5400,
          status: 'entregue',
          foraDaRota: true,
          boletos: [
            { id: 'b0-1', date: '05/12/2024', amount: 1800, status: 'Pago' },
            { id: 'b0-2', date: '05/01/2025', amount: 1800, status: 'Pago' },
            { id: 'b0-3', date: '05/02/2025', amount: 1800, status: 'Pago' },
          ],
        },
        {
          id: 'e1',
          numero: 1,
          saida: '10/11/2024',
          previsaoEntrega: '12/11/2024',
          galoes: 8,
          valorEntrega: 10800,
          status: 'entregue',
          boletos: [
            { id: 'b1-1', date: '12/12/2024', amount: 3600, status: 'Pago' },
            { id: 'b1-2', date: '12/01/2025', amount: 3600, status: 'Pago' },
            { id: 'b1-3', date: '12/02/2025', amount: 3600, status: 'Pago' },
          ],
        },
        {
          id: 'e2',
          numero: 2,
          saida: '10/02/2025',
          previsaoEntrega: '12/02/2025',
          galoes: 10,
          galoesAnteriores: 8,
          tipoAlteracao: 'pontual',
          valorEntrega: 13500,
          status: 'entregue',
          boletos: [
            { id: 'b2-1', date: '12/03/2025', amount: 4500, status: 'Pago' },
            { id: 'b2-2', date: '12/04/2025', amount: 4500, status: 'Pago' },
            { id: 'b2-3', date: '12/05/2025', amount: 4500, status: 'Pago' },
          ],
        },
        {
          id: 'e3',
          numero: 3,
          saida: '10/05/2025',
          previsaoEntrega: '12/05/2025',
          galoes: 12,
          galoesAnteriores: 8,
          tipoAlteracao: 'permanente',
          valorEntrega: 16200,
          status: 'entregue',
          boletos: [
            { id: 'b3-1', date: '12/06/2025', amount: 5400, status: 'Pago' },
            { id: 'b3-2', date: '12/07/2025', amount: 5400, status: 'Pendente' },
            { id: 'b3-3', date: '12/08/2025', amount: 5400, status: 'Pendente' },
          ],
        },
        {
          id: 'e4',
          numero: 4,
          saida: '10/08/2025',
          previsaoEntrega: '12/08/2025',
          galoes: 12,
          valorEntrega: 16200,
          status: 'programada',
          boletos: [],
        },
      ],
    },
  },
  {
    id: '6',
    identifier: 'CTR-2024-087',
    status: 'Encerrado',
    clientName: 'Fazenda Santa Rita',
    planName: 'Pro Care',
    productName: 'Pro Care',
    startDate: '01/09/2024',
    endDate: '31/08/2025',
    summary: 'Fornecimento trimestral de desinfetantes de pós-dip (Rumi Pro Care DCA/DCB) para 220 vacas em lactação, com 2 ordenhas/dia. O ano do contrato terminou abaixo do mínimo de compra.',
    pdfUrl: '#',
    isProCare: true,
    customer: {
      companyName: 'Santa Rita Agropecuária Ltda',
      tradeName: 'Fazenda Santa Rita',
      document: '56.789.012/0001-34',
    },
    values: {
      currentValue: 54000.00,
      finalValue: 54000.00,
    },
    billing: {
      financialStatus: 'Adimplente',
      lastBillingDate: '12/09/2025',
      nextBillingDate: '30/09/2025',
      frequency: 'Trimestral',
      paymentMethod: 'Boleto',
    },
    paymentHistory: [
      { id: 'sr-p0', date: '03/09/2024', amount: 5400, status: 'Pago' },
      { id: 'sr-p1', date: '10/09/2024', amount: 10800, status: 'Pago' },
      { id: 'sr-p2', date: '12/12/2024', amount: 8100, status: 'Pago' },
      { id: 'sr-p3', date: '12/03/2025', amount: 8100, status: 'Pago' },
      { id: 'sr-p4', date: '12/06/2025', amount: 8100, status: 'Pago' },
      { id: 'sr-p5', date: '30/09/2025', amount: 5400, status: 'Pendente' },
    ],
    shipmentOrders: [
      {
        id: 'sr-so0',
        type: 'out_of_route',
        orderTypeLabel: 'Primeira remessa · Fora da rota',
        status: 'entregue',
        expectedDate: '03/09/2024',
        items: [
          { name: 'Rumi Pro Care DCA 50 L', quantity: 2 },
          { name: 'Rumi Pro Care DCB 50 L', quantity: 2 },
        ],
      },
      {
        id: 'sr-so1',
        type: 'recurrence',
        orderTypeLabel: 'Remessa #1',
        status: 'entregue',
        expectedDate: '10/09/2024',
        items: [
          { name: 'Rumi Pro Care DCA 50 L', quantity: 4, previousQuantity: 5 },
          { name: 'Rumi Pro Care DCB 50 L', quantity: 4, previousQuantity: 5 },
        ],
        previousTotalQuantity: 10,
        tipoAlteracao: 'pontual',
      },
      {
        id: 'sr-so2',
        type: 'recurrence',
        orderTypeLabel: 'Remessa #2',
        status: 'entregue',
        expectedDate: '12/12/2024',
        items: [
          { name: 'Rumi Pro Care DCA 50 L', quantity: 3, previousQuantity: 5 },
          { name: 'Rumi Pro Care DCB 50 L', quantity: 3, previousQuantity: 5 },
        ],
        previousTotalQuantity: 10,
        tipoAlteracao: 'permanente',
      },
      {
        id: 'sr-so3',
        type: 'recurrence',
        orderTypeLabel: 'Remessa #3',
        status: 'entregue',
        expectedDate: '12/03/2025',
        items: [
          { name: 'Rumi Pro Care DCA 50 L', quantity: 3 },
          { name: 'Rumi Pro Care DCB 50 L', quantity: 3 },
        ],
      },
      {
        id: 'sr-so4',
        type: 'recurrence',
        orderTypeLabel: 'Remessa #4',
        status: 'entregue',
        expectedDate: '12/06/2025',
        items: [
          { name: 'Rumi Pro Care DCA 50 L', quantity: 3 },
          { name: 'Rumi Pro Care DCB 50 L', quantity: 3 },
        ],
      },
    ],
    agreementTerm: {
      hasAdhesionTerm: true,
      termDate: '01/09/2024',
      terms: [
        { id: 'ta6-v1', version: '2024-09', termDate: '01/09/2024', status: 'accepted', acceptedAt: '01/09/2024' },
      ],
    },
    farms: [
      { id: 'f6', name: 'Fazenda Santa Rita', location: 'Lavras/MG', area: '410 ha', status: 'Inativo', activationDate: '01/09/2024' },
    ],
    procare: {
      quimicos: [
        {
          codigo: 'PRD00433',
          nome: 'Rumi Pro Care DCA 50 L',
          formulacao: 'Dióxido de cloro — Base',
          mlVacaOrdenha: 5,
          precoLitro: 27.00,
          volumeEmbalagem: 50,
        },
        {
          codigo: 'PRD00434',
          nome: 'Rumi Pro Care DCB 50 L',
          formulacao: 'Dióxido de cloro — Ativador',
          mlVacaOrdenha: 5,
          precoLitro: 27.00,
          volumeEmbalagem: 50,
        },
      ],
      galoesAno: 40,
      galoesMinimo: 34,
      galoesPadrao: 10,
      valorContrato: 54000,
      mediaMensal: 4500,
      vacasLactacao: 220,
      ordenhasPorDia: 2,
      rota: {
        nome: 'Sul de Minas — MG',
        proximaSaida: '—',
        dataCorte: '—',
        previsaoEntrega: '—',
      },
      calendario: [
        {
          id: 'sr-e0',
          numero: 0,
          saida: '01/09/2024',
          previsaoEntrega: '03/09/2024',
          galoes: 4,
          valorEntrega: 5400,
          status: 'entregue', foraDaRota: true,
          boletos: [
            { id: 'sr-b0-1', date: '03/10/2024', amount: 1800, status: 'Pago' },
            { id: 'sr-b0-2', date: '03/11/2024', amount: 1800, status: 'Pago' },
            { id: 'sr-b0-3', date: '03/12/2024', amount: 1800, status: 'Pago' },
          ],
        },
        {
          id: 'sr-e1',
          numero: 1,
          saida: '08/09/2024',
          previsaoEntrega: '10/09/2024',
          galoes: 8,
          galoesAnteriores: 10,
          tipoAlteracao: 'pontual',
          valorEntrega: 10800,
          status: 'entregue',
          boletos: [
            { id: 'sr-b1-1', date: '10/10/2024', amount: 3600, status: 'Pago' },
            { id: 'sr-b1-2', date: '10/11/2024', amount: 3600, status: 'Pago' },
            { id: 'sr-b1-3', date: '10/12/2024', amount: 3600, status: 'Pago' },
          ],
        },
        {
          id: 'sr-e2',
          numero: 2,
          saida: '10/12/2024',
          previsaoEntrega: '12/12/2024',
          galoes: 6,
          galoesAnteriores: 10,
          tipoAlteracao: 'permanente',
          valorEntrega: 8100,
          status: 'entregue',
          boletos: [
            { id: 'sr-b2-1', date: '12/01/2025', amount: 2700, status: 'Pago' },
            { id: 'sr-b2-2', date: '12/02/2025', amount: 2700, status: 'Pago' },
            { id: 'sr-b2-3', date: '12/03/2025', amount: 2700, status: 'Pago' },
          ],
        },
        {
          id: 'sr-e3',
          numero: 3,
          saida: '10/03/2025',
          previsaoEntrega: '12/03/2025',
          galoes: 6,
          valorEntrega: 8100,
          status: 'entregue',
          boletos: [
            { id: 'sr-b3-1', date: '12/04/2025', amount: 2700, status: 'Pago' },
            { id: 'sr-b3-2', date: '12/05/2025', amount: 2700, status: 'Pago' },
            { id: 'sr-b3-3', date: '12/06/2025', amount: 2700, status: 'Pago' },
          ],
        },
        {
          id: 'sr-e4',
          numero: 4,
          saida: '10/06/2025',
          previsaoEntrega: '12/06/2025',
          galoes: 6,
          valorEntrega: 8100,
          status: 'entregue',
          boletos: [
            { id: 'sr-b4-1', date: '12/07/2025', amount: 2700, status: 'Pago' },
            { id: 'sr-b4-2', date: '12/08/2025', amount: 2700, status: 'Pago' },
            { id: 'sr-b4-3', date: '12/09/2025', amount: 2700, status: 'Pago' },
          ],
        },
      ],
      // Ano fechou com 30 galões recebidos para um mínimo de 34: faltaram 4 galões.
      cobrancaMinimo: { id: 'sr-minimo', date: '30/09/2025', amount: 5400, status: 'Pendente' },
    },
  },
  {
    id: '5',
    identifier: 'CTR-2025-012',
    status: 'Vigente',
    clientName: 'Fazenda Alto da Serra',
    planName: 'On Farm',
    productName: 'On Farm',
    startDate: '15/01/2025',
    summary: 'Contrato de plataforma On Farm para gestão integrada da fazenda com módulos de controle de estoque, nutrição animal, planejamento de safra e análise de solo.',
    pdfUrl: '#',
    isOnFarm: true,
    customer: {
      companyName: 'Alto da Serra Agropecuária Ltda',
      tradeName: 'Fazenda Alto da Serra',
      document: '45.678.901/0001-23',
    },
    values: {
      currentValue: 2800.00,
      finalValue: 2800.00,
    },
    billing: {
      financialStatus: 'Adimplente',
      lastBillingDate: '15/01/2025',
      nextBillingDate: '15/02/2025',
      frequency: 'Mensal',
      paymentMethod: 'Cartão de Crédito',
    },
    paymentLink: {
      status: 'pending',
      url: '#',
    },
    paymentHistory: [
      { id: 'p13', date: '15/01/2025', amount: 2800.00, status: 'Pago' },
    ],
    agreementTerm: {
      hasAdhesionTerm: true,
      termDate: '15/01/2025',
      termAcceptanceStatus: 'pending',
      terms: [
        { id: 'ta5-v1', version: '2025-01', termDate: '15/01/2025', status: 'accepted', acceptedAt: '15/01/2025' },
        { id: 'ta5-v2', version: '2025-06', termDate: '01/06/2025', status: 'pending', isNewVersion: true },
      ],
    },
    additionalServices: [
      { name: 'Módulo de Rastreabilidade', value: 250.00, status: 'Ativo' },
    ],
    farms: [
      { id: 'f5', name: 'Fazenda Alto da Serra - Unidade 1', location: 'Goiás/GO', area: '600', status: 'Ativo', activationDate: '15/01/2025', rewardPoints: 350 },
      { id: 'f5b', name: 'Fazenda Alto da Serra - Unidade 2', location: 'Goiás/GO', area: '450', status: 'Ativo', activationDate: '15/01/2025', rewardPoints: 120 },
    ],
    shipmentOrders: [
      {
        id: 'so1',
        type: 'recurrence',
        orderTypeLabel: 'Recorrência',
        status: 'em_separacao',
        expectedDate: '15/02/2025',
        items: [
          { name: 'Kit Sensor Rúmi Plus', quantity: 2 },
          { name: 'Bateria de Reposição AA', quantity: 8 },
        ],
      },
      {
        id: 'so2',
        type: 'smartlab',
        orderTypeLabel: 'SmartLab',
        status: 'enviado',
        expectedDate: '10/02/2025',
        items: [
          { name: 'Análise de Solo SmartLab Premium', quantity: 1 },
        ],
      },
    ],
  },
];
