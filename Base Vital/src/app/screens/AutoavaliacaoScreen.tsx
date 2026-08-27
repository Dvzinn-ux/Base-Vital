import { useState } from "react";
import { useNavigate } from "react-router";
import { ArrowLeft, Thermometer, Activity } from "lucide-react";

export function AutoavaliacaoScreen() {
  const navigate = useNavigate();
  const [sintomaPrincipal, setSintomaPrincipal] = useState<string>("");
  const [intensidade, setIntensidade] = useState<number>(3);
  const [febre, setFebre] = useState<boolean | null>(null);
  const [showSugestao, setShowSugestao] = useState(false);

  const sintomas = [
    { id: "dor", emoji: "😣", label: "Dor", color: "#DC2626" },
    { id: "cansaco", emoji: "😴", label: "Cansaço", color: "#64748B" },
    { id: "nausea", emoji: "🤢", label: "Náusea", color: "#F59E0B" },
    { id: "tosse", emoji: "😷", label: "Tosse", color: "#2E6DA4" },
  ];

  const handleConcluir = () => {
    setShowSugestao(true);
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
          <h1 className="text-[#1E2D3D] text-xl font-semibold">Triagem de Sintomas</h1>
          <p className="text-[#64748B] text-xs">Avaliação pré-consulta</p>
        </div>
      </div>

      <div className="px-6 py-6 space-y-8">
        {!showSugestao ? (
          <>
            <div>
              <h2 className="text-[#1E2D3D] font-semibold mb-1">Qual é o sintoma principal?</h2>
              <p className="text-[#64748B] text-sm mb-5">Selecione o que melhor descreve seu desconforto</p>

              <div className="grid grid-cols-4 gap-3">
                {sintomas.map((s) => (
                  <button
                    key={s.id}
                    onClick={() => setSintomaPrincipal(s.id)}
                    className={`flex flex-col items-center gap-2 p-4 rounded-2xl border-2 transition-all ${
                      sintomaPrincipal === s.id
                        ? "border-[#1A3A5C] bg-[#1A3A5C]/5 scale-105"
                        : "border-gray-200 bg-white hover:border-gray-300"
                    }`}
                  >
                    <span className="text-4xl">{s.emoji}</span>
                    <span className="text-xs text-[#1E2D3D] font-medium">{s.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center gap-2 mb-1">
                <Activity className="w-5 h-5 text-[#2E6DA4]" />
                <h2 className="text-[#1E2D3D] font-semibold">Intensidade dos sintomas</h2>
              </div>
              <p className="text-[#64748B] text-sm mb-5">De 1 (leve) a 7 (muito grave)</p>

              <div className="space-y-4">
                <div className="flex justify-between px-1">
                  {[1, 2, 3, 4, 5, 6, 7].map((nivel) => (
                    <button
                      key={nivel}
                      onClick={() => setIntensidade(nivel)}
                      className={`w-10 h-10 rounded-full border-2 transition-all font-medium text-sm ${
                        intensidade === nivel
                          ? "border-[#1A3A5C] bg-[#1A3A5C] text-white scale-110"
                          : "border-gray-300 text-[#64748B] hover:border-[#1A3A5C] bg-white"
                      }`}
                    >
                      {nivel}
                    </button>
                  ))}
                </div>
                <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-[#00A650] via-[#F59E0B] to-[#DC2626] transition-all duration-300 rounded-full"
                    style={{ width: `${(intensidade / 7) * 100}%` }}
                  />
                </div>
                <div className="flex justify-between text-xs text-[#64748B]">
                  <span>Leve</span>
                  <span>Moderado</span>
                  <span>Grave</span>
                </div>
              </div>
            </div>

            <div>
              <div className="flex items-center gap-2 mb-1">
                <Thermometer className="w-5 h-5 text-[#DC2626]" />
                <h2 className="text-[#1E2D3D] font-semibold">Febre ou temperatura elevada?</h2>
              </div>
              <p className="text-[#64748B] text-sm mb-5">Acima de 37,5°C nos últimos 2 dias</p>

              <div className="grid grid-cols-2 gap-4">
                <button
                  onClick={() => setFebre(true)}
                  className={`h-16 rounded-xl border-2 transition-all font-medium ${
                    febre === true
                      ? "border-[#1A3A5C] bg-[#1A3A5C]/5 scale-105"
                      : "border-gray-200 bg-white hover:border-gray-300"
                  }`}
                >
                  <span className="text-[#1E2D3D]">Sim, tenho febre</span>
                </button>
                <button
                  onClick={() => setFebre(false)}
                  className={`h-16 rounded-xl border-2 transition-all font-medium ${
                    febre === false
                      ? "border-[#1A3A5C] bg-[#1A3A5C]/5 scale-105"
                      : "border-gray-200 bg-white hover:border-gray-300"
                  }`}
                >
                  <span className="text-[#1E2D3D]">Não, sem febre</span>
                </button>
              </div>
            </div>

            <button
              onClick={handleConcluir}
              disabled={!sintomaPrincipal || febre === null}
              className="w-full h-14 bg-[#1A3A5C] hover:bg-[#0F2640] active:scale-[0.98] text-white rounded-xl transition-all shadow-lg shadow-[#1A3A5C]/20 disabled:opacity-50 disabled:cursor-not-allowed font-medium"
            >
              Concluir Triagem
            </button>
          </>
        ) : (
          <div className="space-y-6">
            <div className="bg-gradient-to-br from-[#00A650] to-[#2E6DA4] p-6 rounded-2xl text-white text-center">
              <div className="text-5xl mb-4">✓</div>
              <h2 className="text-xl font-semibold mb-2">Triagem Concluída!</h2>
              <p className="text-white/80 text-sm">Identificamos o médico ideal para seu caso</p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
              <div className="flex items-center gap-2 mb-1">
                <div className="w-2 h-2 rounded-full bg-[#00A650]" />
                <span className="text-[#00A650] text-xs font-semibold uppercase tracking-wide">Recomendação</span>
              </div>
              <h3 className="text-[#1E2D3D] font-semibold text-lg mb-4">Médico Sugerido</h3>

              <div className="flex items-center gap-4 mb-5">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#1A3A5C] to-[#2E6DA4] flex items-center justify-center text-white font-semibold text-xl">
                  JS
                </div>
                <div>
                  <h4 className="text-[#1E2D3D] font-semibold">Dr. João Silva</h4>
                  <p className="text-[#2E6DA4] text-sm font-medium">Clínica Geral</p>
                  <p className="text-[#64748B] text-xs">CRM/SP 45.231</p>
                </div>
              </div>

              <p className="text-[#64748B] text-sm mb-6 leading-relaxed">
                Com base nos seus sintomas, indicamos uma consulta com Clínica Geral para avaliação completa e encaminhamento se necessário.
              </p>

              <button
                onClick={() => navigate("/app/agendamento")}
                className="w-full h-14 bg-[#1A3A5C] hover:bg-[#0F2640] active:scale-[0.98] text-white rounded-xl transition-all shadow-lg shadow-[#1A3A5C]/20 font-medium"
              >
                Agendar Consulta
              </button>
            </div>

            <button
              onClick={() => navigate("/app")}
              className="w-full h-14 bg-white border border-gray-200 hover:bg-gray-50 active:scale-[0.98] text-[#1E2D3D] rounded-xl transition-all font-medium"
            >
              Voltar ao Início
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
