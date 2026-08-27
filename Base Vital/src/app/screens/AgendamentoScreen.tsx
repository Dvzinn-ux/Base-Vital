import { useState } from "react";
import { useNavigate } from "react-router";
import { ArrowLeft, Monitor, MapPin, ChevronLeft, ChevronRight, Clock, Check } from "lucide-react";

export function AgendamentoScreen() {
  const navigate = useNavigate();
  const [tipoAtendimento, setTipoAtendimento] = useState<"online" | "presencial">("presencial");
  const [especialidade, setEspecialidade] = useState("clinica-geral");
  const [dataSelecionada, setDataSelecionada] = useState<number | null>(null);
  const [horarioSelecionado, setHorarioSelecionado] = useState<string | null>(null);
  const [mesAtual, setMesAtual] = useState(3);
  const [showConfirmacao, setShowConfirmacao] = useState(false);

  const diasSemana = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];
  const meses = ["Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho", "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"];

  const getDiasDoMes = () => {
    const primeiroDia = new Date(2026, mesAtual, 1).getDay();
    const diasNoMes = new Date(2026, mesAtual + 1, 0).getDate();
    const dias = [];

    for (let i = 0; i < primeiroDia; i++) {
      dias.push(null);
    }

    for (let dia = 1; dia <= diasNoMes; dia++) {
      dias.push(dia);
    }

    return dias;
  };

  const horariosDisponiveis = [
    "07:00", "07:30", "08:00", "08:30", "09:00", "09:30",
    "10:00", "10:30", "11:00", "13:00", "13:30", "14:00"
  ];

  const handleConfirmar = () => {
    setShowConfirmacao(true);
    setTimeout(() => {
      navigate("/app/profissionais");
    }, 2500);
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
        <h1 className="text-[#1E2D3D] text-xl font-semibold">Agendar Consulta</h1>
      </div>

      {showConfirmacao && (
        <div className="fixed top-20 left-0 right-0 z-50 animate-fade-in px-6">
          <div className="bg-[#00A650] text-white px-6 py-4 rounded-2xl shadow-xl flex items-center gap-3">
            <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
              <Check className="w-5 h-5" />
            </div>
            <p className="font-medium">Consulta agendada com sucesso!</p>
          </div>
        </div>
      )}

      <div className="px-6 py-6 space-y-7">
        <div>
          <h2 className="text-[#1E2D3D] text-base font-semibold mb-3">Tipo de Atendimento</h2>
          <div className="grid grid-cols-2 gap-4">
            <button
              onClick={() => setTipoAtendimento("presencial")}
              className={`h-24 rounded-2xl border-2 transition-all flex flex-col items-center justify-center gap-2 ${
                tipoAtendimento === "presencial"
                  ? "border-[#1A3A5C] bg-[#1A3A5C]/5"
                  : "border-gray-200 hover:border-gray-300"
              }`}
            >
              <MapPin className={`w-6 h-6 ${tipoAtendimento === "presencial" ? "text-[#1A3A5C]" : "text-[#64748B]"}`} />
              <span className="text-[#1E2D3D] text-sm font-medium">Presencial</span>
              <span className="text-[#64748B] text-xs">UBS / Hospital</span>
            </button>
            <button
              onClick={() => setTipoAtendimento("online")}
              className={`h-24 rounded-2xl border-2 transition-all flex flex-col items-center justify-center gap-2 ${
                tipoAtendimento === "online"
                  ? "border-[#1A3A5C] bg-[#1A3A5C]/5"
                  : "border-gray-200 hover:border-gray-300"
              }`}
            >
              <Monitor className={`w-6 h-6 ${tipoAtendimento === "online" ? "text-[#1A3A5C]" : "text-[#64748B]"}`} />
              <span className="text-[#1E2D3D] text-sm font-medium">Teleconsulta</span>
              <span className="text-[#64748B] text-xs">Online</span>
            </button>
          </div>
        </div>

        <div>
          <h2 className="text-[#1E2D3D] text-base font-semibold mb-3">Especialidade Médica</h2>
          <div className="relative">
            <select
              value={especialidade}
              onChange={(e) => setEspecialidade(e.target.value)}
              className="w-full h-14 px-4 bg-white border border-gray-200 rounded-xl text-[#1E2D3D] focus:outline-none focus:ring-2 focus:ring-[#2E6DA4] focus:border-transparent transition-all appearance-none font-medium"
            >
              <option value="clinica-geral">Clínica Geral</option>
              <option value="cardiologia">Cardiologia</option>
              <option value="pediatria">Pediatria</option>
              <option value="ortopedia">Ortopedia</option>
              <option value="ginecologia">Ginecologia e Obstetrícia</option>
              <option value="neurologia">Neurologia</option>
              <option value="dermatologia">Dermatologia</option>
              <option value="oftalmologia">Oftalmologia</option>
              <option value="otorrino">Otorrinolaringologia</option>
              <option value="urologia">Urologia</option>
            </select>
            <ChevronRight className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#64748B] rotate-90 pointer-events-none" />
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-[#1E2D3D] text-base font-semibold">Selecione a Data</h2>
            <div className="flex items-center gap-1">
              <button
                onClick={() => setMesAtual(Math.max(0, mesAtual - 1))}
                disabled={mesAtual === 0}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors disabled:opacity-30"
              >
                <ChevronLeft className="w-5 h-5 text-[#1E2D3D]" />
              </button>
              <span className="text-[#1E2D3D] text-sm font-medium min-w-[110px] text-center">
                {meses[mesAtual]} 2026
              </span>
              <button
                onClick={() => setMesAtual(Math.min(11, mesAtual + 1))}
                disabled={mesAtual === 11}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors disabled:opacity-30"
              >
                <ChevronRight className="w-5 h-5 text-[#1E2D3D]" />
              </button>
            </div>
          </div>

          <div className="bg-white p-4 rounded-2xl border border-gray-200 shadow-sm">
            <div className="grid grid-cols-7 gap-1 mb-2">
              {diasSemana.map((dia) => (
                <div key={dia} className="text-center text-[#64748B] text-xs py-2 font-medium">
                  {dia}
                </div>
              ))}
            </div>

            <div className="grid grid-cols-7 gap-1">
              {getDiasDoMes().map((dia, index) => {
                if (dia === null) {
                  return <div key={`empty-${index}`} />;
                }

                const isDisponivel = mesAtual === 3 ? dia >= 29 : true;
                const isSelecionado = dataSelecionada === dia;

                return (
                  <button
                    key={dia}
                    onClick={() => {
                      if (isDisponivel) {
                        setDataSelecionada(dia);
                        setHorarioSelecionado(null);
                      }
                    }}
                    disabled={!isDisponivel}
                    className={`aspect-square rounded-xl text-sm transition-all ${
                      isSelecionado
                        ? "bg-[#1A3A5C] text-white scale-105 shadow-lg shadow-[#1A3A5C]/30"
                        : isDisponivel
                        ? "bg-gray-50 hover:bg-[#1A3A5C]/10 text-[#1E2D3D]"
                        : "text-[#64748B] opacity-40 cursor-not-allowed"
                    }`}
                  >
                    {dia}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {dataSelecionada && (
          <div className="animate-fade-in">
            <div className="flex items-center gap-2 mb-3">
              <Clock className="w-5 h-5 text-[#00A650]" />
              <h2 className="text-[#1E2D3D] text-base font-semibold">Horários Disponíveis</h2>
            </div>

            <div className="grid grid-cols-3 gap-3">
              {horariosDisponiveis.map((horario) => (
                <button
                  key={horario}
                  onClick={() => setHorarioSelecionado(horario)}
                  className={`h-14 rounded-xl border-2 transition-all font-medium ${
                    horarioSelecionado === horario
                      ? "border-[#1A3A5C] bg-[#1A3A5C] text-white shadow-lg shadow-[#1A3A5C]/30"
                      : "border-gray-200 bg-white hover:border-[#1A3A5C] text-[#1E2D3D]"
                  }`}
                >
                  {horario}
                </button>
              ))}
            </div>
          </div>
        )}

        <button
          onClick={handleConfirmar}
          disabled={!dataSelecionada || !horarioSelecionado}
          className="w-full h-14 bg-[#1A3A5C] hover:bg-[#0F2640] active:scale-[0.98] text-white rounded-xl transition-all shadow-lg shadow-[#1A3A5C]/20 disabled:opacity-50 disabled:cursor-not-allowed font-medium"
        >
          {horarioSelecionado
            ? `Confirmar para ${dataSelecionada}/${mesAtual + 1} às ${horarioSelecionado}`
            : "Selecione data e horário"}
        </button>
      </div>
    </div>
  );
}
