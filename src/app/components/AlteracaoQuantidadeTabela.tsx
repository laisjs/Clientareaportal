import { cn } from './ui/utils';
import type { TipoAlteracao } from '../../data/contracts';
import { descreverAlteracao } from './QuantidadeAlteradaTag';

interface LinhaAntesAgora {
  label: string;
  /** Sem valor anterior (não houve alteração): exibe um traço */
  antes?: string;
  agora: string;
}

interface TabelaAntesAgoraProps {
  /** Quando informado, a tabela ganha destaque âmbar de alteração */
  titulo?: string;
  linhas: LinhaAntesAgora[];
  className?: string;
}

const formatCurrency = (value: number) =>
  new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);

// Tabela "Antes / Agora" para mostrar ao cliente o que mudou em uma remessa.
export function TabelaAntesAgora({ titulo, linhas, className }: TabelaAntesAgoraProps) {
  return (
    <div className={cn('rounded-lg border bg-white overflow-hidden', titulo ? 'border-amber-200' : 'border-gray-200', className)}>
      {titulo && (
        <p className="px-4 py-2.5 bg-amber-50 border-b border-amber-200 text-xs font-semibold text-amber-800">{titulo}</p>
      )}
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-gray-100">
            <th className="px-4 py-2 text-left text-[10px] font-bold text-gray-400 uppercase tracking-widest"><span className="sr-only">Item</span></th>
            <th className="px-4 py-2 text-right text-[10px] font-bold text-gray-400 uppercase tracking-widest">Antes</th>
            <th className="px-4 py-2 text-right text-[10px] font-bold text-gray-400 uppercase tracking-widest">Agora</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {linhas.map((linha) => (
            <tr key={linha.label}>
              <td className="px-4 py-2.5 text-xs text-gray-500">{linha.label}</td>
              <td className={cn('px-4 py-2.5 text-right text-gray-400 whitespace-nowrap', linha.antes && 'line-through')}>
                {linha.antes ?? <span aria-label="Sem alteração">—</span>}
              </td>
              <td className="px-4 py-2.5 text-right font-semibold text-gray-900 whitespace-nowrap">{linha.agora}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

interface AlteracaoQuantidadeTabelaProps {
  galoesAntes: number;
  galoesDepois: number;
  valorAntes: number;
  valorDepois: number;
  boletos: number;
  tipo?: TipoAlteracao;
  /** Quantidade padrão por remessa, usada para explicar alterações pontuais */
  galoesPadrao?: number;
  className?: string;
}

// Alteração de quantidade e valor de uma remessa Pro Care (usada nos boletos).
export function AlteracaoQuantidadeTabela({
  galoesAntes,
  galoesDepois,
  valorAntes,
  valorDepois,
  boletos,
  tipo,
  galoesPadrao,
  className,
}: AlteracaoQuantidadeTabelaProps) {
  return (
    <TabelaAntesAgora
      titulo={`${descreverAlteracao(tipo, galoesPadrao !== undefined ? `${galoesPadrao} galões` : undefined)} O valor da remessa acompanha a nova quantidade.`}
      className={className}
      linhas={[
        { label: 'Quantidade', antes: `${galoesAntes} galões`, agora: `${galoesDepois} galões` },
        { label: 'Valor da remessa', antes: formatCurrency(valorAntes), agora: formatCurrency(valorDepois) },
        { label: 'Valor de cada boleto', antes: formatCurrency(valorAntes / boletos), agora: formatCurrency(valorDepois / boletos) },
      ]}
    />
  );
}
