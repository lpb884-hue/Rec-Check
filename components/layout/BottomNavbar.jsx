import { Link, useLocation } from "react-router-dom";
import { Home, LayoutGrid, Package, Car, User } from "lucide-react";
import { cn } from "@/lib/utils";

const tabs = [
{ label: "Home", icon: Home, path: "/" },
{ label: "Spaces", icon: LayoutGrid, path: "/spaces" },
{ label: "Inventory", icon: Package, path: "/inventory" },
{ label: "Parking", icon: Car, path: "/parking" },
{ label: "Profile", icon: User, path: "/profile" }];


export default function BottomNavbar() {
  const location = useLocation();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 backdrop-blur-xl border-t border-white/10 shadow-[0_-4px_24px_rgba(0,0,0,0.35)]" style={{ background: 'hsl(213 18% 20%)' }}>
      <div className="bg-[hsl(var(--background))] mx-auto pb-[max(0.375rem,env(safe-area-inset-bottom))] px-2 py-1.5 max-w-lg flex items-center justify-around">
        {tabs.map((tab) => {
          const isActive = location.pathname === tab.path;
          return (
            <Link
              key={tab.path}
              to={tab.path}
              className={cn(
                "flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-xl transition-all duration-200 min-w-[56px]",
                isActive ?
                "text-foreground" :
                "text-muted-foreground hover:text-foreground"
              )}>
              
              <div className="bg-[hsl(var(--background))] p-1.5 opacity-100 rounded-[10019px] transition-all duration-200">




                
                <tab.icon
                  className={cn(
                    "w-5 h-5 transition-all",
                    isActive && "stroke-[2.5px]"
                  )} />
                
              </div>
              <span
                className={cn(
                  "text-[10px] font-body tracking-wide transition-all",
                  isActive ? "font-semibold" : "font-medium"
                )}>
                
                {tab.label}
              </span>
            </Link>);

        })}
      </div>
    </nav>);

}