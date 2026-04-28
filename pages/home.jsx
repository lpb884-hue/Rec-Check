import PageHeader from "../components/home/PageHeader";
import SpaceCard from "../components/home/SpaceCard";
import { Clock, TrendingUp } from "lucide-react";

const spaces = [
{
  name: "Courts",
  status: "moderate",
  image: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=800&q=80"
},
{
  name: "Weight Room",
  status: "busy",
  image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80"
},
{
  name: "Pool",
  status: "available",
  image: "https://images.unsplash.com/photo-1576610616656-d3aa5d1f4534?w=800&q=80"
},
{
  name: "Cardio Floor",
  status: "moderate",
  image: "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=800&q=80"
},
{
  name: "Group Fitness",
  status: "available",
  image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=800&q=80"
}];


export default function Home() {
  return (
    <div>
      <PageHeader title="HOME" />

      {/* Quick Stats */}
      <div className="px-4 -mt-1">
        <div className="flex gap-3 mb-6">
          <div className="bg-card my-4 p-3.5 rounded-xl flex-1 shadow-sm border border-white/5">
            <div className="flex items-center gap-2 text-muted-foreground mb-1">
              <Clock className="w-3.5 h-3.5" />
              <span className="text-[10px] font-medium uppercase tracking-wider">Hours</span>
            </div>
            <p className="text-sm font-semibold text-foreground">6 AM – 11 PM</p>
            <p className="text-[10px] text-emerald-400 font-medium mt-0.5">Open Now</p>
          </div>
          <div className="bg-card my-4 p-3.5 rounded-xl flex-1 shadow-sm border border-white/5">
            <div className="flex items-center gap-2 text-muted-foreground mb-1">
              <TrendingUp className="w-3.5 h-3.5" />
              <span className="text-[10px] font-medium uppercase tracking-wider">Traffic</span>
            </div>
            <p className="text-sm font-semibold text-foreground">Moderate</p>
            <p className="text-[10px] text-muted-foreground mt-0.5">Usually busy at 5 PM</p>
          </div>
        </div>
      </div>

      {/* Spaces */}
      <div className="my-5 px-4">
        <h2 className="font-display text-xl tracking-wider text-foreground/80 mb-3">
          SPACES
        </h2>
        <div className="space-y-3">
          {spaces.map((space) =>
          <SpaceCard key={space.name} {...space} />
          )}
        </div>
      </div>

      <div className="h-8" />
    </div>);

}