import PageHeader from "../components/home/PageHeader";
import { Badge } from "@/components/ui/badge";
import {
  User,
  CreditCard,
  Bell,
  Settings,
  ChevronRight,
  ShieldCheck,
  LogOut,
} from "lucide-react";

const menuItems = [
  { icon: CreditCard, label: "Membership", description: "Active – Student Pass" },
  { icon: Bell, label: "Notifications", description: "Manage alerts" },
  { icon: ShieldCheck, label: "Waivers & Forms", description: "View signed documents" },
  { icon: Settings, label: "Settings", description: "App preferences" },
  { icon: LogOut, label: "Sign Out", description: "Log out of your account" },
];

export default function Profile() {
  return (
    <div>
      <PageHeader title="PROFILE" />
      <div className="px-4">
        {/* Profile Card */}
        <div className="bg-card rounded-2xl shadow-sm border border-white/5 p-5 mb-4 flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-foreground/10 flex items-center justify-center shrink-0">
            <User className="w-7 h-7 text-foreground" />
          </div>
          <div className="min-w-0">
            <h3 className="text-base font-semibold text-foreground truncate">
              Vol Student
            </h3>
            <p className="text-xs text-muted-foreground mt-0.5">
              vstudent@vols.utk.edu
            </p>
            <Badge className="mt-1.5 bg-accent/25 text-accent-foreground hover:bg-accent/35 text-[10px] font-semibold border border-accent/30">
              Active Member
            </Badge>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-2 mb-4">
        <div className="bg-card rounded-xl border border-white/5 p-3 text-center">
          <p className="font-display text-2xl text-primary leading-none">24</p>
          <p className="text-[10px] text-muted-foreground mt-1">Visits</p>
        </div>
        <div className="bg-card rounded-xl border border-white/5 p-3 text-center">
          <p className="font-display text-2xl text-primary leading-none">3</p>
          <p className="text-[10px] text-muted-foreground mt-1">Checkouts</p>
        </div>
        <div className="bg-card rounded-xl border border-white/5 p-3 text-center">
          <p className="font-display text-2xl text-primary leading-none">12</p>
          <p className="text-[10px] text-muted-foreground mt-1">Streak</p>
        </div>
        </div>

        {/* Menu Items */}
        <div className="bg-card rounded-2xl shadow-sm border border-white/5 overflow-hidden">
          {menuItems.map((item, index) => (
            <button
              key={item.label}
              className={`w-full flex items-center gap-3.5 px-4 py-3.5 hover:bg-muted/40 transition-colors text-left ${
                index !== menuItems.length - 1 ? "border-b border-white/5" : ""
              }`}
            >
              <div className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center shrink-0">
                <item.icon className="w-4 h-4 text-muted-foreground" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground">{item.label}</p>
                <p className="text-[10px] text-muted-foreground">{item.description}</p>
              </div>
              <ChevronRight className="w-4 h-4 text-muted-foreground/50 shrink-0" />
            </button>
          ))}
        </div>
      </div>
      <div className="h-8" />
    </div>
  );
}