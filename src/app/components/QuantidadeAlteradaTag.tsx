import { AlertTriangle } from 'lucide-react';

export function QuantidadeAlteradaTag() {
  return (
    <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider bg-amber-100 text-amber-700 border border-amber-200 shrink-0">
      <AlertTriangle className="size-3" />
      Quantidade alterada
    </span>
  );
}
