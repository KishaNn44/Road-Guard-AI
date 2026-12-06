import {
  LayoutDashboard,
  Upload,
  BarChart3,
  History,
  FileText,
  Settings,
  Info,
  ShieldCheck,
  Activity,
  MapPinned,
} from "lucide-react";
import { NavLink } from "react-router-dom";

const menuItems = [
  { title: "Dashboard", path: "/", icon: LayoutDashboard },
  { title: "Upload", path: "/upload", icon: Upload },
  { title: "Analytics", path: "/analytics", icon: BarChart3 },
  { title: "History", path: "/history", icon: History },
  { title: "Reports", path: "/reports", icon: FileText },
  { title: "Admin", path: "/admin", icon: ShieldCheck },
  { title: "Settings", path: "/settings", icon: Settings },
  { title: "About", path: "/about", icon: Info },
];

export default function Sidebar() {
  return (
    <aside className="app-sidebar flex min-h-screen w-[68px] shrink-0 flex-col border-r md:w-[260px]">
      <div className="sidebar-brand flex items-center justify-center gap-3 border-b px-2 py-5 md:justify-start md:px-5 md:py-6">
        <div className="brand-mark flex h-11 w-11 items-center justify-center rounded-xl">
          <MapPinned size={22} />
        </div>
        <div className="hidden md:block">
          <h1 className="text-[15px] font-bold tracking-tight">RoadGuard <span className="brand-accent">AI</span></h1>
          <p className="sidebar-muted mt-1 text-xs">Kathmandu • Operations</p>
        </div>
      </div>

      <nav className="flex-1 px-3 py-6">
        <p className="sidebar-section-label hidden px-3 pb-3 md:block">WORKSPACE</p>
        <div className="space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.title}
                to={item.path}
                end={item.path === "/"}
                title={item.title}
                aria-label={item.title}
                className={({ isActive }) => `sidebar-link ${isActive ? "is-active" : ""}`}
              >
                <Icon size={18} strokeWidth={1.8} />
                <span className="hidden md:inline">{item.title}</span>
              </NavLink>
            );
          })}
        </div>
      </nav>

      <div className="sidebar-status mx-2 mb-4 hidden rounded-xl border p-3 md:mx-3 md:block">
        <div className="mb-2 flex items-center gap-2">
          <Activity size={15} className="text-emerald-500" />
          <span className="text-xs font-semibold">System operational</span>
          <span className="ml-auto h-2 w-2 rounded-full bg-emerald-500" />
        </div>
        <p className="sidebar-muted text-[11px]">AI monitoring services are online</p>
      </div>
      <div className="sidebar-footer border-t px-5 py-4 text-[11px]">
        ROADGUARD • AUTHORITY CONSOLE
      </div>
    </aside>
  );
}