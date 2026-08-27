import { useNavigate } from "react-router";
import { ArrowLeft, Star, Video, MapPin } from "lucide-react";

export function ProfissionaisScreen() {
  const navigate = useNavigate();

  const profissionais = [
    {
      id: 1,
      nome: "Dr. Pedro Santos",
      especialidade: "Clínica Geral",
      crm: "CRM/SP 45.231",
      avaliacao: 4.9,
      atendimentos: 1847,
      online: false,
      presencial: true,
      iniciais: "PS",
      cor: "from-[#1A3A5C] to-[#2E6DA4]",
    },
    {
      id: 2,
      nome: "Dra. Ana Lima",
      especialidade: "Cardiologia",
      crm: "CRM/SP 38.904",
      avaliacao: 4.8,
      atendimentos: 2103,
      online: true,
      presencial: true,
      iniciais: "AL",
      cor: "from-[#00A650] to-[#0F8C45]",
    },
    {
      id: 3,
      nome: "Dr. Lucas Oliveira",
      especialidade: "Ortopedia",
      crm: "CRM/SP 52.178",
      avaliacao: 4.7,
      atendimentos: 956,
      online: false,
      presencial: true,
      iniciais: "LO",
      cor: "from-[#2E6DA4] to-[#1A3A5C]",
    },
    {
      id: 4,
      nome: "Dra. Carla Mendes",
      especialidade: "Pediatria",
      crm: "CRM/SP 41.562",
      avaliacao: 4.9,
      atendimentos: 3278,
      online: true,
      presencial: true,
      iniciais: "CM",
      cor: "from-[#0F8C45] to-[#00A650]",
    },
  ];

  return (
    <div className="h-full bg-[#F5F7FA]">
      <div className="bg-white px-6 py-4 flex items-center gap-4 border-b border-gray-200 sticky top-0 z-10">
        <button
          onClick={() => navigate("/app/agendamento")}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-[#1E2D3D]" />
        </button>
        <h1 className="text-[#1E2D3D] text-xl font-semibold">Médicos Disponíveis</h1>
      </div>

      <div className="px-6 py-6">
        <p className="text-[#64748B] mb-5 text-sm">{profissionais.length} médicos disponíveis para sua região</p>

        <div className="space-y-4">
          {profissionais.map((prof) => (
            <div
              key={prof.id}
              className="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm hover:shadow-md transition-all"
            >
              <div className="flex items-start gap-4 mb-4">
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${prof.cor} flex items-center justify-center text-white font-semibold text-lg flex-shrink-0 shadow-lg`}>
                  {prof.iniciais}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-[#1E2D3D] font-semibold mb-0.5">{prof.nome}</h3>
                  <p className="text-[#2E6DA4] text-sm font-medium mb-1">{prof.especialidade}</p>
                  <p className="text-[#64748B] text-xs mb-2">{prof.crm}</p>
                  <div className="flex items-center gap-3 text-xs">
                    <div className="flex items-center gap-1">
                      <Star className="w-3.5 h-3.5 text-[#F59E0B] fill-[#F59E0B]" />
                      <span className="text-[#1E2D3D] font-medium">{prof.avaliacao}</span>
                    </div>
                    <span className="text-[#64748B]">{prof.atendimentos.toLocaleString("pt-BR")} consultas</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 mb-4">
                {prof.presencial && (
                  <span className="flex items-center gap-1 px-3 py-1.5 bg-[#1A3A5C]/10 text-[#1A3A5C] text-xs rounded-full font-medium">
                    <MapPin className="w-3 h-3" />
                    Presencial
                  </span>
                )}
                {prof.online && (
                  <span className="flex items-center gap-1 px-3 py-1.5 bg-[#00A650]/10 text-[#00A650] text-xs rounded-full font-medium">
                    <Video className="w-3 h-3" />
                    Teleconsulta
                  </span>
                )}
              </div>

              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => navigate(`/app/chat/${prof.id}`)}
                  className="h-12 bg-white border-2 border-[#1A3A5C] hover:bg-[#1A3A5C]/5 active:scale-[0.98] text-[#1A3A5C] rounded-xl transition-all flex items-center justify-center gap-2 font-medium text-sm"
                >
                  Mensagem
                </button>
                <button
                  onClick={() => navigate(`/videochamada/${prof.id}`)}
                  className="h-12 bg-[#1A3A5C] hover:bg-[#0F2640] active:scale-[0.98] text-white rounded-xl transition-all flex items-center justify-center gap-2 shadow-md shadow-[#1A3A5C]/20 font-medium text-sm"
                >
                  <Video className="w-4 h-4" />
                  Consultar
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
