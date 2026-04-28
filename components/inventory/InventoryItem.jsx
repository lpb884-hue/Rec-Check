import { cn } from "@/lib/utils";

export default function InventoryItem({ icon: Icon, name, available, total }) {
  const percentage = (available / total) * 100;
  const isLow = percentage <= 20;
  const isMedium = percentage > 20 && percentage <= 50;

  return (
    <div className="bg-card rounded-xl shadow-sm border border-white/5 p-4 flex items-center gap-4">
      <div
        className={cn(
          "w-11 h-11 rounded-xl flex items-center justify-center shrink-0",
          isLow
            ? "bg-red-500/20 text-red-300"
            : isMedium
            ? "bg-amber-500/20 text-amber-300"
            : "bg-emerald-500/20 text-emerald-300"
        )}
      >
        <Icon className="w-5 h-5" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-foreground">{name}</p>
        <div className="flex items-center gap-2 mt-1.5">
          <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden">
            <div
              className={cn(
                "h-full rounded-full transition-all",
                isLow
                  ? "bg-red-500"
                  : isMedium
                  ? "bg-amber-500"
                  : "bg-emerald-500"
              )}
              style={{ width: `${percentage}%` }}
            />
          </div>
          <span className="text-[10px] font-medium text-muted-foreground shrink-0">
            {available}/{total}
          </span>
        </div>
      </div>
    </div>
  );
}