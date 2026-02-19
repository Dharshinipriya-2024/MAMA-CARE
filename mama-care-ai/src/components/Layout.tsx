import { ReactNode } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  Home, Calendar, Salad, Dumbbell, MessageCircle,
  Users, AlertTriangle, Heart, Video, Settings, Bell
} from "lucide-react";

const navItems = [
  { icon: Home, label: "Home", path: "/dashboard" },
  { icon: Calendar, label: "Appts", path: "/appointments" },
  { icon: Salad, label: "Nutrition", path: "/nutrition" },
  { icon: Dumbbell, label: "Exercise", path: "/exercise" },
  { icon: MessageCircle, label: "AI Chat", path: "/chat" },
];

const moreNavItems = [
  { icon: Users, label: "Community", path: "/community" },
  { icon: AlertTriangle, label: "Emergency", path: "/emergency" },
  { icon: Heart, label: "Post-Care", path: "/post-pregnancy" },
  { icon: Video, label: "Doctor", path: "/video-consult" },
  { icon: Settings, label: "Settings", path: "/settings" },
];

interface LayoutProps {
  children: ReactNode;
  title?: string;
  showNotif?: boolean;
}

export default function Layout({ children, title, showNotif = true }: LayoutProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const allNav = [...navItems, ...moreNavItems];
  const current = allNav.find(n => n.path === location.pathname);

  return (
    <div className="min-h-screen bg-background">
      {/* Top Header */}
      <header className="sticky top-0 z-40 bg-card/80 backdrop-blur-md border-b border-border px-4 py-3 flex items-center justify-between">
        <div>
          <p className="text-xs text-muted-foreground font-medium">MamaCare AI</p>
          <h1 className="font-heading font-bold text-foreground text-base leading-tight">
            {current?.label || title || "Home"}
          </h1>
        </div>
        <div className="flex items-center gap-2">
          {showNotif && (
            <button
              className="relative w-10 h-10 rounded-full flex items-center justify-center bg-primary-soft text-primary"
              onClick={() => {}}
            >
              <Bell size={20} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-emergency rounded-full"></span>
            </button>
          )}
          <button
            className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-sm"
            onClick={() => navigate("/settings")}
          >
            P
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="pb-24">
        {children}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 bg-card/95 backdrop-blur-md border-t border-border px-2 py-2">
        <div className="flex items-center justify-around max-w-lg mx-auto">
          {navItems.map(({ icon: Icon, label, path }) => {
            const isActive = location.pathname === path;
            return (
              <button
                key={path}
                onClick={() => navigate(path)}
                className={`nav-item flex-1 ${isActive ? "active" : ""}`}
              >
                <Icon size={22} />
                <span className="text-xs font-semibold">{label}</span>
              </button>
            );
          })}
          {/* More menu trigger */}
          <button
            onClick={() => navigate("/community")}
            className={`nav-item flex-1 ${["/community","/emergency","/post-pregnancy","/video-consult","/settings"].includes(location.pathname) ? "active" : ""}`}
          >
            <span className="text-xl font-black">•••</span>
            <span className="text-xs font-semibold">More</span>
          </button>
        </div>
      </nav>
    </div>
  );
}
