import { useNavigate } from "react-router";
import { Calendar, ClipboardList, MapPin, Clock, Heart, ChevronRight, Bell } from "lucide-react";
import { BaseVitalLogo } from "@/app/components/BaseVitalLogo";

export function HomeScreen() {
  const navigate = useNavigate();

  const acoes = [
    {
      icon: Calendar,
      label: "Agendar\nConsulta",
      desc: "Marque sua consulta online",
      cor: "from-[#1A3A5C] to-[#2E6DA4]",
      path: "/app/agendamento",
    },
    {
      icon: ClipboardList,
      label: "Minhas\nConsultas",
      desc: "Veja seus agendamentos",
      cor: "from-[#00A650] to-[#0F8C45]",
      path: "/app/historico",
    },
    {
      icon: MapPin,
      label: "UBS\nPróximas",
      desc: "Encontre unidades de saúde",
      cor: "from-[#2E6DA4] to-[#1A3A5C]",
      path: "/app/profissionais",
    },
    {
      icon: Clock,
      label: "Histórico\nMédico",
      desc: "Prontuário e exames",
      cor: "from-[#0F8C45] to-[#00A650]",
      path: "/app/historico",
    },
  ];

  const proximaConsulta = {
    medico: "Dr. Pedro Santos",
    data: "29/06/2026",
    hora: "08:00",
    local: "UBS Jardim América",
  };

  return (
    <div
      className="relative h-full flex flex-col overflow-hidden"
      style={{ background: "linear-gradient(170deg, #0D2744 0%, #1A3A5C 40%, #1d4e8a 70%, #1A3A5C 100%)" }}
    >
      {/* Background ambient circles */}
      <div
        className="absolute top-0 right-0 w-80 h-80 rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(74,155,245,0.12) 0%, transparent 70%)",
          transform: "translate(35%, -35%)",
        }}
      />
      <div
        className="absolute bottom-32 left-0 w-64 h-64 rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(0,166,80,0.1) 0%, transparent 70%)",
          transform: "translate(-35%, 0)",
        }}
      />

      {/* Scrollable content */}
      <div className="relative flex-1 overflow-y-auto overflow-x-hidden" style={{ scrollbarWidth: "none" }}>
        <style>{`.home-scroll::-webkit-scrollbar { display: none; }`}</style>

        {/* Header row */}
        <div className="flex items-center justify-between px-6 pt-10 pb-3">
          <div>
            <h1 className="text-white text-xl font-bold tracking-tight leading-tight">Base Vital</h1>
            <p className="text-white/50 text-[11px] font-medium tracking-wider">Saúde na palma da mão</p>
          </div>
          <button
            onClick={() => navigate("/app/notificacoes")}
            className="relative w-10 h-10 bg-white/10 backdrop-blur-sm rounded-xl flex items-center justify-center border border-white/15 hover:bg-white/20 active:scale-95 transition-all"
          >
            <Bell className="w-5 h-5 text-white" />
            <div className="absolute -top-1 -right-1 w-4 h-4 bg-[#00A650] rounded-full flex items-center justify-center">
              <span className="text-white text-[9px] font-bold">3</span>
            </div>
          </button>
        </div>

        {/* Logo + greeting */}
        <div className="flex flex-col items-center px-6 pt-3 pb-5">
          {/* Logo with ambient glow */}
          <div className="relative mb-5">
            <div
              className="absolute rounded-full pointer-events-none"
              style={{
                inset: "-28px",
                background: "radial-gradient(circle, rgba(59,130,246,0.28) 0%, rgba(59,130,246,0.05) 55%, transparent 75%)",
                filter: "blur(16px)",
              }}
            />
            <BaseVitalLogo
              size={148}
              className="relative"
              style={{ filter: "drop-shadow(0 6px 20px rgba(15,61,117,0.55)) drop-shadow(0 2px 6px rgba(0,0,0,0.28))" }}
            />
          </div>

          <h2 className="text-white text-2xl font-bold tracking-tight mb-1">Olá, João 👋</h2>
          <p className="text-white/55 text-sm text-center">Como podemos ajudar sua saúde hoje?</p>
        </div>

        {/* Próxima consulta card */}
        <div className="px-5 mb-4">
          <div
            onClick={() => navigate("/app/historico")}
            className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-4 flex items-center gap-3 cursor-pointer hover:bg-white/15 active:scale-[0.98] transition-all"
          >
            <div className="w-10 h-10 bg-[#00A650]/30 border border-[#00A650]/40 rounded-xl flex items-center justify-center flex-shrink-0">
              <Clock className="w-5 h-5 text-[#34D473]" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-white/55 text-[10px] font-semibold uppercase tracking-wider mb-0.5">Próxima Consulta</p>
              <p className="text-white font-semibold text-sm truncate">{proximaConsulta.medico}</p>
              <p className="text-white/65 text-xs truncate">{proximaConsulta.data} · {proximaConsulta.hora} · {proximaConsulta.local}</p>
            </div>
            <ChevronRight className="w-5 h-5 text-white/35 flex-shrink-0" />
          </div>
        </div>

        {/* Action grid */}
        <div className="px-5 mb-4">
          <p className="text-white/45 text-[10px] font-bold uppercase tracking-widest mb-3">Serviços</p>
          <div className="grid grid-cols-2 gap-3">
            {acoes.map((acao) => {
              const Icon = acao.icon;
              const lines = acao.label.split("\n");
              return (
                <button
                  key={acao.path + acao.label}
                  onClick={() => navigate(acao.path)}
                  className={`relative overflow-hidden bg-gradient-to-br ${acao.cor} rounded-2xl p-4 flex flex-col items-start gap-3 active:scale-[0.97] transition-all`}
                  style={{ boxShadow: "0 4px 20px rgba(0,0,0,0.25)" }}
                >
                  <div
                    className="absolute top-0 right-0 w-24 h-24 rounded-full pointer-events-none"
                    style={{
                      background: "radial-gradient(circle, rgba(255,255,255,0.12) 0%, transparent 70%)",
                      transform: "translate(30%, -30%)",
                    }}
                  />
                  <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-white font-bold text-sm leading-tight">{lines[0]}</p>
                    <p className="text-white font-bold text-sm leading-tight">{lines[1]}</p>
                    <p className="text-white/65 text-[11px] mt-1 leading-snug">{acao.desc}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Triagem banner */}
        <div className="px-5 pb-28">
          <button
            onClick={() => navigate("/app/autoavaliacao")}
            className="w-full bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-4 flex items-center gap-4 hover:bg-white/15 active:scale-[0.98] transition-all"
          >
            <div
              className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
              style={{
                background: "linear-gradient(135deg, #00A650 0%, #0F8C45 100%)",
                boxShadow: "0 4px 12px rgba(0,166,80,0.4)",
              }}
            >
              <Heart className="w-5 h-5 text-white" />
            </div>
            <div className="flex-1 text-left">
              <p className="text-white font-semibold text-sm">Triagem de Sintomas</p>
              <p className="text-white/55 text-xs mt-0.5">Descreva como você está se sentindo</p>
            </div>
            <ChevronRight className="w-5 h-5 text-white/35" />
          </button>
        </div>
      </div>
    </div>
  );
}
