import { cn } from "@/lib/utils";

const statusConfig = {
  available: { label: "Available", color: "bg-emerald-500" },
  moderate: { label: "Moderate", color: "bg-amber-500" },
  busy: { label: "Busy", color: "bg-red-500" },
  closed: { label: "Closed", color: "bg-muted-foreground" }
};

export default function SpaceCard({ name, status, image }) {
  const config = statusConfig[status] || statusConfig.available;

  return (
    <div className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-white/5">
      <div className="aspect-[16/7] overflow-hidden">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-75"
          style={{ filter: 'sepia(60%) saturate(120%) hue-rotate(-10deg) brightness(0.85)' }} />
        
        <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, rgba(30,45,60,0.72) 0%, rgba(30,45,60,0.25) 100%)' }} />
      </div>
      <div className="absolute bottom-0 left-0 right-0 p-4">
        <div className="bg-[hsl(var(--card))] text-[hsl(var(--foreground))] px-3.5 py-2 rounded-xl inline-flex items-center gap-2.5 backdrop-blur-sm border border-white/10 shadow-lg">




          
          <div className={cn("w-2.5 h-2.5 rounded-full shadow-md shrink-0", config.color)} />
          <h3 className="font-display text-lg tracking-widest leading-none uppercase" style={{ color: '#7EB9E3' }}>
            {name} – {config.label}
          </h3>
        </div>
      </div>
    </div>);

}