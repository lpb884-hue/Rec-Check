import PageHeader from "../components/home/PageHeader";
import ParkingLot from "../components/parking/ParkingLot";
import { MapPin } from "lucide-react";

const lots = [
  { name: "Lot 9 – TRECS", spotsAvailable: 45, totalSpots: 200, distance: "Adjacent to building" },
  { name: "Lot 12 – Volunteer Blvd", spotsAvailable: 12, totalSpots: 150, distance: "2 min walk" },
  { name: "G-10 Garage", spotsAvailable: 88, totalSpots: 450, distance: "5 min walk" },
  { name: "Lot 25 – Neyland", spotsAvailable: 5, totalSpots: 100, distance: "8 min walk" },
];

export default function Parking() {
  return (
    <div>
      <PageHeader title="PARKING" />
      <div className="px-4">
        {/* Map placeholder */}
        <div className="bg-card rounded-2xl shadow-sm border border-white/5 overflow-hidden mb-4">
          <div className="aspect-[16/9] bg-muted/30 flex flex-col items-center justify-center gap-2">
            <MapPin className="w-8 h-8 text-muted-foreground/40" />
            <p className="text-xs text-muted-foreground font-medium">
              Interactive Map Coming Soon
            </p>
          </div>
        </div>

        <h3 className="font-display text-base tracking-wider text-foreground/70 mb-2.5">
          NEARBY LOTS
        </h3>
        <div className="space-y-3">
          {lots.map((lot) => (
            <ParkingLot key={lot.name} {...lot} />
          ))}
        </div>
      </div>
      <div className="h-8" />
    </div>
  );
}