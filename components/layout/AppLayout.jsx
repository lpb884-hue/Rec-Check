import { Outlet } from "react-router-dom";
import BottomNavbar from "./BottomNavbar";

export default function AppLayout() {
  return (
    <div className="min-h-screen bg-background font-body">
      <main className="pb-24 max-w-lg mx-auto">
        <Outlet />
      </main>
      <BottomNavbar />
    </div>
  );
}