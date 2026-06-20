import { Sparkles } from "lucide-react";

export function DemoBadge() {
  return (
    <div className="w-full bg-walnut-800 py-1.5 text-center">
      <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-parchment-100">
        <Sparkles className="h-3 w-3 text-barber-500" strokeWidth={2} />
        DEMO creada por Eskaivor
      </span>
    </div>
  );
}
