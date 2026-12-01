import { useState, useEffect } from 'react';
import { 
  Calendar, 
  ChevronDown, 
  ChevronRight,
  FilterX, 
  CreditCard, 
  RefreshCw, 
  FileText,
  MapPin,
  Download,
  ChevronUp,
  Truck,
  AlertTriangle,
  Package,
  FlaskConical
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../components/ui/utils';
import { ProductIcon } from '../components/ProductIcon';
import { QuantidadeAlteradaTag } from '../components/QuantidadeAlteradaTag';
import { AlteracaoQuantidadeTabela } from '../components/AlteracaoQuantidadeTabela';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '../components/ui/tabs';
import { mockContracts, contratoQuimicosRumiFlow, type Contract, type Payment as ContractPayment, type ProCareEntrega, type TipoAlteracao } from '../../data/contracts';

interface Payment {
  id: string;
  date: string;
  description: string;
  amount: number;
  status: 'PAGO' | 'PENDENTE' | 'ATRASADO' | 'A FATURAR';
  paymentMethod: string;
  cardLastDigits: string;
  recurrence: string;
  reference: string;
  product: string;
  productName: string; // Nome do produto para mapear o ícone
  recurrenceHint?: string; // Linha de apoio da recorrência (padrão: "Cobrança Automática")
  referenceHint?: string; // Linha de apoio da referência (padrão: o produto)
  alteracaoQuantidade?: { galoesAntes: number; galoesDepois: number; valorAntes: number; valorDepois: number; boletos: number; tipo?: TipoAlteracao; galoesPadrao?: number };
}

const mockPayments: Payment[] = [
  {
    id: '1',
    date: '01/01/2025',
    description: '2 fazendas vinculadas',
    amount: 2500.00,
    status: 'PAGO',
    paymentMethod: 'Cartão final',
    cardLastDigits: '1234',
    recurrence: 'Mensal',
    reference: 'Mensalidade Jan/2025',
    product: 'Ideagri Pro',
    productName: 'Ideagri'
  },
  {
    id: '2',
    date: '01/12/2024',
    description: '2 fazendas vinculadas',
    amount: 2500.00,
    status: 'PAGO',
    paymentMethod: 'Cartão final',
    cardLastDigits: '1234',
    recurrence: 'Mensal',
    reference: 'Mensalidade Dez/2024',
    product: 'Ideagri Pro',
    productName: 'Ideagri'
  },
  {
    id: '3',
    date: '01/11/2024',
    description: '2 fazendas vinculadas',
    amount: 2500.00,
    status: 'PAGO',
    paymentMethod: 'Cartão final',
    cardLastDigits: '1234',
    recurrence: 'Mensal',
    reference: 'Mensalidade Nov/2024',
    product: 'Ideagri Pro',
    productName: 'Ideagri'
  },
  {
    id: '4',
    date: '01/10/2024',
    description: '2 fazendas vinculadas',
    amount: 2500.00,
    status: 'PAGO',
    paymentMethod: 'Cartão final',
    cardLastDigits: '1234',
    recurrence: 'Mensal',
    reference: 'Mensalidade Out/2024',
    product: 'Ideagri Pro',
    productName: 'Ideagri'
  },
  {
    id: '5',
    date: '01/09/2024',
    description: '2 fazendas vinculadas',
    amount: 2500.00,
    status: 'PAGO',
    paymentMethod: 'Cartão final',
    cardLastDigits: '1234',
    recurrence: 'Mensal',
    reference: 'Mensalidade Set/2024',
    product: 'Ideagri Pro',
    productName: 'Ideagri'
  },
  {
    id: '6',
    date: '01/08/2024',
    description: '2 fazendas vinculadas',
    amount: 2500.00,
    status: 'PAGO',
    paymentMethod: 'Cartão final',
    cardLastDigits: '1234',
    recurrence: 'Mensal',
    reference: 'Mensalidade Ago/2024',
    product: 'Ideagri Pro',
    productName: 'Ideagri'
  },
  {
    id: '7',
    date: '01/07/2024',
    description: '2 fazendas vinculadas',
    amount: 2500.00,
    status: 'PAGO',
    paymentMethod: 'Cartão final',
    cardLastDigits: '1234',
    recurrence: 'Mensal',
    reference: 'Mensalidade Jul/2024',
    product: 'Ideagri Pro',
    productName: 'Ideagri'
  },
];

const mockPaymentsRumiFlow: Payment[] = [
  {
    id: 'rf1',
    date: '15/01/2025',
    description: 'Fazenda Boa Esperança',
    amount: 3200.00,
    status: 'PAGO',
    paymentMethod: 'Cartão final',
    cardLastDigits: '5678',
    recurrence: 'Mensal',
    reference: 'Mensalidade Jan/2025',
    product: 'Rumi Flow',
    productName: 'Rumi Flow'
  },
  {
    id: 'rf2',
    date: '15/12/2024',
    description: 'Fazenda Boa Esperança',
    amount: 3200.00,
    status: 'PAGO',
    paymentMethod: 'Cartão final',
    cardLastDigits: '5678',
    recurrence: 'Mensal',
    reference: 'Mensalidade Dez/2024',
    product: 'Rumi Flow',
    productName: 'Rumi Flow'
  },
  {
    id: 'rf3',
    date: '15/11/2024',
    description: 'Fazenda Boa Esperança',
    amount: 3200.00,
    status: 'PAGO',
    paymentMethod: 'Cartão final',
    cardLastDigits: '5678',
    recurrence: 'Mensal',
    reference: 'Mensalidade Nov/2024',
    product: 'Rumi Flow',
    productName: 'Rumi Flow'
  },
  {
    id: 'rf4',
    date: '15/10/2024',
    description: 'Fazenda Boa Esperança',
    amount: 3200.00,
    status: 'PAGO',
    paymentMethod: 'Boleto Bancário',
    cardLastDigits: '',
    recurrence: 'Mensal',
    reference: 'Mensalidade Out/2024',
    product: 'Rumi Flow',
    productName: 'Rumi Flow'
  },
  {
    id: 'rf5',
    date: '15/09/2024',
    description: 'Fazenda Boa Esperança',
    amount: 3200.00,
    status: 'PAGO',
    paymentMethod: 'Boleto Bancário',
    cardLastDigits: '',
    recurrence: 'Mensal',
    reference: 'Mensalidade Set/2024',
    product: 'Rumi Flow',
    productName: 'Rumi Flow'
  },
  {
    id: 'rf6',
    date: '15/08/2024',
    description: 'Fazenda Boa Esperança',
    amount: 3200.00,
    status: 'PAGO',
    paymentMethod: 'Boleto Bancário',
    cardLastDigits: '',
    recurrence: 'Mensal',
    reference: 'Mensalidade Ago/2024',
    product: 'Rumi Flow',
    productName: 'Rumi Flow'
  },
];

const mockPaymentsOnFarm: Payment[] = [
  {
    id: 'of1',
    date: '10/01/2025',
    description: 'Fazenda Monte Verde',
    amount: 1800.00,
    status: 'PAGO',
    paymentMethod: 'Cartão final',
    cardLastDigits: '9012',
    recurrence: 'Mensal',
    reference: 'Mensalidade Jan/2025',
    product: 'On Farm',
    productName: 'On Farm'
  },
  {
    id: 'of2',
    date: '10/12/2024',
    description: 'Fazenda Monte Verde',
    amount: 1800.00,
    status: 'PAGO',
    paymentMethod: 'Cartão final',
    cardLastDigits: '9012',
    recurrence: 'Mensal',
    reference: 'Mensalidade Dez/2024',
    product: 'On Farm',
    productName: 'On Farm'
  },
  {
    id: 'of3',
    date: '10/11/2024',
    description: 'Fazenda Monte Verde',
    amount: 1800.00,
    status: 'PAGO',
    paymentMethod: 'Cartão final',
    cardLastDigits: '9012',
    recurrence: 'Mensal',
    reference: 'Mensalidade Nov/2024',
    product: 'On Farm',
    productName: 'On Farm'
  },
  {
    id: 'of4',
    date: '10/10/2024',
    description: 'Fazenda Monte Verde',
    amount: 1800.00,
    status: 'PAGO',
    paymentMethod: 'Boleto Bancário',
    cardLastDigits: '',
    recurrence: 'Mensal',
    reference: 'Mensalidade Out/2024',
    product: 'On Farm',
    productName: 'On Farm'
  },
  {
    id: 'of5',
    date: '10/09/2024',
    description: 'Fazenda Monte Verde',
    amount: 1800.00,
    status: 'PAGO',
    paymentMethod: 'Boleto Bancário',
    cardLastDigits: '',
    recurrence: 'Mensal',
    reference: 'Mensalidade Set/2024',
    product: 'On Farm',
    productName: 'On Farm'
  },
];

// Pro Care não tem mensalidade: cada remessa trimestral é faturada em um boleto
// por mês coberto, o 1º vencendo 30 dias após a entrega. Os boletos vêm do
// calendário de entregas do contrato, o mesmo exibido em Meus Contratos.
const contratosProCare = mockContracts.filter((c) => c.isProCare && c.procare);

const PROCARE_STATUS: Record<ContractPayment['status'], Payment['status']> = {
  Pago: 'PAGO',
  Pendente: 'PENDENTE',
  Falhou: 'ATRASADO',
};

function nomeRemessa(entrega: ProCareEntrega) {
  return entrega.foraDaRota ? 'Primeira remessa · Fora da rota' : `Remessa #${entrega.numero}`;
}

// Soma meses a uma data DD/MM/AAAA, mantendo o dia.
function somarMeses(data: string, meses: number) {
  const [d, m, a] = data.split('/').map(Number);
  const nova = new Date(a, m - 1 + meses, d);
  return nova.toLocaleDateString('pt-BR');
}

function boletosDaRemessa(entrega: ProCareEntrega, fazenda: string, boletosPorRemessa: number, galoesPadrao: number, produto = 'Pro Care'): Payment[] {
  // Remessa ainda não entregue: os boletos são previstos (1º vence 30 dias após a entrega, um por mês).
  const previstos = entrega.boletos.length === 0;
  const boletos = previstos
    ? Array.from({ length: boletosPorRemessa }, (_, idx) => ({
        id: `${entrega.id}-previsto-${idx + 1}`,
        date: somarMeses(entrega.previsaoEntrega, idx + 1),
        amount: entrega.valorEntrega / boletosPorRemessa,
        status: 'A FATURAR' as const,
      }))
    : entrega.boletos.map((boleto) => ({ ...boleto, status: PROCARE_STATUS[boleto.status] }));
  const total = boletos.length;
  const valorPorGalao = entrega.valorEntrega / entrega.galoes;
  const alteracaoQuantidade = entrega.galoesAnteriores !== undefined
    ? {
        galoesAntes: entrega.galoesAnteriores,
        galoesDepois: entrega.galoes,
        valorAntes: entrega.valorAnterior ?? entrega.galoesAnteriores * valorPorGalao,
        valorDepois: entrega.valorEntrega,
        boletos: boletosPorRemessa,
        tipo: entrega.tipoAlteracao,
        galoesPadrao,
      }
    : undefined;

  return boletos.map((boleto, idx) => ({
    id: boleto.id,
    date: boleto.date,
    description: `${nomeRemessa(entrega)} · boleto ${idx + 1} de ${total}`,
    amount: boleto.amount,
    status: boleto.status,
    paymentMethod: 'Boleto Bancário',
    cardLastDigits: '',
    recurrence: `${total} boletos por remessa`,
    recurrenceHint: 'Um boleto por mês coberto',
    reference: `${nomeRemessa(entrega)} · ${entrega.galoes} galões`,
    referenceHint: `${previstos ? 'Entrega prevista para' : 'Entregue em'} ${entrega.previsaoEntrega} · ${fazenda}`,
    product: produto,
    productName: produto,
    alteracaoQuantidade,
  }));
}

function dataParaNumero(data: string) {
  const [d, m, a] = data.split('/');
  return Number(`${a}${m}${d}`);
}

function PaymentRow({ payment }: { payment: Payment }) {
  const [isExpanded, setIsExpanded] = useState(false);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(value);
  };

  const getStatusColor = (status: Payment['status']) => {
    switch (status) {
      case 'PAGO':
        return { bg: 'bg-[#1bc47d]/10', border: 'border-[#1bc47d]/20', text: 'text-[#1bc47d]' };
      case 'PENDENTE':
        return { bg: 'bg-yellow-50', border: 'border-yellow-200', text: 'text-yellow-600' };
      case 'ATRASADO':
        return { bg: 'bg-red-50', border: 'border-red-200', text: 'text-red-600' };
      case 'A FATURAR':
        return { bg: 'bg-gray-100', border: 'border-gray-200', text: 'text-gray-500' };
    }
  };

  const statusColors = getStatusColor(payment.status);

  return (
    <div className="bg-white rounded-lg border border-gray-200 overflow-hidden mb-1.5 transition-all hover:shadow-sm">
      <div 
        className="px-4 py-2.5 flex items-center justify-between cursor-pointer"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="flex items-center gap-5 flex-1">
          <div className="flex items-center gap-2 min-w-[100px]">
            <span className="text-sm font-bold text-gray-700">{payment.date}</span>
          </div>
          
          <div className="flex items-center gap-2.5">
            <span className="text-gray-200">|</span>
            <div className="flex flex-col items-start gap-1 text-gray-500">
              <span className="text-xs font-medium">{payment.description}</span>
              {payment.alteracaoQuantidade && <QuantidadeAlteradaTag tipo={payment.alteracaoQuantidade.tipo} />}
            </div>
          </div>

          <div className="flex-1"></div>

          <span className="text-sm font-bold text-gray-900">{formatCurrency(payment.amount)}</span>
        </div>

        <div className="flex items-center gap-4 ml-4">
          <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md border ${statusColors.bg} ${statusColors.border} min-w-[80px] justify-center`}>
            <span className={`text-[9px] font-bold tracking-wider uppercase ${statusColors.text}`}>{payment.status}</span>
          </div>

          <ChevronDown 
            className={cn(
              "size-4 text-[#0057e5] transition-transform duration-200",
              isExpanded ? "rotate-180" : ""
            )} 
          />
        </div>
      </div>

      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
          >
            <div className="px-5 pb-5 pt-1 border-t border-gray-100 bg-gray-50/30">
              {payment.alteracaoQuantidade && (
                <AlteracaoQuantidadeTabela {...payment.alteracaoQuantidade} className="mt-4" />
              )}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5 py-6">
                <div className="flex items-start gap-3">
                  <div className="p-2.5 bg-white rounded-lg border border-gray-100 shadow-sm shrink-0">
                    <CreditCard className="size-4 text-[#0057e5]" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Meio de Pagamento</p>
                    <p className="text-sm font-bold text-gray-800 leading-tight">
                      {payment.paymentMethod} {payment.cardLastDigits && `**** ${payment.cardLastDigits}`}
                    </p>
                    {payment.cardLastDigits && <p className="text-[10px] text-gray-400 font-medium mt-0.5">final **** {payment.cardLastDigits}</p>}
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2.5 bg-white rounded-lg border border-gray-100 shadow-sm shrink-0">
                    <RefreshCw className="size-4 text-[#1bc47d]" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Recorrência</p>
                    <p className="text-sm font-bold text-gray-800 leading-tight">{payment.recurrence}</p>
                    <p className="text-[10px] text-gray-400 font-medium mt-0.5">{payment.recurrenceHint ?? 'Cobrança Automática'}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2.5 bg-white rounded-lg border border-gray-100 shadow-sm shrink-0">
                    <FileText className="size-4 text-[#0d99ff]" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Referência</p>
                    <p className="text-sm font-bold text-gray-800 leading-tight">{payment.reference}</p>
                    <p className="text-[10px] text-gray-400 font-medium mt-0.5">{payment.referenceHint ?? payment.product}</p>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-end gap-4 pt-4 border-t border-gray-100">
                {payment.status === 'PAGO' && (
                  <button className="px-5 py-2.5 bg-white border border-gray-200 rounded-lg text-[11px] font-bold text-[#0057e5] uppercase tracking-widest shadow-sm hover:bg-gray-50 transition-colors flex items-center gap-2 cursor-pointer">
                    <Download className="size-3.5" />
                    Download Comprovante
                  </button>
                )}
                
                {(payment.status === 'PENDENTE' || payment.status === 'ATRASADO') && payment.paymentMethod.toLowerCase().includes('boleto') && (
                  <button className="px-5 py-2.5 bg-[#0d99ff] border border-[#0d99ff] rounded-lg text-[11px] font-bold text-white uppercase tracking-widest shadow-sm hover:bg-[#0c88e6] transition-colors flex items-center gap-2 cursor-pointer">
                    <Download className="size-3.5" />
                    Download Boleto
                  </button>
                )}

                {payment.status === 'A FATURAR' && (
                  <p className="text-xs text-gray-500">Este boleto será gerado depois da entrega da remessa.</p>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

interface PaymentSectionProps {
  title: string;
  description: string;
  payments: Payment[];
  productName: string;
  defaultExpanded?: boolean;
  /** Rumi Flow: segunda aba, com os pagamentos do contrato de químicos */
  quimicos?: React.ReactNode;
  /** Boletos do contrato de químicos, para somar ao resumo do cabeçalho */
  quimicosBoletos?: ContractPayment[];
}

const ABA_CLASSE =
  'flex-none h-auto !rounded-none border-0 border-b-2 border-transparent bg-transparent px-4 py-3 text-sm font-semibold text-gray-500 hover:text-gray-800 data-[state=active]:bg-transparent data-[state=active]:border-[#500d5b] data-[state=active]:text-[#500d5b] data-[state=active]:shadow-none';

// Rumi Flow tem dois contratos: o de insumos e o de químicos.
function ContratosAbas({ insumos, quimicos }: { insumos: React.ReactNode; quimicos: React.ReactNode }) {
  return (
    <Tabs defaultValue="insumos" className="gap-0 -mx-4 -mt-2">
      <TabsList className="h-auto w-full justify-start gap-1 !rounded-none bg-white px-4 pb-0 border-b border-gray-200 overflow-x-auto">
        <TabsTrigger value="insumos" className={ABA_CLASSE}>
          <Package className="size-4" />
          Contrato insumos
        </TabsTrigger>
        <TabsTrigger value="quimicos" className={ABA_CLASSE}>
          <FlaskConical className="size-4" />
          Contrato químicos
        </TabsTrigger>
      </TabsList>
      <TabsContent value="insumos" className="px-4">{insumos}</TabsContent>
      <TabsContent value="quimicos" className="px-4">{quimicos}</TabsContent>
    </Tabs>
  );
}

// Lista de pagamentos de um contrato mensal, com a regra de exibição (pendentes + último pago).
function PaymentListBody({ payments }: { payments: Payment[] }) {
  const [visibleCount, setVisibleCount] = useState(3);

  // REGRA DE NEGÓCIO: Ordenar pagamentos
  // 1. Se houver pendentes/atrasados: mostrar [pendentes/atrasados] + [último pago]
  // 2. Se não houver pendentes: mostrar apenas [último pago]
  const sortedPayments = (() => {
    const pending = payments.filter(p => p.status === 'PENDENTE' || p.status === 'ATRASADO');
    const paid = payments.filter(p => p.status === 'PAGO');
    
    if (pending.length > 0) {
      // Há pagamentos pendentes: mostrar pendentes primeiro + último pago
      const lastPaid = paid.length > 0 ? [paid[0]] : [];
      return [...pending, ...lastPaid];
    } else {
      // Não há pendentes: mostrar apenas o último pagamento realizado
      return paid.length > 0 ? [paid[0]] : [];
    }
  })();
  
  const visiblePayments = sortedPayments.slice(0, visibleCount);
  const hasMore = visibleCount < sortedPayments.length;
  const showingAll = visibleCount >= sortedPayments.length && sortedPayments.length > 3;
  
  const handleShowMore = () => {
    setVisibleCount(prev => Math.min(prev + 3, sortedPayments.length));
  };

  const handleShowLess = () => {
    setVisibleCount(3);
  };

  return (
    <>
                <div className="space-y-1.5 pt-3">
                  {visiblePayments.map((payment) => (
                    <PaymentRow key={payment.id} payment={payment} />
                  ))}
                </div>
                
                {(hasMore || showingAll) && (
                  <div className="mt-3 flex justify-end">
                    {hasMore ? (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleShowMore();
                        }}
                        className="flex items-center gap-2 px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-xs font-semibold text-gray-600 hover:bg-gray-50 hover:border-gray-300 transition-colors"
                      >
                        <ChevronDown className="size-3.5" />
                        Ver mais ({sortedPayments.length - visibleCount} restantes)
                      </button>
                    ) : (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleShowLess();
                        }}
                        className="flex items-center gap-2 px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-xs font-semibold text-gray-600 hover:bg-gray-50 hover:border-gray-300 transition-colors"
                      >
                        <ChevronUp className="size-3.5" />
                        Ver menos
                      </button>
                    )}
                  </div>
                )}
    </>
  );
}

function PaymentSection({ title, description, payments, productName, defaultExpanded = false, quimicos, quimicosBoletos = [] }: PaymentSectionProps) {
  const [isExpanded, setIsExpanded] = useState(defaultExpanded);
  
  // Sincronizar com defaultExpanded quando ele mudar
  useEffect(() => {
    setIsExpanded(defaultExpanded);
  }, [defaultExpanded]);
  

  // Não renderizar a seção se não houver pagamentos
  if (!payments || payments.length === 0) {
    return null;
  }

  // Calcular métricas
  const totalPaid = payments.reduce((sum, p) => sum + p.amount, 0);
  const lastPayment = payments[0]; // Assumindo que está ordenado por data decrescente
  const pendingCount =
    payments.filter(p => p.status === 'PENDENTE' || p.status === 'ATRASADO').length +
    quimicosBoletos.filter(b => b.status !== 'Pago').length;
  const totalPagamentos = payments.length + quimicosBoletos.length;

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(value);
  };

  const lista = <PaymentListBody payments={payments} />;

  return (
    <section className="mb-2">
      <div 
        className="bg-white rounded-lg border border-gray-200 overflow-hidden transition-all hover:shadow-sm"
      >
        {/* Header Colapsável */}
        <div 
          className="px-4 py-2.5 flex items-center justify-between cursor-pointer hover:bg-gray-50/50 transition-colors"
          onClick={() => setIsExpanded(!isExpanded)}
        >
          <div className="flex items-center gap-2.5">
            <ProductIcon productName={productName} size="sm" />
            <h2 className="text-sm font-semibold text-gray-900">{title}</h2>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3 text-sm text-gray-500">
              <span>
                <span className="font-semibold">{totalPagamentos}</span> pagamento{totalPagamentos > 1 ? 's' : ''}
              </span>
              <span className="text-gray-300">•</span>
              <span>
                Último: <span className="font-semibold">{lastPayment.date}</span>
              </span>
              {pendingCount > 0 && (
                <>
                  <span className="text-gray-300">•</span>
                  <span className="px-2 py-0.5 bg-yellow-100 border border-yellow-200 rounded-md text-[9px] font-bold text-yellow-700 uppercase">
                    {pendingCount} pendente{pendingCount > 1 ? 's' : ''}
                  </span>
                </>
              )}
            </div>

            <ChevronDown 
              className={cn(
                "size-4 text-[#0057e5] transition-transform duration-200 shrink-0",
                isExpanded ? "rotate-180" : ""
              )} 
            />
          </div>
        </div>

        {/* Conteúdo Expansível */}
        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
            >
              <div className="px-4 pb-4 pt-2 border-t border-gray-100 bg-gray-50/30">
                {quimicos ? <ContratosAbas insumos={lista} quimicos={quimicos} /> : lista}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

// Boleto da diferença do mínimo anual, no mesmo formato dos boletos das remessas.
function boletoDiferencaMinimo(cobranca: ContractPayment, galoesFaltantes: number, fazenda: string, produto = 'Pro Care'): Payment {
  return {
    id: cobranca.id,
    date: cobranca.date,
    description: `Diferença do mínimo anual · ${galoesFaltantes} galões`,
    amount: cobranca.amount,
    status: PROCARE_STATUS[cobranca.status],
    paymentMethod: 'Boleto Bancário',
    cardLastDigits: '',
    recurrence: 'Cobrança única',
    recurrenceHint: 'Fechamento do ano do contrato',
    reference: 'Mínimo de compra não atingido',
    referenceHint: `Galões que faltaram para o mínimo, ao preço contratado · ${fazenda}`,
    product: produto,
    productName: produto,
  };
}

// Boletos de um contrato com volume estimado (Pro Care e químicos do Rumi Flow), agrupados por remessa.
function ProCarePaymentBody({ contrato, produto = 'Pro Care' }: { contrato: Contract; produto?: string }) {
  const [visibleCount, setVisibleCount] = useState(2);
  if (!contrato.procare) return null;
  const pc = contrato.procare;
  const fazenda = contrato.clientName;

  const formatCurrency = (value: number) =>
    new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);

  const galoesRecebidos = pc.calendario.filter((e) => e.status === 'entregue').reduce((soma, e) => soma + e.galoes, 0);
  const boletosPorRemessa = pc.calendario.find((e) => e.boletos.length > 0)?.boletos.length ?? 3;

  // Programadas primeiro (a próxima no topo); depois as entregues, da mais recente para a mais antiga.
  const programadas = pc.calendario.filter((e) => e.status === 'programada');
  const proxima = programadas[0];
  const entregues = pc.calendario.filter((e) => e.status === 'entregue').reverse();
  const remessas = [...programadas, ...entregues];
  const visiveis = remessas.slice(0, visibleCount);
  const hasMore = visibleCount < remessas.length;

  return (
    <>
                {/* Boletos agrupados por remessa */}
                <div className="space-y-3 pt-3">
                  {pc.cobrancaMinimo && (
                    <div>
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 mb-1.5 px-1">
                        <AlertTriangle className="size-3.5 text-amber-600 shrink-0" />
                        <span className="text-xs font-semibold text-gray-700">Fechamento do ano</span>
                        <span className="text-xs text-gray-400">
                          · {galoesRecebidos} de {pc.galoesMinimo} galões mínimos recebidos
                        </span>
                      </div>
                      <PaymentRow payment={boletoDiferencaMinimo(pc.cobrancaMinimo, pc.galoesMinimo - galoesRecebidos, fazenda, produto)} />
                    </div>
                  )}
                  {visiveis.map((entrega) => {
                    const programada = entrega.status === 'programada';
                    const boletos = boletosDaRemessa(entrega, fazenda, boletosPorRemessa, pc.galoesPadrao, produto);
                    return (
                      <div key={entrega.id}>
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 mb-1.5 px-1">
                          <Truck className="size-3.5 text-gray-400 shrink-0" />
                          <span className="text-xs font-semibold text-gray-700">{nomeRemessa(entrega)}</span>
                          <span className="text-xs text-gray-400">
                            · {entrega.galoes} galões · {formatCurrency(entrega.valorEntrega)}
                          </span>
                          <span className="text-xs text-gray-400">
                            · {programada ? `entrega prevista para ${entrega.previsaoEntrega}` : `entregue em ${entrega.previsaoEntrega}`}
                          </span>
                          {entrega.id === proxima?.id && (
                            <span className="px-2 py-0.5 bg-gray-100 border border-gray-200 rounded-md text-[9px] font-bold text-gray-500 uppercase">
                              Próxima remessa
                            </span>
                          )}
                        </div>

                        <div className="space-y-1.5">
                          {boletos.map((payment) => (
                            <PaymentRow key={payment.id} payment={payment} />
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {(hasMore || remessas.length > 2) && (
                  <div className="mt-3 flex justify-end">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setVisibleCount(hasMore ? Math.min(visibleCount + 2, remessas.length) : 2);
                      }}
                      className="flex items-center gap-2 px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-xs font-semibold text-gray-600 hover:bg-gray-50 hover:border-gray-300 transition-colors"
                    >
                      {hasMore ? <ChevronDown className="size-3.5" /> : <ChevronUp className="size-3.5" />}
                      {hasMore ? `Ver remessas anteriores (${remessas.length - visibleCount})` : 'Ver menos'}
                    </button>
                  </div>
                )}
    </>
  );
}

function ProCarePaymentSection({ contrato, defaultExpanded = false }: { contrato: Contract; defaultExpanded?: boolean }) {
  const [isExpanded, setIsExpanded] = useState(defaultExpanded);

  useEffect(() => {
    setIsExpanded(defaultExpanded);
  }, [defaultExpanded]);

  if (!contrato.procare) return null;
  const pc = contrato.procare;
  const fazenda = contrato.clientName;
  const encerrado = contrato.status === 'Encerrado';

  const formatCurrency = (value: number) =>
    new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);

  const todosBoletos = [...pc.calendario.flatMap((e) => e.boletos), ...(pc.cobrancaMinimo ? [pc.cobrancaMinimo] : [])];
  const pendentes = todosBoletos.filter((b) => b.status !== 'Pago');
  const proximoVencimento = [...pendentes].sort((a, b) => dataParaNumero(a.date) - dataParaNumero(b.date))[0];

  const corpo = <ProCarePaymentBody contrato={contrato} />;

  return (
    <section className="mb-2">
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden transition-all hover:shadow-sm">
        <div
          className="px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 cursor-pointer hover:bg-gray-50/50 transition-colors"
          onClick={() => setIsExpanded(!isExpanded)}
        >
          <div className="flex items-center gap-2.5">
            <ProductIcon productName="Pro Care" size="sm" />
            <h2 className="text-sm font-semibold text-gray-900">Pro Care</h2>
            <span className="text-xs text-gray-400 hidden sm:inline">· {fazenda}</span>
            {encerrado && (
              <span className="px-2 py-0.5 bg-gray-100 border border-gray-200 rounded-md text-[9px] font-bold text-gray-500 uppercase">
                Contrato encerrado
              </span>
            )}
          </div>

          <div className="flex items-center gap-4">
            <div className="flex flex-wrap items-center gap-3 text-sm text-gray-500">
              <span>
                <span className="font-semibold">{todosBoletos.length}</span> boleto{todosBoletos.length !== 1 ? 's' : ''}
              </span>
              <span className="text-gray-300">•</span>
              {proximoVencimento ? (
                <span>
                  Próximo vencimento: <span className="font-semibold">{proximoVencimento.date}</span>
                </span>
              ) : (
                <span>Nenhum boleto em aberto</span>
              )}
              {pendentes.length > 0 && (
                <>
                  <span className="text-gray-300">•</span>
                  <span className="px-2 py-0.5 bg-yellow-100 border border-yellow-200 rounded-md text-[9px] font-bold text-yellow-700 uppercase">
                    {pendentes.length} pendente{pendentes.length > 1 ? 's' : ''}
                  </span>
                </>
              )}
            </div>
            <ChevronDown
              className={cn('size-4 text-[#0057e5] transition-transform duration-200 shrink-0', isExpanded ? 'rotate-180' : '')}
            />
          </div>
        </div>

        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
            >
              <div className="px-4 pb-4 pt-2 border-t border-gray-100 bg-gray-50/30">
                {corpo}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

export function PaymentsPage() {
  const rumiFlow = mockContracts.find((c) => c.isRumiFlow);
  const contratoQuimicos = rumiFlow ? contratoQuimicosRumiFlow(rumiFlow) : null;

  return (
    <div className="bg-gray-50 pb-20 min-h-screen">
      {/* Header da Página - Seguindo padrão Meus Contratos */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-8 py-8">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold text-gray-400 tracking-widest mb-4">
                <span className="capitalize">Portal iMilk</span>
                <ChevronRight className="size-3" />
                <span className="text-[#0057e5] capitalize">Meus pagamentos</span>
              </div>
              <h1 className="text-3xl font-semibold text-gray-900 tracking-tight">Meus Pagamentos</h1>
              <p className="text-sm text-gray-500 mt-3">Histórico de cobranças e faturas dos seus contratos.</p>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="text-right hidden md:block">
                <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider">Sincronizado em</p>
                <p className="text-sm font-semibold text-gray-900">Hoje, 14:30</p>
              </div>
              <div className="w-px h-8 bg-gray-200 mx-2"></div>
              <div className="flex items-center gap-2 px-4 py-2 bg-gray-50 rounded-lg border border-gray-200">
                <CreditCard className="size-4 text-[#0057e5]" />
                <span className="text-sm font-semibold text-gray-900">Faturas em Dia</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-8 py-8">
        {/* Filter Bar */}
        <div className="bg-white px-6 py-4 rounded-xl border border-gray-200 shadow-sm flex flex-wrap items-end gap-3 mb-6">
          <div className="flex-1 min-w-[180px]">
            <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider mb-1">Contrato</p>
            <div className="relative">
              <select className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-sm font-semibold text-gray-900 appearance-none outline-none focus:ring-1 focus:ring-[#0057e5]/20">
                <option>Todos os contratos</option>
                <option>Ideagri Pró</option>
                <option>Ideagri</option>
                <option>Rumi Flow</option>
                <option>On Farm</option>
                <option>Pro Care</option>
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 size-4 text-gray-400 pointer-events-none" />
            </div>
          </div>

          <div className="flex-1 min-w-[180px]">
            <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider mb-1">Status</p>
            <div className="relative">
              <select className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-sm font-semibold text-gray-900 appearance-none outline-none focus:ring-1 focus:ring-[#0057e5]/20">
                <option>Todos os status</option>
                <option>Pago</option>
                <option>Pendente</option>
                <option>Atrasado</option>
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 size-4 text-gray-400 pointer-events-none" />
            </div>
          </div>

          <div className="flex-1 min-w-[180px]">
            <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider mb-1">Período</p>
            <div className="relative">
              <select className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-sm font-semibold text-gray-900 appearance-none outline-none focus:ring-1 focus:ring-[#0057e5]/20">
                <option>Qualquer período</option>
                <option>Últimos 30 dias</option>
                <option>Últimos 3 meses</option>
                <option>Ano atual</option>
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 size-4 text-gray-400 pointer-events-none" />
            </div>
          </div>

          <button className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-xs font-semibold text-gray-500 flex items-center gap-2 hover:bg-gray-50 transition-colors cursor-pointer">
            <FilterX className="size-4" />
            Limpar Filtros
          </button>
        </div>

        {/* IDEAGRI PRO Section */}
        <PaymentSection
          title="Ideagri Pro"
          description="Histórico de pagamentos do plano avançado"
          payments={mockPayments}
          productName="Ideagri"
        />

        {/* RUMI FLOW Section — contrato de insumos e contrato de químicos */}
        <PaymentSection
          title="Rumi Flow"
          description="Histórico de pagamentos do plano premium"
          payments={mockPaymentsRumiFlow}
          productName="Rumi Flow"
          quimicos={contratoQuimicos ? <ProCarePaymentBody contrato={contratoQuimicos} produto="Rumi Flow" /> : undefined}
          quimicosBoletos={contratoQuimicos?.procare?.calendario.flatMap((e) => e.boletos)}
        />

        {/* ON FARM Section */}
        <PaymentSection
          title="On Farm"
          description="Histórico de pagamentos do plano plus"
          payments={mockPaymentsOnFarm}
          productName="On Farm"
        />

        {/* PRO CARE Section */}
        {contratosProCare.map((contrato) => (
          <ProCarePaymentSection key={contrato.id} contrato={contrato} />
        ))}
      </main>
    </div>
  );
}