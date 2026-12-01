import { useState } from 'react';
import { TermRecord } from '../../data/contracts';
import { TermAcceptanceModal } from './TermAcceptanceModal';
import { Contract, contratoQuimicosRumiFlow } from '../../data/contracts';
import { StatusBadge } from './StatusBadge';
import { ProductIcon } from './ProductIcon';
import { PaymentLinkAlert } from './PaymentLinkAlert';
import { QuantidadeAlteradaTag, descreverAlteracao } from './QuantidadeAlteradaTag';
import { ConsumoAnoProCare } from './ConsumoAnoProCare';
import { AlteracaoQuantidadeTabela, TabelaAntesAgora } from './AlteracaoQuantidadeTabela';
import {
  ChevronDown,
  FileText,
  Calendar,
  Building2,
  IdCard,
  DollarSign,
  CheckCircle,
  AlertCircle,
  FileSignature,
  Package,
  PlusCircle,
  AlertTriangle,
  MapPin,
  CreditCard,
  Star,
  Handshake,
  Snowflake,
  Eye,
  Download,
  Truck,
  FlaskConical,
  Gauge,
  ArrowRight,
  Milk,
  Repeat,
} from 'lucide-react';
import { cn } from './ui/utils';
import { toast } from 'sonner';
import { Tooltip, TooltipTrigger, TooltipContent } from './ui/tooltip';
import { Tabs, TabsList, TabsTrigger, TabsContent } from './ui/tabs';

interface ContractCardProps {
  contract: Contract;
  termPending?: boolean;
  onAcceptTerm?: () => void;
}

// Primeira remessa Pro Care: sai fora da rota e leva uma margem a mais.
const TEXTO_ESTOQUE_SEGURANCA =
  'Esta primeira remessa inclui uma pequena margem a mais (estoque de segurança), para você não ficar sem produto antes da próxima entrega.';

const ORDER_TYPE_BADGE: Record<string, string> = {
  recurrence: 'bg-[#0d99ff]/10 text-[#0d99ff] border border-[#0d99ff]/30',
  replacement: 'bg-yellow-50 text-yellow-600 border border-yellow-200',
  smartlab: 'bg-[#1bc47d]/10 text-[#1bc47d] border border-[#1bc47d]/30',
  out_of_route: 'bg-[#500d5b]/10 text-[#500d5b] border border-[#500d5b]/20',
};


const ORDER_STATUS_LABELS: Record<string, string> = {
  em_separacao: 'Em Separação',
  enviado: 'Enviado',
  entregue: 'Entregue',
  aguardando: 'Aguardando',
};

const ORDER_STATUS_BADGE: Record<string, string> = {
  entregue:    'bg-[#1bc47d]/10 text-[#1bc47d] border border-[#1bc47d]/20',
  enviado:     'bg-[#0d99ff]/10 text-[#0d99ff] border border-[#0d99ff]/20',
  em_separacao:'bg-amber-50 text-amber-700 border border-amber-200',
  aguardando:  'bg-gray-100 text-gray-500 border border-gray-200',
};

const formatCurrency = (value: number) =>
  new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);

const getPaymentStatusColor = (status: 'Pago' | 'Pendente' | 'Falhou') => {
  switch (status) {
    case 'Pago':
      return { bg: 'rgba(27, 196, 125, 0.1)', border: 'rgba(27, 196, 125, 0.3)', text: '#1bc47d' };
    case 'Pendente':
      return { bg: 'rgba(251, 191, 36, 0.1)', border: 'rgba(251, 191, 36, 0.3)', text: '#f59e0b' };
    case 'Falhou':
      return { bg: 'rgba(239, 68, 68, 0.1)', border: 'rgba(239, 68, 68, 0.3)', text: '#ef4444' };
  }
};

export function ContractCard({ contract, termPending, onAcceptTerm }: ContractCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const isActive = contract.status === 'Vigente';
  // No Rumi Flow, a pendência de qualquer um dos dois contratos aparece no cabeçalho.
  const isInadimplente =
    contract.billing?.financialStatus === 'Inadimplente' ||
    contract.quimicosRumiFlow?.billing.financialStatus === 'Inadimplente';

  const cardStyle = isActive
    ? { backgroundColor: 'white', borderColor: isInadimplente ? '#ef4444' : '#e5e7eb', opacity: 1 }
    : { backgroundColor: '#fafafa', borderColor: '#e5e7eb', opacity: 0.85 };


  return (
    <div
      className={`rounded-lg border overflow-hidden transition-all ${isInadimplente ? 'ring-1 ring-red-100' : 'hover:shadow-md'}`}
      style={cardStyle}
    >
      {/* Card Header */}
      <div className="px-4 py-2.5 cursor-pointer" onClick={() => setIsExpanded(!isExpanded)}>
        <div className="flex items-center justify-between gap-8">
          <div className="flex items-center gap-3 flex-1">
            <ProductIcon productName={contract.productName} size="sm" className="shrink-0" />
            <h3 className="text-sm font-semibold text-gray-900">{contract.planName}</h3>
            {termPending && (
              <Tooltip>
                <TooltipTrigger asChild>
                  <div className="flex items-center gap-1.5 px-2.5 py-1 ml-2 bg-amber-50 border border-amber-200 rounded-md cursor-default animate-pulse">
                    <AlertTriangle className="size-3.5 text-amber-600" />
                    <span className="text-[11px] font-semibold text-amber-700 uppercase tracking-wider">Termo pendente</span>
                  </div>
                </TooltipTrigger>
                <TooltipContent side="top">Termo pendente</TooltipContent>
              </Tooltip>
            )}
            {isInadimplente && (
              <div className="flex items-center gap-1.5 px-2.5 py-1 bg-red-50 border border-red-200 rounded-md ml-2 animate-pulse">
                <AlertTriangle className="size-3.5 text-red-600" />
                <span className="text-[11px] font-semibold text-red-600 uppercase tracking-wider">Inadimplente</span>
              </div>
            )}
          </div>

          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <Calendar className="size-4 text-gray-400" />
              <span>
                {isActive
                  ? contract.endDate
                    ? `Início em ${contract.startDate} • Vigente até ${contract.endDate}`
                    : `Início em ${contract.startDate}`
                  : `Início em ${contract.startDate} • Encerrado em ${contract.endDate}`}
              </span>
            </div>
            <StatusBadge status={contract.status} />
            <ChevronDown
              className={`size-5 transition-transform ${isExpanded ? 'rotate-180' : ''}`}
              style={{ color: '#0057e5' }}
            />
          </div>
        </div>
      </div>

      {/* Expanded Content */}
      {isExpanded && (
        contract.isRumiFlow
          ? <RumiFlowAbas contract={contract} termPending={termPending} onAcceptTerm={onAcceptTerm} />
          : <ContractBody contract={contract} termPending={termPending} onAcceptTerm={onAcceptTerm} />
      )}
    </div>
  );
}

// Corpo expandido de um contrato. No Rumi Flow é usado duas vezes: o contrato de
// insumos e o de químicos (este no layout do Pro Care).
function ContractBody({ contract, termPending, onAcceptTerm }: ContractCardProps) {
  const [viewingTerm, setViewingTerm] = useState<TermRecord | null>(null);
  const [expandedRemessas, setExpandedRemessas] = useState<Set<string>>(new Set());
  const [expandedOrders, setExpandedOrders] = useState<Set<string>>(new Set());

  const isInadimplente = contract.billing?.financialStatus === 'Inadimplente';
  const additionalServicesTotal = contract.additionalServices?.reduce((acc, curr) => acc + curr.value, 0) || 0;

  return (
        <div className="border-t border-gray-200 bg-gray-50/50">

          {/* Inadimplente alert */}
          {isInadimplente && (
            <div className="px-5 py-3 bg-red-50 border-b border-red-100 flex items-center gap-4">
              <div className="p-2 bg-red-100 rounded-full">
                <AlertCircle className="size-5 text-red-600" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-bold text-red-900">Atenção: Pendência Financeira Detectada</p>
                <p className="text-xs text-red-700">Identificamos faturas em aberto para este contrato. O acesso aos serviços pode ser afetado.</p>
              </div>
              <button
                className="px-4 py-2 bg-red-600 text-white text-xs font-bold rounded-md hover:bg-red-700 transition-colors"
                onClick={(e) => { e.stopPropagation(); alert('Redirecionando para Segunda Via de Boleto...'); }}
              >
                Regularizar Agora
              </button>
            </div>
          )}

          {/* Termo de Adesão pendente */}
          {termPending && (
            <div className="px-5 py-3 border-b border-blue-100 bg-blue-50 flex items-center gap-4">
              <div className="p-2 bg-blue-100 rounded-full shrink-0">
                <FileSignature className="size-4 text-[#0d99ff]" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-bold text-blue-900">Termo de Adesão pendente de assinatura</p>
                <p className="text-xs text-blue-700 mt-0.5">O aceite formal deste contrato ainda não foi registrado.</p>
              </div>
              {onAcceptTerm && (
                <button
                  className="px-3 py-1.5 text-[11px] font-semibold text-white bg-[#0d99ff] rounded-md hover:bg-blue-600 transition-colors shrink-0"
                  onClick={(e) => { e.stopPropagation(); onAcceptTerm(); }}
                >
                  Aceitar Termo
                </button>
              )}
            </div>
          )}

          {/* Payment Link Alert */}
          {contract.paymentLink && (
            <div className="px-5 py-3 border-b border-gray-200">
              <PaymentLinkAlert status={contract.paymentLink.status} url={contract.paymentLink.url} />
            </div>
          )}

          {/* ── PRO CARE: Calendário de Entregas ── */}
          {contract.isProCare && contract.procare && (() => {
            const pc = contract.procare;
            const nextDelivery = pc.calendario.find(e => e.status === 'programada');
            return (
              <>
                {/* Próxima entrega — banner destacado */}
                {nextDelivery && (
                  <div className="px-5 py-3 bg-[#0057e5]/5 border-b border-[#0057e5]/10 flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-[#0057e5]/10 shrink-0">
                      <Truck className="size-4 text-[#0057e5]" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-[10px] font-bold text-[#0057e5] uppercase tracking-wider mb-0.5">Próxima entrega</p>
                      <p className="text-sm font-semibold text-gray-900">
                        {nextDelivery.previsaoEntrega}
                        <span className="mx-2 text-gray-300">·</span>
                        {nextDelivery.galoes} galões
                        <span className="mx-2 text-gray-300">·</span>
                        <span className="font-normal text-gray-500">Rota {pc.rota.nome}</span>
                      </p>
                      {nextDelivery.galoesAnteriores !== undefined && (
                        <div className="flex flex-wrap items-center gap-2 mt-1">
                          <QuantidadeAlteradaTag tipo={nextDelivery.tipoAlteracao} />
                          <span className="text-xs text-gray-500">Antes eram {nextDelivery.galoesAnteriores} galões</span>
                        </div>
                      )}
                    </div>
                    <div className="text-right shrink-0">
                      <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider">Corte da carga</p>
                      <p className="text-sm font-semibold text-gray-700">{pc.rota.dataCorte}</p>
                    </div>
                  </div>
                )}

                {/* Fechamento do ano abaixo do mínimo — cobrança da diferença */}
                {pc.cobrancaMinimo && (() => {
                  const recebido = pc.calendario.filter(e => e.status === 'entregue').reduce((soma, e) => soma + e.galoes, 0);
                  const faltou = pc.galoesMinimo - recebido;
                  const pago = pc.cobrancaMinimo.status === 'Pago';
                  return (
                    <div className="px-5 py-4 bg-amber-50 border-b border-amber-200 flex flex-col sm:flex-row sm:items-center gap-3">
                      <div className="flex items-start gap-3 flex-1 min-w-0">
                        <div className="p-2 rounded-lg bg-amber-100 shrink-0">
                          <AlertTriangle className="size-4 text-amber-700" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-gray-900">O mínimo de compra do ano não foi atingido</p>
                          <p className="text-xs text-gray-600 mt-0.5">
                            Você recebeu {recebido} dos {pc.galoesMinimo} galões mínimos. Como prevê o contrato, os {faltou} galões que faltaram
                            são cobrados ao preço contratado: {formatCurrency(pc.cobrancaMinimo.amount)}
                            {pago ? ', já pago.' : `, com vencimento em ${pc.cobrancaMinimo.date}.`}
                          </p>
                        </div>
                      </div>
                      {!pago && (
                        <button
                          onClick={(e) => { e.stopPropagation(); toast.success('Download do boleto iniciado.'); }}
                          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#500d5b] hover:bg-[#3d0a45] text-white text-sm font-semibold rounded-lg shadow-lg shadow-[#500d5b]/20 transition-colors shrink-0"
                        >
                          <Download className="size-4" />
                          Baixar Boleto
                        </button>
                      )}
                    </div>
                  );
                })()}

                {/* Produtos Químicos Contratados */}
                <div className="p-5 bg-white border-b border-gray-200">
                  <h4 className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider mb-3">Produtos Contratados</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {pc.quimicos.map((q) => (
                      <div key={q.codigo} className="flex items-start gap-3 px-4 py-3 rounded-lg border border-gray-200 bg-gray-50/30">
                        <div className="p-2 rounded-lg bg-[#0057e5]/10 shrink-0">
                          <FlaskConical className="size-4 text-[#0057e5]" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-semibold text-gray-900 leading-tight">{q.nome}</p>
                          <p className="text-[11px] text-gray-500 mt-0.5">{q.formulacao}</p>
                          <div className="flex items-center gap-3 mt-1.5">
                            <span className="text-[11px] font-semibold text-gray-600">
                              {q.litrosVacaMes !== undefined
                                ? `${q.litrosVacaMes.toLocaleString('pt-BR', { maximumFractionDigits: 3 })} L/vaca/mês`
                                : `${q.mlVacaOrdenha} mL/vaca/ordenha`}
                            </span>
                            <span className="text-[11px] text-gray-400">
                              {formatCurrency(q.precoLitro)}/L · {q.volumeEmbalagem} L
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <div className="flex items-center gap-2 px-3 py-2 rounded-lg border border-gray-200 bg-gray-50/50">
                      <Milk className="size-3.5 text-[#0d99ff]" />
                      <span className="text-sm font-medium text-gray-900">{pc.vacasLactacao} vacas em lactação</span>
                    </div>
                    <div className="flex items-center gap-2 px-3 py-2 rounded-lg border border-gray-200 bg-gray-50/50">
                      <Repeat className="size-3.5 text-[#0d99ff]" />
                      <span className="text-sm font-medium text-gray-900">{pc.ordenhasPorDia} ordenhas por dia</span>
                    </div>
                  </div>
                </div>
              </>
            );
          })()}

          {/* Produtos Incluídos no Plano (não Pro Care) */}
          {!contract.isProCare && contract.includedProducts && contract.includedProducts.length > 0 && (
            <div className="p-5 bg-white border-b border-gray-200">
              <h4 className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider mb-3">Incluído no seu plano</h4>
              <div className="flex flex-wrap gap-2">
                {contract.includedProducts.map((product, idx) => (
                  <div key={idx} className="flex items-center gap-2 px-3 py-2 rounded-lg border border-gray-200 bg-gray-50/50">
                    <CheckCircle className="size-3.5 text-[#0d99ff]" />
                    <span className="text-sm font-medium text-gray-900">{product.name}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Dados do Cliente */}
          <div className="p-5 bg-white border-b border-gray-200">
            <h4 className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider mb-4">Dados do Cliente</h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-[#0057e5]/10">
                  <Building2 className="size-4 text-[#0057e5]" />
                </div>
                <div>
                  <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider mb-1">Razão Social</p>
                  <p className="text-sm font-semibold text-gray-900">{contract.customer.companyName}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-[#0057e5]/10">
                  <Building2 className="size-4 text-[#0057e5]" />
                </div>
                <div>
                  <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider mb-1">Nome Fantasia</p>
                  <p className="text-sm font-semibold text-gray-900">{contract.customer.tradeName}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-[#0057e5]/10">
                  <IdCard className="size-4 text-[#0057e5]" />
                </div>
                <div>
                  <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider mb-1">
                    {contract.customer.document.includes('/') ? 'CNPJ' : 'CPF'}
                  </p>
                  <p className="text-sm font-semibold text-gray-900">{contract.customer.document}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Serviços Adicionais */}
          {contract.additionalServices && contract.additionalServices.length > 0 && (
            <div className="p-5 bg-white border-b border-gray-200">
              <h4 className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider mb-3">Serviços Adicionais</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {contract.additionalServices.map((service, idx) => (
                  <div key={idx} className="flex items-center justify-between p-3 rounded-lg border border-gray-100 bg-gray-50/30">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-[#0d99ff]/10">
                        <PlusCircle className="size-4 text-[#0d99ff]" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-gray-900">{service.name}</p>
                        <p className="text-[11px] font-semibold text-[#1bc47d] uppercase tracking-wider">{service.status}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-[11px] text-gray-400 font-semibold uppercase mb-0.5">Mensal</p>
                      <p className="text-sm font-semibold text-gray-900">{formatCurrency(service.value)}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Fazendas Vinculadas */}
          {contract.farms && contract.farms.length > 0 && (
            <div className="p-5 bg-white border-b border-gray-200">
              <h4 className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider mb-3">Fazendas Vinculadas ao Contrato</h4>
              <div className="space-y-2">
                {contract.farms.map((farm) => (
                  <div
                    key={farm.id}
                    className="flex items-center justify-between px-4 py-2.5 rounded-lg border border-gray-200 bg-gray-50/30 hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex items-center gap-3 flex-1">
                      <MapPin className="size-4 text-[#1bc47d]" />
                      <h5 className="text-sm font-semibold text-gray-900">{farm.name}</h5>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <div className="flex items-center gap-2">
                        <Calendar className="size-3.5 text-gray-400" />
                        <div className="flex items-center gap-1.5">
                          <span className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider">Ativação</span>
                          <span className="text-sm font-semibold text-gray-900">{farm.activationDate}</span>
                        </div>
                      </div>

                      <div
                        className={`px-2.5 py-1 rounded-md text-[9px] font-bold uppercase tracking-wider ${
                          farm.status === 'Ativo'
                            ? 'bg-[#1bc47d]/10 text-[#1bc47d] border border-[#1bc47d]/20'
                            : 'bg-gray-100 text-gray-500 border border-gray-200'
                        }`}
                      >
                        {farm.status}
                      </div>

                      {farm.rewardPoints !== undefined && farm.rewardPoints > 0 && (
                        <div className="flex items-center gap-1 px-2.5 py-1 bg-amber-50 border border-amber-200 rounded-md">
                          <Star className="size-3 text-amber-600" />
                          <span className="text-[10px] font-bold text-amber-700">{farm.rewardPoints} pts</span>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Resumo Financeiro */}
          <div className="p-5 bg-white border-b border-gray-200">
            <h4 className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider mb-3">Resumo Financeiro do Contrato</h4>

            {contract.isProCare && contract.procare ? (() => {
              const pc = contract.procare;
              // Uma alteração permanente vira o novo padrão das remessas seguintes.
              const padraoAtual = [...pc.calendario].reverse().find(e => e.tipoAlteracao === 'permanente')?.galoes ?? pc.galoesPadrao;
              const entregues = pc.calendario.filter(e => e.status === 'entregue');
              const galoesEnviados = entregues.reduce((soma, e) => soma + e.galoes, 0);
              const valorEnviado = entregues.reduce((soma, e) => soma + e.valorEntrega, 0);
              const diferencaEstimado = valorEnviado - pc.valorContrato;
              return (
              <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
                <div className="px-3 py-2.5 rounded-lg border border-gray-100 bg-gray-50">
                  <div className="flex items-center gap-2 mb-1">
                    <Package className="size-3.5 text-gray-400" />
                    <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider">Volume estimado</p>
                  </div>
                  <p className="text-sm font-semibold text-gray-900">{pc.galoesAno} galões/ano</p>
                  <p className="text-[11px] text-gray-400 mt-0.5">{padraoAtual} galões por remessa</p>
                </div>

                <div className="px-3 py-2.5 rounded-lg border border-gray-100 bg-gray-50">
                  <div className="flex items-center gap-2 mb-1">
                    <Gauge className="size-3.5 text-gray-400" />
                    <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider">Mínimo contratual</p>
                  </div>
                  <p className="text-sm font-semibold text-gray-900">{pc.galoesMinimo} galões/ano</p>
                  <p className="text-[11px] text-gray-400 mt-0.5">85% do volume estimado</p>
                </div>

                <div className="px-3 py-2.5 rounded-lg border border-gray-100 bg-gray-50">
                  <div className="flex items-center gap-2 mb-1">
                    <DollarSign className="size-3.5 text-gray-400" />
                    <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider">Valor estimado</p>
                  </div>
                  <p className="text-sm font-semibold text-gray-900">{formatCurrency(pc.valorContrato)}<span className="text-xs font-normal text-gray-400">/ano</span></p>
                  <p className="text-[11px] text-gray-400 mt-0.5">Média de {formatCurrency(pc.mediaMensal)}/mês</p>
                </div>

                <div className="px-3 py-2.5 rounded-lg border-2 bg-white" style={{ borderColor: '#0057e5' }}>
                  <div className="flex items-center gap-2 mb-1">
                    <Truck className="size-3.5" style={{ color: '#0057e5' }} />
                    <p className="text-[11px] font-semibold uppercase tracking-wider" style={{ color: '#0057e5' }}>Total enviado</p>
                  </div>
                  <p className="text-sm font-semibold" style={{ color: '#0057e5' }}>{formatCurrency(valorEnviado)}</p>
                  <p className="text-[11px] text-gray-400 mt-0.5">
                    {galoesEnviados} galões
                    {diferencaEstimado > 0 && ` · ${formatCurrency(diferencaEstimado)} acima`}
                    {diferencaEstimado < 0 && ` · ${formatCurrency(-diferencaEstimado)} abaixo`}
                  </p>
                </div>

                {pc.cobrancaMinimo && (
                  <div className="px-3 py-2.5 rounded-lg border border-amber-200 bg-amber-50">
                    <div className="flex items-center gap-2 mb-1">
                      <AlertTriangle className="size-3.5 text-amber-700" />
                      <p className="text-[11px] font-semibold text-amber-700 uppercase tracking-wider">Diferença do mínimo</p>
                    </div>
                    <p className="text-sm font-semibold text-gray-900">{formatCurrency(pc.cobrancaMinimo.amount)}</p>
                    <p className="text-[11px] text-gray-500 mt-0.5">
                      {pc.galoesMinimo - galoesEnviados} galões faltantes
                    </p>
                  </div>
                )}
              </div>
              <ConsumoAnoProCare procare={pc} />
              </div>
              );
            })() : (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-3 rounded-lg border border-gray-100 bg-gray-50/50">
                  <div className="flex items-center gap-2 mb-2">
                    <DollarSign className="size-3.5 text-gray-400" />
                    <p className="text-[11px] text-gray-400 font-semibold uppercase">Plano {contract.productName}</p>
                  </div>
                  <p className="text-sm font-semibold text-gray-900">{formatCurrency(contract.values.currentValue)}</p>
                </div>

                <div className="p-3 rounded-lg border border-gray-100 bg-gray-50/50">
                  <div className="flex items-center gap-2 mb-2">
                    <PlusCircle className="size-3.5 text-gray-400" />
                    <p className="text-[11px] text-gray-400 font-semibold uppercase">Serviços Adicionais</p>
                  </div>
                  <p className="text-sm font-semibold text-gray-900">{formatCurrency(additionalServicesTotal)}</p>
                </div>

                <div className="p-3 rounded-lg border-2 shadow-sm" style={{ borderColor: '#0057e5', backgroundColor: 'white' }}>
                  <div className="flex items-center gap-2 mb-2">
                    <DollarSign className="size-3.5" style={{ color: '#0057e5' }} />
                    <p className="text-[11px] font-semibold uppercase" style={{ color: '#0057e5' }}>Valor Total</p>
                  </div>
                  <p className="text-lg font-semibold" style={{ color: '#0057e5' }}>
                    {formatCurrency(contract.values.finalValue)}
                  </p>
                </div>
              </div>
            )}

            {!contract.isProCare && contract.values.discounts && contract.values.discounts > 0 && (
              <div className="mt-3 flex items-center gap-2 px-3 py-2 bg-green-50 border border-green-100 rounded-lg w-fit">
                <CheckCircle className="size-3.5 text-[#1bc47d]" />
                <p className="text-[11px] font-semibold text-[#1bc47d] uppercase">
                  Descontos e bonificações aplicados: {formatCurrency(contract.values.discounts)}
                </p>
              </div>
            )}
          </div>

          {/* Plano de Parceria */}
          {contract.partnershipPlan?.enabled && (
            <div className="p-5 bg-white border-b border-gray-200">
              <h4 className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider mb-3">Plano de Parceria</h4>
              <div className="flex items-center gap-4 p-4 rounded-lg border border-blue-100 bg-blue-50/30">
                <div className="p-2 rounded-lg bg-[#0d99ff]/10 shrink-0">
                  <Handshake className="size-5 text-[#0d99ff]" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-900">{contract.partnershipPlan.partnerName}</p>
                  <p className="text-xs text-gray-500 mt-0.5">
                    Desconto de{' '}
                    <span className="font-semibold text-[#0d99ff]">
                      {contract.partnershipPlan.discountRate}% ({contract.partnershipPlan.ratioUnit})
                    </span>{' '}
                    aplicado ao contrato
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Congelamento de Contrato */}
          {contract.freezing?.isFrozen && (
            <div className="p-5 bg-white border-b border-gray-200">
              <h4 className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider mb-3">Contrato Congelado</h4>
              <div className="flex items-start gap-4 p-4 rounded-lg border border-amber-200 bg-amber-50">
                <div className="p-2 rounded-lg bg-amber-100 shrink-0">
                  <Snowflake className="size-5 text-amber-600" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <p className="text-sm font-semibold text-amber-900">Congelamento {contract.freezing.type}</p>
                  </div>
                  <p className="text-xs text-amber-700">
                    Período: {contract.freezing.startDate}
                    {contract.freezing.endDate ? ` → ${contract.freezing.endDate}` : ' → Em aberto'}
                  </p>
                  {contract.freezing.reason && (
                    <p className="text-xs text-amber-700 mt-1">{contract.freezing.reason}</p>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Status Financeiro e Cobrança */}
          <div className="p-5 bg-white border-b border-gray-200">
            <h4 className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider mb-3">Status Financeiro e Cobrança</h4>
            <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
              <div className={`p-3 rounded-lg border ${isInadimplente ? 'bg-red-50 border-red-100' : 'bg-gray-50 border-gray-100'}`}>
                <div className="flex items-center gap-2 mb-2">
                  {contract.billing.financialStatus === 'Adimplente' ? (
                    <CheckCircle className="size-3.5" style={{ color: '#1bc47d' }} />
                  ) : (
                    <AlertCircle className="size-3.5" style={{ color: '#ef4444' }} />
                  )}
                  <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider">Status</p>
                </div>
                <p className="text-sm font-semibold" style={{ color: contract.billing.financialStatus === 'Adimplente' ? '#1bc47d' : '#ef4444' }}>
                  {contract.billing.financialStatus}
                </p>
              </div>

              <div className="p-3 rounded-lg border border-gray-100 bg-gray-50">
                <div className="flex items-center gap-2 mb-2">
                  <CreditCard className="size-3.5 text-gray-400" />
                  <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider">Meio de Pagamento</p>
                </div>
                <p className="text-sm font-semibold text-gray-900">{contract.billing.paymentMethod}</p>
              </div>

              <div className="p-3 rounded-lg border border-gray-100 bg-gray-50">
                <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider mb-1">Última Cobrança</p>
                <p className="text-sm font-semibold text-gray-900">{contract.billing.lastBillingDate}</p>
              </div>

              <div className="p-3 rounded-lg border border-gray-100 bg-gray-50">
                <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider mb-1">Próxima Cobrança</p>
                <p className="text-sm font-semibold text-gray-900">{contract.billing.nextBillingDate}</p>
              </div>

              <div className="p-3 rounded-lg border border-gray-100 bg-gray-50">
                <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider mb-1">Ciclo</p>
                <p className="text-sm font-semibold text-gray-900">{contract.billing.frequency}</p>
              </div>
            </div>
          </div>

          {/* Histórico de Pagamentos */}
          <div className="p-5 bg-white border-b border-gray-200">
            <h4 className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider mb-3">Histórico de Pagamentos</h4>
            {contract.isProCare && contract.procare ? (() => {
              const remessas = contract.procare.calendario;
              const boletosPorRemessa = remessas.find(e => e.boletos.length > 0)?.boletos.length ?? 3;
              return remessas.length > 0 ? (
                <div className="space-y-2">
                  {remessas.map((entrega) => {
                    const key = entrega.id;
                    const isOpen = expandedRemessas.has(key);
                    const pendentes = entrega.boletos.filter(b => b.status === 'Pendente').length;
                    const pagos = entrega.boletos.filter(b => b.status === 'Pago').length;
                    const aFaturar = entrega.boletos.length === 0;
                    return (
                      <div key={key} className="rounded-lg border border-gray-200 overflow-hidden">
                        {/* Header accordion */}
                        <button
                          className={`w-full flex items-center justify-between px-4 py-2.5 text-left transition-colors ${isOpen ? 'bg-gray-50' : 'bg-white hover:bg-gray-50/60'}`}
                          onClick={(e) => {
                            e.stopPropagation();
                            setExpandedRemessas(prev => {
                              const next = new Set(prev);
                              next.has(key) ? next.delete(key) : next.add(key);
                              return next;
                            });
                          }}
                        >
                          <div className="flex flex-wrap items-center gap-2">
                            <Truck className="size-3.5 text-gray-400 shrink-0" />
                            <span className="text-sm font-semibold text-gray-900">
                              {entrega.foraDaRota ? 'Primeira remessa · Fora da rota' : `Remessa #${entrega.numero}`}
                            </span>
                            <span className="text-xs text-gray-400">· {formatCurrency(entrega.valorEntrega)} · {entrega.galoes} galões</span>
                            {entrega.galoesAnteriores !== undefined && <QuantidadeAlteradaTag tipo={entrega.tipoAlteracao} />}
                          </div>
                          <div className="flex items-center gap-2">
                            <span className={`text-[10px] font-bold px-2.5 py-1 rounded uppercase tracking-wider ${
                              aFaturar
                                ? 'bg-gray-100 text-gray-500 border border-gray-200'
                                : pendentes > 0
                                  ? 'bg-amber-100 text-amber-700 border border-amber-200'
                                  : 'bg-[#1bc47d]/10 text-[#1bc47d] border border-[#1bc47d]/20'
                            }`}>
                              {aFaturar
                                ? 'A faturar'
                                : pendentes > 0 ? `${pendentes} pendente${pendentes > 1 ? 's' : ''}` : `${pagos} pago${pagos > 1 ? 's' : ''}`}
                            </span>
                            <ChevronDown className={`size-4 text-gray-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                          </div>
                        </button>
                        {/* Linhas de boleto */}
                        {isOpen && entrega.galoesAnteriores !== undefined && (
                          <div className="px-4 py-3 border-t border-gray-100">
                            <AlteracaoQuantidadeTabela
                              galoesAntes={entrega.galoesAnteriores}
                              galoesDepois={entrega.galoes}
                              valorAntes={entrega.valorAnterior ?? entrega.galoesAnteriores * (entrega.valorEntrega / entrega.galoes)}
                              valorDepois={entrega.valorEntrega}
                              boletos={entrega.boletos.length || boletosPorRemessa}
                              tipo={entrega.tipoAlteracao}
                              galoesPadrao={contract.procare!.galoesPadrao}
                            />
                          </div>
                        )}
                        {isOpen && entrega.foraDaRota && (
                          <p className="px-4 py-3 text-xs text-gray-500 border-t border-gray-100">
                            {TEXTO_ESTOQUE_SEGURANCA}
                          </p>
                        )}
                        {isOpen && aFaturar && (
                          <p className="px-4 py-3 text-xs text-gray-500 border-t border-gray-100">
                            Os boletos desta remessa serão gerados após a entrega, prevista para {entrega.previsaoEntrega}.
                          </p>
                        )}
                        {isOpen && !aFaturar && (
                          <div className="divide-y divide-gray-100 border-t border-gray-100">
                            {entrega.boletos.map((boleto) => {
                              const colors = getPaymentStatusColor(boleto.status as 'Pago' | 'Pendente' | 'Falhou');
                              return (
                                <div
                                  key={boleto.id}
                                  className="flex items-center justify-between px-4 py-2.5"
                                  style={{ backgroundColor: colors.bg }}
                                >
                                  <div className="flex items-center gap-2">
                                    <Calendar className="size-3.5 text-gray-400" />
                                    <span className="text-sm text-gray-700">Vencimento {boleto.date}</span>
                                  </div>
                                  <div className="flex items-center gap-3">
                                    <span className="text-sm font-semibold text-gray-900">{formatCurrency(boleto.amount)}</span>
                                    <span
                                      className="text-[10px] font-semibold px-2.5 py-1 rounded-full uppercase tracking-wider"
                                      style={{ backgroundColor: colors.bg, color: colors.text, border: `1px solid ${colors.border}` }}
                                    >
                                      {boleto.status}
                                    </span>
                                    {boleto.status === 'Pendente' && (
                                      <button
                                        onClick={(e) => { e.stopPropagation(); toast.success('Download do boleto iniciado.'); }}
                                        className="flex items-center gap-1 text-[11px] font-semibold text-[#0d99ff] hover:underline"
                                      >
                                        <Download className="size-3" />
                                        Boleto
                                      </button>
                                    )}
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    );
                  })}
                  {contract.procare.cobrancaMinimo && (() => {
                    const cobranca = contract.procare.cobrancaMinimo;
                    const colors = getPaymentStatusColor(cobranca.status);
                    return (
                      <div className="rounded-lg border border-amber-200 overflow-hidden">
                        <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5" style={{ backgroundColor: colors.bg }}>
                          <div className="flex flex-wrap items-center gap-2">
                            <AlertTriangle className="size-3.5 text-amber-600 shrink-0" />
                            <span className="text-sm font-semibold text-gray-900">Diferença do mínimo anual</span>
                            <span className="text-xs text-gray-400">· Vencimento {cobranca.date}</span>
                          </div>
                          <div className="flex items-center gap-3">
                            <span className="text-sm font-semibold text-gray-900">{formatCurrency(cobranca.amount)}</span>
                            <span
                              className="text-[10px] font-semibold px-2.5 py-1 rounded-full uppercase tracking-wider"
                              style={{ backgroundColor: colors.bg, color: colors.text, border: `1px solid ${colors.border}` }}
                            >
                              {cobranca.status}
                            </span>
                            {cobranca.status === 'Pendente' && (
                              <button
                                onClick={(e) => { e.stopPropagation(); toast.success('Download do boleto iniciado.'); }}
                                className="flex items-center gap-1 text-[11px] font-semibold text-[#0d99ff] hover:underline"
                              >
                                <Download className="size-3" />
                                Boleto
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })()}
                </div>
              ) : (
                <div className="text-center py-8 rounded-lg border-2 border-dashed border-gray-100">
                  <FileText className="size-8 text-gray-300 mx-auto mb-2" />
                  <p className="text-sm text-gray-500 font-semibold">Nenhum pagamento registrado</p>
                </div>
              );
            })() : (
              contract.paymentHistory.length > 0 ? (
                <div className="space-y-2">
                  {contract.paymentHistory.map((payment) => {
                    const colors = getPaymentStatusColor(payment.status);
                    return (
                      <div
                        key={payment.id}
                        className="flex items-center justify-between p-2.5 rounded-lg border transition-colors hover:bg-gray-50"
                        style={{ borderColor: colors.border, backgroundColor: colors.bg }}
                      >
                        <div className="flex items-center gap-3">
                          <Calendar className="size-4 text-gray-400" />
                          <span className="text-sm font-semibold text-gray-900">{payment.date}</span>
                        </div>
                        <div className="flex items-center gap-4">
                          <span className="text-sm font-semibold text-gray-900">{formatCurrency(payment.amount)}</span>
                          <span
                            className="text-[10px] font-semibold px-2.5 py-1 rounded-full uppercase tracking-wider"
                            style={{ backgroundColor: colors.bg, color: colors.text, border: `1px solid ${colors.border}` }}
                          >
                            {payment.status}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="text-center py-8 rounded-lg border-2 border-dashed border-gray-100">
                  <FileText className="size-8 text-gray-300 mx-auto mb-2" />
                  <p className="text-sm text-gray-500 font-semibold">Nenhum pagamento registrado</p>
                </div>
              )
            )}
          </div>

          {/* Pedidos de Remessa (On Farm e Pro Care) */}
          {(contract.isOnFarm || contract.isProCare) && contract.shipmentOrders && contract.shipmentOrders.length > 0 && (
            <div className="p-5 bg-white border-b border-gray-200">
              <h4 className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider mb-3">Pedidos de Remessa</h4>
              <div className="space-y-2">
                {contract.shipmentOrders.map((order) => {
                  const totalAtual = order.items.reduce((sum, item) => sum + item.quantity, 0);
                  const alterado = order.previousTotalQuantity !== undefined;
                  // Pro Care é medido em galões; On Farm em unidades.
                  const formatarQuantidade = (qtd: number) => (contract.isProCare ? `${qtd} galões` : `${qtd}`);
                  const isOpen = expandedOrders.has(order.id);
                  return (
                    <div key={order.id} className="rounded-lg border border-gray-200 overflow-hidden">
                      <button
                        aria-expanded={isOpen}
                        className={`w-full flex items-center justify-between gap-3 px-4 py-2.5 text-left transition-colors ${isOpen ? 'bg-gray-50' : 'bg-white hover:bg-gray-50/60'}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          setExpandedOrders(prev => {
                            const next = new Set(prev);
                            next.has(order.id) ? next.delete(order.id) : next.add(order.id);
                            return next;
                          });
                        }}
                      >
                        <div className="flex flex-wrap items-center gap-2 min-w-0">
                          <Package className="size-3.5 text-[#0057e5] shrink-0" />
                          <span className={cn('text-[10px] font-bold px-2.5 py-1 rounded uppercase tracking-wider', ORDER_TYPE_BADGE[order.type] ?? 'bg-gray-50 text-gray-600 border border-gray-200')}>
                            {order.orderTypeLabel}
                          </span>
                          <span className="text-xs text-gray-400">
                            Entrega prevista: {order.expectedDate}
                            {contract.isProCare && ` · ${totalAtual} galões`}
                          </span>
                          {alterado && <QuantidadeAlteradaTag tipo={order.tipoAlteracao} />}
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <span className={cn('text-[10px] font-bold px-2.5 py-1 rounded uppercase tracking-wider', ORDER_STATUS_BADGE[order.status] ?? 'bg-gray-100 text-gray-500 border border-gray-200')}>
                            {ORDER_STATUS_LABELS[order.status] ?? order.status}
                          </span>
                          <ChevronDown className={`size-4 text-gray-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                        </div>
                      </button>
                      {isOpen && (
                        <div className="px-4 py-3 border-t border-gray-100">
                          {contract.isProCare && order.type === 'out_of_route' && (
                            <p className="text-xs text-gray-500 mb-3">{TEXTO_ESTOQUE_SEGURANCA}</p>
                          )}
                          <TabelaAntesAgora
                            titulo={alterado
                              ? descreverAlteracao(
                                  order.tipoAlteracao,
                                  contract.isProCare && contract.procare ? formatarQuantidade(contract.procare.galoesPadrao) : undefined,
                                )
                              : undefined}
                            linhas={[
                              ...order.items.map((item) => ({
                                label: item.name,
                                antes: item.previousQuantity !== undefined && item.previousQuantity !== item.quantity
                                  ? formatarQuantidade(item.previousQuantity)
                                  : undefined,
                                agora: formatarQuantidade(item.quantity),
                              })),
                              ...(contract.isProCare
                                ? [{
                                    label: 'Total',
                                    antes: alterado ? formatarQuantidade(order.previousTotalQuantity!) : undefined,
                                    agora: formatarQuantidade(totalAtual),
                                  }]
                                : []),
                            ]}
                          />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Termos de Adesão */}
          {contract.agreementTerm?.terms && contract.agreementTerm.terms.length > 0 && (
            <div className="p-5 bg-white border-b border-gray-200">
              <h4 className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider mb-3">Termos de Adesão</h4>
              <div className="space-y-2">
                {[...contract.agreementTerm.terms].sort((a, b) => b.version.localeCompare(a.version)).map((term) => {
                  const isAccepted = term.status === 'accepted';
                  return (
                    <div
                      key={term.id}
                      className={cn(
                        'flex items-center justify-between px-4 py-2.5 rounded-lg border transition-colors',
                        isAccepted
                          ? 'border-gray-200 bg-gray-50/30 hover:bg-gray-50'
                          : 'border-amber-200 bg-amber-50/50 hover:bg-amber-50'
                      )}
                    >
                      {/* Lado esquerdo — ícone + versão + badge Nova versão */}
                      <div className="flex items-center gap-2 shrink-0">
                        <FileSignature className={cn('size-4 shrink-0', isAccepted ? 'text-gray-400' : 'text-amber-500')} />
                        <span className="text-sm font-semibold text-gray-900">Versão {term.version}</span>
                        {term.isNewVersion && (
                          <span className="text-[10px] font-bold px-2 py-0.5 bg-[#0d99ff]/10 text-[#0d99ff] border border-[#0d99ff]/30 rounded uppercase tracking-wider">
                            Nova versão
                          </span>
                        )}
                      </div>

                      {/* Lado direito — status, datas e ações */}
                      <div className="flex items-center gap-2 ml-auto shrink-0">
                        <div className={cn(
                          'px-2.5 py-1 rounded-md text-[9px] font-bold uppercase tracking-wider',
                          isAccepted
                            ? 'bg-[#1bc47d]/10 text-[#1bc47d] border border-[#1bc47d]/20'
                            : 'bg-amber-100 text-amber-700 border border-amber-200'
                        )}>
                          {isAccepted ? 'Aceito' : 'Pendente'}
                        </div>
                        <span className="text-xs text-gray-500">
                          Enviado em: {term.termDate}
                          {isAccepted && term.acceptedAt && ` · Aceito em: ${term.acceptedAt}`}
                        </span>
                        <button
                          onClick={(e) => { e.stopPropagation(); setViewingTerm(term); }}
                          className="p-1.5 rounded-md text-gray-400 hover:text-[#0d99ff] hover:bg-[#0d99ff]/10 transition-colors"
                          title="Visualizar termo"
                        >
                          <Eye className="size-3.5" />
                        </button>
                        <button
                          onClick={(e) => { e.stopPropagation(); toast.success('Download iniciado.'); }}
                          className="p-1.5 rounded-md text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors"
                          title="Baixar termo"
                        >
                          <Download className="size-3.5" />
                        </button>
                        {!isAccepted && onAcceptTerm && (
                          <button
                            onClick={(e) => { e.stopPropagation(); onAcceptTerm(); }}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-amber-300 rounded-lg text-xs font-semibold text-amber-800 hover:bg-amber-100 transition-colors"
                          >
                            Aceitar →
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Modal de visualização de termo (read-only) */}
          {viewingTerm && (
            <TermAcceptanceModal
              isOpen={true}
              viewOnly={true}
              contractName={`${contract.planName} · ${contract.identifier}`}
              termVersion={viewingTerm.version}
              clientName={contract.customer.tradeName}
              onClose={() => setViewingTerm(null)}
            />
          )}

          {/* Documentação */}
          <div className="px-5 py-4 border-b border-gray-200 bg-white">
            <h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2.5">Documentação Disponível</h4>
            <div className="flex gap-2.5">
              <button
                onClick={(e) => { e.stopPropagation(); alert('Abrindo visualizador de PDF...'); }}
                className="inline-flex items-center gap-1.5 px-4 py-1.5 text-white text-[11px] font-semibold rounded-md hover:opacity-90 transition-opacity uppercase tracking-wide"
                style={{ backgroundColor: '#0d99ff' }}
              >
                <FileText className="size-3.5" />
                Visualizar PDF
              </button>
              <button
                onClick={(e) => { e.stopPropagation(); alert('Iniciando download...'); }}
                className="inline-flex items-center gap-1.5 px-4 py-1.5 bg-white border border-gray-300 text-gray-700 text-[11px] font-semibold rounded-md hover:bg-gray-50 transition-colors uppercase tracking-wide"
              >
                Download
              </button>
            </div>
          </div>

          {/* Help Message */}
          <div className="px-5 py-3 bg-gray-50 border-t border-gray-200 text-center">
            <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">
              Dúvidas Contratuais? Contate <span className="text-[#0057e5]">suporte@rumina.com.br</span> ou ligue <span className="text-[#0057e5]">(31) 99509-3854</span>
            </p>
          </div>
        </div>
  );
}

const ABA_CLASSE =
  'flex-none h-auto !rounded-none border-0 border-b-2 border-transparent bg-transparent px-4 py-3 text-sm font-semibold text-gray-500 hover:text-gray-800 data-[state=active]:bg-transparent data-[state=active]:border-[#500d5b] data-[state=active]:text-[#500d5b] data-[state=active]:shadow-none';

// Rumi Flow tem dois contratos: ao expandir, o cliente escolhe entre eles.
function RumiFlowAbas({ contract, termPending, onAcceptTerm }: ContractCardProps) {
  const quimicos = contratoQuimicosRumiFlow(contract);
  if (!quimicos) return <ContractBody contract={contract} termPending={termPending} onAcceptTerm={onAcceptTerm} />;

  return (
    <Tabs defaultValue="insumos" className="gap-0 border-t border-gray-200 bg-white">
      <TabsList className="h-auto w-full justify-start gap-1 !rounded-none bg-transparent px-4 pt-1 pb-0 border-b border-gray-200 overflow-x-auto">
        <TabsTrigger value="insumos" className={ABA_CLASSE} onClick={(e) => e.stopPropagation()}>
          <Package className="size-4" />
          Contrato insumos
        </TabsTrigger>
        <TabsTrigger value="quimicos" className={ABA_CLASSE} onClick={(e) => e.stopPropagation()}>
          <FlaskConical className="size-4" />
          Contrato químicos
        </TabsTrigger>
      </TabsList>
      <TabsContent value="insumos">
        <ContractBody contract={contract} termPending={termPending} onAcceptTerm={onAcceptTerm} />
      </TabsContent>
      <TabsContent value="quimicos">
        <ContractBody contract={quimicos} />
      </TabsContent>
    </Tabs>
  );
}
