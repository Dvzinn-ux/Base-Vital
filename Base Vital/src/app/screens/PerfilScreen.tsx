import { useNavigate } from "react-router";
import { User, Settings, Lock, Bell, Shield, LogOut, ChevronRight, FileText } from "lucide-react";

export function PerfilScreen() {
  const navigate = useNavigate();

  const menuItems = [
    { icon: User, label: "Editar Dados Pessoais", action: () => navigate("/app/editar-dados") },
    { icon: FileText, label: "Meu Prontuário", action: () => navigate("/app/historico") },
    { icon: Lock, label: "Alterar Senha", action: () => navigate("/app/alterar-senha") },
    { icon: Bell, label: "Notificações", action: () => navigate("/app/notificacoes") },
    { icon: Settings, label: "Preferências do App", action: () => navigate("/app/preferencias") },
    { icon: Shield, label: "Privacidade e Segurança", action: () => navigate("/app/privacidade") },
  ];

  return (
    <div className="h-full bg-[#F5F7FA]">
      <div className="bg-gradient-to-br from-[#1A3A5C] to-[#2E6DA4] px-6 pt-12 pb-20 rounded-b-[32px]">
        <div className="flex flex-col items-center">
          <div className="w-24 h-24 rounded-full bg-white flex items-center justify-center text-[#1A3A5C] text-2xl font-bold mb-4 shadow-lg">
            JS
          </div>
          <h2 className="text-white text-xl font-semibold mb-1">João Silva</h2>
          <p className="text-white/80 text-sm mb-1">CPF: 123.456.789-00</p>
          <p className="text-white/70 text-xs mb-4">joao.silva@email.com</p>
          <div className="px-4 py-1.5 bg-[#00A650]/30 border border-[#00A650]/40 backdrop-blur-sm rounded-full text-white text-sm font-medium">
            Paciente Base Vital
          </div>
        </div>
      </div>

      <div className="px-6 -mt-12 space-y-3">
        {menuItems.map((item, index) => {
          const Icon = item.icon;
          return (
            <button
              key={index}
              onClick={item.action}
              className="w-full bg-white p-4 rounded-2xl border border-gray-200 shadow-sm hover:shadow-md transition-all flex items-center justify-between group"
            >
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 bg-[#1A3A5C]/8 rounded-xl flex items-center justify-center group-hover:bg-[#1A3A5C]/15 transition-colors">
                  <Icon className="w-5 h-5 text-[#1A3A5C]" />
                </div>
                <span className="text-[#1E2D3D] font-medium text-sm">{item.label}</span>
              </div>
              <ChevronRight className="w-5 h-5 text-[#94A3B8] group-hover:text-[#1A3A5C] transition-colors" />
            </button>
          );
        })}

        <button
          onClick={() => navigate("/login")}
          className="w-full bg-white p-4 rounded-2xl border border-red-200 shadow-sm hover:shadow-md transition-all flex items-center justify-between group mt-6"
        >
          <div className="flex items-center gap-4">
            <div className="w-11 h-11 bg-red-50 rounded-xl flex items-center justify-center group-hover:bg-red-100 transition-colors">
              <LogOut className="w-5 h-5 text-red-500" />
            </div>
            <span className="text-red-500 font-medium text-sm">Sair da Conta</span>
          </div>
          <ChevronRight className="w-5 h-5 text-red-400" />
        </button>
      </div>

      <div className="px-6 py-8 text-center">
        <p className="text-[#94A3B8] text-xs">Base Vital · Versão 1.0.0</p>
      </div>
    </div>
  );
}
