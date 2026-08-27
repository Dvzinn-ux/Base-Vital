import { useState } from "react";
import { useNavigate } from "react-router";
import { ArrowLeft, Calendar, Video, MapPin, ChevronDown, ChevronUp, Clock, FileText, Stethoscope } from "lucide-react";

export function HistoricoScreen() {
  const navigate = useNavigate();
  const [expandido, setExpandido] = useState<number | null>(null);

  const consultas = [
    {
      id: 1,
      medico: "Dr. Pedro Santos",
      especialidade: "Clínica Geral",
      data: "15/06/2026",
      hora: "08:00 - 08:30",
      tipo: "presencial",
      status: "concluida",
      cid: "J06.9 — Infecção aguda das vias aéreas superiores",
      local: "UBS Jardim América — SP",
      proximaConsulta: "29/06/2026",
    },
    {
      id: 2,
      medico: "Dra. Ana Lima",
      especialidade: "Cardiologia",
      data: "02/05/2026",
      hora: "10:00 - 10:45",
      tipo: "presencial",
      status: "concluida",
      cid: "I10 — Hipertensão essencial (primária)",
      local: "Hospital das Clínicas — SP",
      proximaConsulta: null,
    },
    {
      id: 3,
      medico: "Dr. Lucas Oliveira",
      especialidade: "Ortopedia",
      data: "18/03/2026",
      hora: "14:30 - 15:00",
      tipo: "online",
      status: "concluida",
      cid: "M54.5 — Lombalgia",
      local: "Teleconsulta",
      proximaConsulta: null,
    },
    {
      id: 4,
      medico: "Dra. Carla Mendes",
      especialidade: "Pediatria",
      data: "10/02/2026",
      hora: "09:00 - 09:30",
      tipo: "presencial",
      status: "concluida",
      cid: "Z00.0 — Exame médico geral",
      local: "UBS Centro — SP",
      proximaConsulta: null,
    },
  ];

  const toggleExpandir = (id: number) => {
    setExpandido(expandido === id ? null : id);
  };

  return (
    <div className="h-full bg-[#F5F7FA]">
      <div className="bg-white px-6 py-4 flex items-center gap-4 border-b border-gray-200 sticky top-0 z-10">
        <button
          onClick={() => navigate("/app")}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-[#1E2D3D]" />
        </button>
        <div>
          <h1 className="text-[#1E2D3D] text-xl font-semibold">Histórico Médico</h1>
          <p className="text-[#64748B] text-xs">Prontuário digital</p>
        </div>
      </div>

      <div className="px-6 py-6">
        <div className="flex items-center gap-2 mb-5 bg-[#1A3A5C]/5 border border-[#1A3A5C]/10 rounded-xl p-3">
          <Stethoscope className="w-5 h-5 text-[#1A3A5C] flex-shrink-0" />
          <p className="text-[#1E2D3D] text-sm font-medium">{consultas.length} consultas registradas no seu prontuário</p>
        </div>

        <div className="space-y-4">
          {consultas.map((consulta) => (
            <div
              key={consulta.id}
              className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden transition-all hover:shadow-md"
            >
              <div
                onClick={() => toggleExpandir(consulta.id)}
                className="p-5 cursor-pointer"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <h3 className="text-[#1E2D3D] font-semibold mb-0.5">{consulta.medico}</h3>
                    <p className="text-[#2E6DA4] text-sm font-medium mb-2">{consulta.especialidade}</p>
                    <div className="flex items-center gap-2 text-[#64748B] text-sm">
                      <Calendar className="w-4 h-4" />
                      <span>{consulta.data}</span>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      consulta.tipo === "online"
                        ? "bg-[#2E6DA4]/10 text-[#2E6DA4] flex items-center gap-1"
                        : "bg-[#00A650]/10 text-[#00A650] flex items-center gap-1"
                    }`}>
                      {consulta.tipo === "online" ? (
                        <><Video className="w-3 h-3" /> Teleconsulta</>
                      ) : (
                        <><MapPin className="w-3 h-3" /> Presencial</>
                      )}
                    </span>
                    {expandido === consulta.id ? (
                      <ChevronUp className="w-5 h-5 text-[#64748B]" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-[#64748B]" />
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-2 text-[#64748B] text-sm">
                  <Clock className="w-4 h-4" />
                  <span>{consulta.hora}</span>
                </div>
              </div>

              {expandido === consulta.id && (
                <div className="px-5 pb-5 border-t border-gray-100 pt-4 space-y-4 animate-fade-in">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <FileText className="w-4 h-4 text-[#1A3A5C]" />
                      <h4 className="text-[#1E2D3D] font-semibold text-sm">Diagnóstico (CID-10)</h4>
                    </div>
                    <p className="text-[#64748B] text-sm leading-relaxed pl-6">
                      {consulta.cid}
                    </p>
                  </div>

                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <MapPin className="w-4 h-4 text-[#1A3A5C]" />
                      <h4 className="text-[#1E2D3D] font-semibold text-sm">Local de Atendimento</h4>
                    </div>
                    <p className="text-[#64748B] text-sm pl-6">{consulta.local}</p>
                  </div>

                  {consulta.proximaConsulta && (
                    <div className="bg-[#00A650]/5 border border-[#00A650]/20 p-4 rounded-xl">
                      <p className="text-[#00A650] text-sm font-medium">
                        Retorno agendado para <span className="font-semibold">{consulta.proximaConsulta}</span>
                      </p>
                    </div>
                  )}

                  <div className="grid grid-cols-2 gap-3 pt-2">
                    <button
                      onClick={() => navigate(`/app/avaliacao/${consulta.id}`)}
                      className="h-12 bg-[#1A3A5C]/10 hover:bg-[#1A3A5C]/20 text-[#1A3A5C] rounded-xl transition-all active:scale-95 font-medium text-sm"
                    >
                      Ver Receita
                    </button>
                    <button
                      onClick={() => navigate(`/app/chat/${consulta.id}`)}
                      className="h-12 bg-[#1A3A5C] hover:bg-[#0F2640] text-white rounded-xl transition-all active:scale-95 shadow-lg shadow-[#1A3A5C]/20 font-medium text-sm"
                    >
                      Mensagem
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
