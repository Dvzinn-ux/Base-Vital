import { useState } from "react";
import { useNavigate } from "react-router";
import { ArrowLeft, Calendar, MessageCircle, Bell, CheckCircle, AlertCircle } from "lucide-react";

export function NotificacoesScreen() {
  const navigate = useNavigate();
  const [abaAtiva, setAbaAtiva] = useState<"todas" | "importantes">("todas");

  const notificacoes = [
    {
      id: 1,
      tipo: "lembrete",
      titulo: "Consulta Amanhã",
      mensagem: "Sua consulta com Dr. Pedro Santos é amanhã às 08:00 na UBS Jardim América",
      hora: "Há 2 horas",
      lida: false,
      importante: true,
      icon: Calendar,
      cor: "#1A3A5C",
    },
    {
      id: 2,
      tipo: "mensagem",
      titulo: "Nova Mensagem",
      mensagem: "Dr. Pedro Santos enviou orientações sobre sua consulta",
      hora: "Há 5 horas",
      lida: false,
      importante: true,
      icon: MessageCircle,
      cor: "#2E6DA4",
    },
    {
      id: 3,
      tipo: "confirmacao",
      titulo: "Consulta Confirmada",
      mensagem: "Sua consulta de Cardiologia foi confirmada para 02/07/2026",
      hora: "Ontem",
      lida: true,
      importante: false,
      icon: CheckCircle,
      cor: "#00A650",
    },
    {
      id: 4,
      tipo: "lembrete",
      titulo: "Resultado de Exame",
      mensagem: "Seu resultado de hemograma completo está disponível",
      hora: "Ontem",
      lida: true,
      importante: false,
      icon: Bell,
      cor: "#0F8C45",
    },
    {
      id: 5,
      tipo: "alerta",
      titulo: "Confirmação Necessária",
      mensagem: "Por favor, confirme sua presença na consulta de amanhã até as 18h",
      hora: "2 dias atrás",
      lida: false,
      importante: true,
      icon: AlertCircle,
      cor: "#F59E0B",
    },
    {
      id: 6,
      tipo: "mensagem",
      titulo: "Receita Disponível",
      mensagem: "Sua receita médica da última consulta está disponível para download",
      hora: "3 dias atrás",
      lida: true,
      importante: false,
      icon: MessageCircle,
      cor: "#2E6DA4",
    },
  ];

  const notificacoesFiltradas =
    abaAtiva === "todas"
      ? notificacoes
      : notificacoes.filter((n) => n.importante);

  const naoLidas = notificacoes.filter((n) => !n.lida).length;

  return (
    <div className="h-full bg-[#F5F7FA]">
      <div className="bg-white px-6 py-4 border-b border-gray-200 sticky top-0 z-10">
        <div className="flex items-center gap-4 mb-4">
          <button
            onClick={() => navigate("/app")}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-[#1E2D3D]" />
          </button>
          <h1 className="text-[#1E2D3D] text-xl font-semibold">Notificações</h1>
          {naoLidas > 0 && (
            <span className="ml-auto px-3 py-1 bg-[#1A3A5C] text-white text-xs font-medium rounded-full">
              {naoLidas}
            </span>
          )}
        </div>

        <div className="flex gap-3">
          <button
            onClick={() => setAbaAtiva("todas")}
            className={`flex-1 h-10 rounded-xl transition-all text-sm font-medium ${
              abaAtiva === "todas"
                ? "bg-[#1A3A5C] text-white shadow-lg shadow-[#1A3A5C]/20"
                : "bg-gray-100 text-[#64748B] hover:bg-gray-200"
            }`}
          >
            Todas
          </button>
          <button
            onClick={() => setAbaAtiva("importantes")}
            className={`flex-1 h-10 rounded-xl transition-all text-sm font-medium ${
              abaAtiva === "importantes"
                ? "bg-[#1A3A5C] text-white shadow-lg shadow-[#1A3A5C]/20"
                : "bg-gray-100 text-[#64748B] hover:bg-gray-200"
            }`}
          >
            Importantes
          </button>
        </div>
      </div>

      <div className="px-6 py-6 space-y-3">
        {notificacoesFiltradas.length === 0 ? (
          <div className="text-center py-16">
            <Bell className="w-16 h-16 text-[#94A3B8] mx-auto mb-4 opacity-30" />
            <p className="text-[#64748B]">Nenhuma notificação</p>
          </div>
        ) : (
          notificacoesFiltradas.map((notif) => {
            const Icon = notif.icon;
            return (
              <div
                key={notif.id}
                className={`bg-white p-4 rounded-2xl border shadow-sm hover:shadow-md transition-all cursor-pointer ${
                  !notif.lida
                    ? "border-[#1A3A5C]/30 bg-[#1A3A5C]/3"
                    : "border-gray-200"
                }`}
              >
                <div className="flex gap-4">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: `${notif.cor}18` }}
                  >
                    <Icon className="w-6 h-6" style={{ color: notif.cor }} />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <h3 className="text-[#1E2D3D] font-semibold text-sm">{notif.titulo}</h3>
                      {!notif.lida && (
                        <div className="w-2 h-2 bg-[#00A650] rounded-full flex-shrink-0 mt-1.5"></div>
                      )}
                    </div>
                    <p className="text-[#64748B] text-sm leading-relaxed mb-2">
                      {notif.mensagem}
                    </p>
                    <span className="text-[#94A3B8] text-xs">{notif.hora}</span>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
