import { cn } from "@/lib/utils";

const statusColors = {
  available: "bg-emerald-500/15 border-emerald-500/30 text-emerald-300",
  moderate: "bg-amber-500/15 border-amber-500/30 text-amber-300",
  busy: "bg-red-500/15 border-red-500/30 text-red-300",
  closed: "bg-muted/40 border-white/5 text-muted-foreground",
};

export default function FloorSection({ title, zones }) {
  return (
    <div className="bg-card rounded-2xl shadow-sm border border-white/5 overflow-hidden">
      <div className="px-4 py-3 border-b border-white/5 bg-muted/40">
        <h3 className="font-display text-lg tracking-wider text-foreground/80">{title}</h3>
      </div>
      <div className="p-4">
        {/* Bird's eye placeholder grid */}
        <div className="aspect-[4/3] bg-muted/30 rounded-xl border-2 border-dashed border-white/10 flex items-center justify-center mb-4">
          <p className="text-xs text-muted-foreground font-medium">Floor Map Coming Soon</p>
        </div>
        <div className="grid grid-cols-2 gap-2">
          {zones.map((zone) => (
            <div
              key={zone.name}
              className={cn(
                "rounded-lg border px-3 py-2.5 text-center transition-all",
                statusColors[zone.status]
              )}
            >
              <p className="text-xs font-semibold">{zone.name}</p>
              <p className="text-[10px] font-medium mt-0.5 capitalize opacity-80">
                {zone.status}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}