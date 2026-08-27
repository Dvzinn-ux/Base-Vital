import { useState } from "react";
import { useNavigate, useParams } from "react-router";
import { ArrowLeft, Send, Paperclip, Phone, Video } from "lucide-react";

export function ChatScreen() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [mensagem, setMensagem] = useState("");

  const mensagens = [
    {
      id: 1,
      texto: "Olá! Sou o Dr. Pedro Santos. Vi que você tem consulta agendada para amanhã. Tem alguma dúvida?",
      remetente: "medico",
      hora: "09:15",
    },
    {
      id: 2,
      texto: "Bom dia, Dr. Pedro. Sim, queria saber se preciso estar em jejum para os exames.",
      remetente: "paciente",
      hora: "09:22",
    },
    {
      id: 3,
      texto: "Para os exames de sangue solicitados, sim, é necessário 8 horas de jejum. Para a consulta em si, não precisa.",
      remetente: "medico",
      hora: "09:24",
    },
    {
      id: 4,
      texto: "Entendido. Devo trazer os exames anteriores também?",
      remetente: "paciente",
      hora: "09:26",
    },
    {
      id: 5,
      texto: "Sim, por favor traga todos os exames e prontuários anteriores que tiver. Isso ajudará muito no diagnóstico. Até amanhã!",
      remetente: "medico",
      hora: "09:28",
    },
  ];

  const handleEnviar = () => {
    if (mensagem.trim()) {
      setMensagem("");
    }
  };

  return (
    <div className="flex flex-col h-full bg-[#F5F7FA]">
      <div className="bg-white px-6 py-4 border-b border-gray-200 sticky top-0 z-10">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate("/app")}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-5 h-5 text-[#1E2D3D]" />
            </button>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#1A3A5C] to-[#2E6DA4] flex items-center justify-center text-white font-semibold text-sm">
                PS
              </div>
              <div>
                <h2 className="text-[#1E2D3D] font-semibold text-sm">Dr. Pedro Santos</h2>
                <span className="text-[#64748B] text-xs">Clínica Geral • CRM/SP 45.231</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
              <Phone className="w-5 h-5 text-[#64748B]" />
            </button>
            <button
              onClick={() => navigate(`/videochamada/${id}`)}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <Video className="w-5 h-5 text-[#64748B]" />
            </button>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
        <div className="text-center">
          <div className="inline-block px-4 py-2 bg-white rounded-full text-[#64748B] text-xs border border-gray-200 shadow-sm">
            Hoje, 27 de Junho
          </div>
        </div>

        {mensagens.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.remetente === "paciente" ? "justify-end" : "justify-start"}`}
          >
            <div className={`max-w-[75%] ${msg.remetente === "paciente" ? "order-2" : "order-1"}`}>
              <div
                className={`px-4 py-3 rounded-2xl shadow-sm ${
                  msg.remetente === "paciente"
                    ? "bg-[#1A3A5C] text-white rounded-br-md"
                    : "bg-white text-[#1E2D3D] border border-gray-200 rounded-bl-md"
                }`}
              >
                <p className="text-sm leading-relaxed">{msg.texto}</p>
              </div>
              <span
                className={`text-xs text-[#64748B] mt-1 block ${
                  msg.remetente === "paciente" ? "text-right" : "text-left"
                }`}
              >
                {msg.hora}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white px-6 py-4 border-t border-gray-200 safe-area-bottom">
        <div className="flex items-center gap-3">
          <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors flex-shrink-0">
            <Paperclip className="w-5 h-5 text-[#64748B]" />
          </button>

          <input
            type="text"
            value={mensagem}
            onChange={(e) => setMensagem(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleEnviar()}
            placeholder="Digite sua mensagem..."
            className="flex-1 h-12 px-4 bg-gray-100 rounded-xl text-[#1E2D3D] placeholder:text-[#64748B] focus:outline-none focus:ring-2 focus:ring-[#2E6DA4] transition-all"
          />

          <button
            onClick={handleEnviar}
            className="w-12 h-12 bg-[#1A3A5C] hover:bg-[#0F2640] active:scale-95 rounded-xl flex items-center justify-center transition-all shadow-lg shadow-[#1A3A5C]/20 flex-shrink-0"
          >
            <Send className="w-5 h-5 text-white" />
          </button>
        </div>
      </div>
    </div>
  );
}
