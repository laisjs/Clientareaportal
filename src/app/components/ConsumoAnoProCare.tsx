import type { ProCareData } from '../../data/contracts';

interface ConsumoAnoProCareProps {
  procare: ProCareData;
  className?: string;
}

// Barra de acompanhamento do ano: galões já recebidos e previstos,
// com marcações do mínimo contratual (85%) e do volume estimado.
export function ConsumoAnoProCare({ procare, className }: ConsumoAnoProCareProps) {
  const recebido = procare.calendario
    .filter(e => e.status === 'entregue')
    .reduce((soma, e) => soma + e.galoes, 0);
  const previsto = procare.calendario
    .filter(e => e.status === 'programada')
    .reduce((soma, e) => soma + e.galoes, 0);

  // A escala cresce quando o total do ano passa do estimado.
  const escala = Math.max(procare.galoesAno, recebido + previsto);
  const pct = (valor: number) => `${(valor / escala) * 100}%`;
  const atingiuMinimo = recebido >= procare.galoesMinimo;
  const recebidoAcima = recebido - procare.galoesAno;
  const acimaDoEstimado = recebido + previsto > procare.galoesAno;
  // Sem remessas previstas, o ano do contrato está fechado.
  const anoFechado = previsto === 0;
  const faltouMinimo = anoFechado && !atingiuMinimo ? procare.galoesMinimo - recebido : 0;

  return (
    <div className={className}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 mb-2">
        <p className="text-[11px] text-gray-400 font-semibold uppercase tracking-wider">
          {anoFechado ? 'Fechamento do ano' : 'Acompanhamento do ano'}
        </p>
        <p className="text-sm text-gray-700">
          <span className="font-semibold text-gray-900">{recebido} galões</span> recebidos
          {previsto > 0 && <span className="text-gray-500"> · {previsto} previstos</span>}
        </p>
      </div>

      <div
        className="relative h-3 rounded-full bg-gray-100"
        role="img"
        aria-label={`${recebido} galões recebidos e ${previsto} previstos, de ${procare.galoesAno} galões estimados no ano. Mínimo de ${procare.galoesMinimo} galões.${recebidoAcima > 0 ? ` ${recebidoAcima} galões acima do estimado.` : ''}${faltouMinimo > 0 ? ` Faltaram ${faltouMinimo} galões para o mínimo.` : ''}`}
      >
        <div className="absolute inset-0 rounded-full overflow-hidden">
          <div className="absolute inset-y-0 left-0 bg-[#0057e5]/25" style={{ width: pct(recebido + previsto) }} />
          <div className="absolute inset-y-0 left-0 bg-[#0057e5]" style={{ width: pct(Math.min(recebido, procare.galoesAno)) }} />
          {/* Trecho recebido acima do estimado */}
          {recebidoAcima > 0 && (
            <div
              className="absolute inset-y-0 bg-[#f59e0b]"
              style={{ left: pct(procare.galoesAno), width: pct(recebidoAcima) }}
            />
          )}
          {/* Trecho que faltou para o mínimo quando o ano fechou */}
          {faltouMinimo > 0 && (
            <div
              className="absolute inset-y-0 bg-[#ef4444]/70"
              style={{ left: pct(recebido), width: pct(faltouMinimo) }}
            />
          )}
        </div>
        <div className="absolute -top-1 -bottom-1 w-0.5 bg-gray-700" style={{ left: pct(procare.galoesMinimo) }} />
        <div className="absolute -top-1 -bottom-1 w-0.5 bg-gray-400" style={{ left: pct(procare.galoesAno) }} />
      </div>

      <div className="flex flex-wrap gap-x-4 gap-y-1 mt-2 text-[11px] text-gray-500">
        <span className="inline-flex items-center gap-1.5"><span className="size-2 rounded-full bg-[#0057e5]" />Recebido</span>
        {recebidoAcima > 0 && (
          <span className="inline-flex items-center gap-1.5"><span className="size-2 rounded-full bg-[#f59e0b]" />Acima do estimado</span>
        )}
        {faltouMinimo > 0 && (
          <span className="inline-flex items-center gap-1.5"><span className="size-2 rounded-full bg-[#ef4444]/70" />Faltou para o mínimo</span>
        )}
        {previsto > 0 && (
          <span className="inline-flex items-center gap-1.5"><span className="size-2 rounded-full bg-[#0057e5]/25" />Previsto</span>
        )}
        <span className="inline-flex items-center gap-1.5"><span className="h-2.5 w-0.5 bg-gray-700" />Mínimo: {procare.galoesMinimo} galões</span>
        <span className="inline-flex items-center gap-1.5"><span className="h-2.5 w-0.5 bg-gray-400" />Estimado: {procare.galoesAno} galões</span>
      </div>

      <p className="text-xs text-gray-500 mt-2">
        {faltouMinimo > 0
          ? `O ano do contrato terminou com ${recebido} galões recebidos. Faltaram ${faltouMinimo} galões para o mínimo de ${procare.galoesMinimo}.`
          : atingiuMinimo
            ? 'Você já atingiu o mínimo do ano.'
            : `Faltam ${procare.galoesMinimo - recebido} galões para atingir o mínimo do ano.`}
        {recebidoAcima > 0
          ? ` Você já recebeu ${recebidoAcima} galões a mais do que o estimado para o ano.`
          : acimaDoEstimado && ' Com as remessas previstas, você vai receber mais do que o estimado.'}
      </p>
    </div>
  );
}
