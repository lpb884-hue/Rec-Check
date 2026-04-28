import { cn } from "@/lib/utils";
import { Car } from "lucide-react";

export default function ParkingLot({ name, spotsAvailable, totalSpots, distance }) {
  const percentage = (spotsAvailable / totalSpots) * 100;
  const isLow = percentage <= 15;
  const isMedium = percentage > 15 && percentage <= 40;

  return (
    <div className="bg-card rounded-xl shadow-sm border border-white/5 p-4">
      <div className="flex items-start justify-between mb-3">
        <div>
          <h3 className="text-sm font-semibold text-foreground">{name}</h3>
          <p className="text-[10px] text-muted-foreground mt-0.5">{distance}</p>
        </div>
        <div
          className={cn(
            "px-2.5 py-1 rounded-lg text-[10px] font-bold",
            isLow
              ? "bg-red-500/20 text-red-300"
              : isMedium
              ? "bg-amber-500/20 text-amber-300"
              : "bg-emerald-500/20 text-emerald-300"
          )}
        >
          {spotsAvailable} spots
        </div>
      </div>

      {/* Visual lot representation */}
      <div className="grid grid-cols-8 gap-1">
        {Array.from({ length: totalSpots > 24 ? 24 : totalSpots }).map((_, i) => {
          const isFilled = i >= Math.round((spotsAvailable / totalSpots) * (totalSpots > 24 ? 24 : totalSpots));
          return (
            <div
              key={i}
              className={cn(
                "aspect-[3/4] rounded-sm flex items-center justify-center transition-all",
                isFilled
                  ? "bg-muted-foreground/20"
                  : "bg-emerald-200"
              )}
            >
              {isFilled && <Car className="w-2.5 h-2.5 text-muted-foreground/50" />}
            </div>
          );
        })}
      </div>

      <div className="mt-3 flex items-center gap-2">
        <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden">
          <div
            className={cn(
              "h-full rounded-full transition-all",
              isLow ? "bg-red-500" : isMedium ? "bg-amber-500" : "bg-emerald-500"
            )}
            style={{ width: `${percentage}%` }}
          />
        </div>
        <span className="text-[10px] text-muted-foreground font-medium">
          {spotsAvailable}/{totalSpots}
        </span>
      </div>
    </div>
  );
}