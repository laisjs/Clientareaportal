import { AlertTriangle } from 'lucide-react';
import type { TipoAlteracao } from '../../data/contracts';

// Alteração permanente mostra só "Quantidade alterada"; a explicação fica no texto da remessa.
const TAG_LABEL: Record<TipoAlteracao, string | null> = {
  pontual: 'Só nesta remessa',
  permanente: null,
};

interface QuantidadeAlteradaTagProps {
  tipo?: TipoAlteracao;
}

export function QuantidadeAlteradaTag({ tipo }: QuantidadeAlteradaTagProps) {
  return (
    <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider bg-amber-100 text-amber-700 border border-amber-200 shrink-0">
      <AlertTriangle className="size-3" />
      Quantidade alterada{tipo && TAG_LABEL[tipo] && ` · ${TAG_LABEL[tipo]}`}
    </span>
  );
}

// Frase que explica ao cliente até quando vale a alteração de quantidade.
export function descreverAlteracao(tipo: TipoAlteracao | undefined, quantidadePadrao?: string) {
  if (tipo === 'pontual') {
    return quantidadePadrao
      ? `A quantidade mudou só nesta remessa. As próximas voltam ao padrão de ${quantidadePadrao}.`
      : 'A quantidade mudou só nesta remessa. As próximas voltam ao padrão.';
  }
  if (tipo === 'permanente') {
    return 'A quantidade mudou e passa a valer para esta e as próximas remessas.';
  }
  return 'A quantidade desta remessa mudou.';
}
