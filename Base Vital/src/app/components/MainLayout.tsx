import { Outlet, useNavigate, useLocation } from "react-router";
import { Home, Calendar, MessageCircle, Bell, User, Phone } from "lucide-react";

export function MainLayout() {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { icon: Home, label: "Início", path: "/app" },
    { icon: Calendar, label: "Agendar", path: "/app/agendamento" },
    { icon: MessageCircle, label: "Chat", path: "/app/chat/1" },
    { icon: Bell, label: "Alertas", path: "/app/notificacoes" },
    { icon: User, label: "Perfil", path: "/app/perfil" },
  ];

  return (
    <div className="relative flex flex-col h-full bg-[#F5F7FA]">
      <main className="flex-1 overflow-y-auto pb-24">
        <Outlet />
      </main>

      {/* SOS Emergency Button — only on home screen, anchored 8px above the nav card */}
      {location.pathname === "/app" && (
        <button
          className="absolute right-4 z-40 flex items-center gap-2 active:scale-95 transition-all"
          style={{
            bottom: "82px",
            height: "44px",
            paddingLeft: "14px",
            paddingRight: "16px",
            borderRadius: "14px",
            background: "linear-gradient(135deg, #DC1F1F 0%, #A80000 100%)",
            boxShadow: "0 4px 16px rgba(180,0,0,0.50), 0 1px 4px rgba(0,0,0,0.20)",
          }}
        >
          <div
            className="flex items-center justify-center"
            style={{
              width: "26px",
              height: "26px",
              borderRadius: "8px",
              background: "rgba(255,255,255,0.20)",
            }}
          >
            <Phone className="w-3.5 h-3.5 text-white fill-white" />
          </div>
          <div className="text-left">
            <p className="text-white font-bold leading-none" style={{ fontSize: "13px" }}>SOS</p>
            <p className="text-white/75 leading-none mt-0.5" style={{ fontSize: "9px" }}>Emergência</p>
          </div>
        </button>
      )}

      <nav className="absolute bottom-0 left-0 right-0">
        <div className="mx-3 mb-3 bg-white rounded-2xl shadow-xl border border-gray-200/80 px-2 py-2">
          <div className="flex justify-around items-center">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path ||
                (item.path.includes("chat") && location.pathname.includes("chat"));

              return (
                <button
                  key={item.path}
                  onClick={() => navigate(item.path)}
                  className={`flex flex-col items-center gap-1 px-3 py-2 rounded-xl transition-all duration-200 ${
                    isActive
                      ? "bg-[#1A3A5C]/8"
                      : "hover:bg-gray-50"
                  }`}
                >
                  <div className={`relative ${isActive ? "text-[#1A3A5C]" : "text-[#94A3B8]"}`}>
                    <Icon className="w-6 h-6" strokeWidth={isActive ? 2.5 : 1.8} />
                    {isActive && (
                      <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[#00A650]" />
                    )}
                  </div>
                  <span className={`text-[10px] font-medium tracking-wide ${isActive ? "text-[#1A3A5C]" : "text-[#94A3B8]"}`}>
                    {item.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </nav>
    </div>
  );
}
