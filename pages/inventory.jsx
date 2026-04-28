import PageHeader from "../components/home/PageHeader";
import InventoryItem from "../components/inventory/InventoryItem";
import { Circle, Dumbbell, ShieldCheck, Shirt, Waves, Volleyball } from "lucide-react";

const categories = [
  {
    title: "BALLS & EQUIPMENT",
    items: [
      { icon: Volleyball, name: "Basketballs", available: 8, total: 15 },
      { icon: Circle, name: "Volleyballs", available: 5, total: 10 },
      { icon: Circle, name: "Soccer Balls", available: 3, total: 8 },
      { icon: Circle, name: "Racquetballs", available: 12, total: 20 },
    ],
  },
  {
    title: "TOWELS & APPAREL",
    items: [
      { icon: Shirt, name: "Gym Towels", available: 42, total: 100 },
      { icon: Shirt, name: "Pool Towels", available: 18, total: 50 },
    ],
  },
  {
    title: "FITNESS GEAR",
    items: [
      { icon: Dumbbell, name: "Resistance Bands", available: 6, total: 20 },
      { icon: ShieldCheck, name: "Yoga Mats", available: 10, total: 25 },
      { icon: Waves, name: "Swim Goggles", available: 2, total: 12 },
    ],
  },
];

export default function Inventory() {
  return (
    <div>
      <PageHeader title="INVENTORY" />
      <div className="px-4 space-y-6">
        {categories.map((cat) => (
          <div key={cat.title}>
            <h3 className="font-display text-base tracking-wider text-foreground/70 mb-2.5">
              {cat.title}
            </h3>
            <div className="space-y-2">
              {cat.items.map((item) => (
                <InventoryItem key={item.name} {...item} />
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="h-8" />
    </div>
  );
}