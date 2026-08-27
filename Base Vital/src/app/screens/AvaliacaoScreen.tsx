import { useState } from "react";
import { useNavigate, useParams } from "react-router";
import { ArrowLeft, Star } from "lucide-react";

export function AvaliacaoScreen() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [avaliacao, setAvaliacao] = useState(0);
  const [experiencia, setExperiencia] = useState("");
  const [atencioso, setAtencioso] = useState<boolean | null>(null);
  const [confortavel, setConfortavel] = useState<boolean | null>(null);
  const [comentarios, setComentarios] = useState("");

  const experiencias = [
    { id: "excelente", emoji: "😊", label: "Excelente" },
    { id: "bom", emoji: "🙂", label: "Bom" },
    { id: "regular", emoji: "😐", label: "Regular" },
    { id: "ruim", emoji: "😔", label: "Ruim" },
  ];

  const handleEnviar = () => {
    navigate("/app");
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
        <h1 className="text-[#1E2D3D] text-xl font-semibold">Avaliar Consulta</h1>
      </div>

      <div className="px-6 py-6 space-y-7">
        <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#1A3A5C] to-[#2E6DA4] flex items-center justify-center text-white font-bold text-xl">
              PS
            </div>
            <div>
              <h2 className="text-[#1E2D3D] font-semibold">Dr. Pedro Santos</h2>
              <p className="text-[#2E6DA4] text-sm font-medium">Clínica Geral</p>
              <p className="text-[#64748B] text-xs mt-0.5">15 de Junho, 2026</p>
            </div>
          </div>
        </div>

        <div>
          <h2 className="text-[#1E2D3D] font-semibold mb-4 text-center">Como foi sua consulta?</h2>
          <div className="flex justify-center gap-2 mb-6">
            {[1, 2, 3, 4, 5].map((estrela) => (
              <button
                key={estrela}
                onClick={() => setAvaliacao(estrela)}
                className="transition-all hover:scale-110 active:scale-95"
              >
                <Star
                  className={`w-10 h-10 ${
                    estrela <= avaliacao
                      ? "text-[#F59E0B] fill-[#F59E0B]"
                      : "text-gray-300"
                  }`}
                />
              </button>
            ))}
          </div>

          <div className="grid grid-cols-4 gap-3 mb-6">
            {experiencias.map((exp) => (
              <button
                key={exp.id}
                onClick={() => setExperiencia(exp.id)}
                className={`flex flex-col items-center gap-2 p-4 rounded-2xl border-2 transition-all ${
                  experiencia === exp.id
                    ? "border-[#1A3A5C] bg-[#1A3A5C]/5 scale-105"
                    : "border-gray-200 bg-white hover:border-gray-300"
                }`}
              >
                <span className="text-3xl">{exp.emoji}</span>
                <span className="text-xs text-[#1E2D3D] font-medium">{exp.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-5">
          <div>
            <h3 className="text-[#1E2D3D] font-semibold mb-3 text-sm">O médico foi atencioso?</h3>
            <div className="grid grid-cols-2 gap-4">
              <button
                onClick={() => setAtencioso(true)}
                className={`h-14 rounded-xl border-2 transition-all font-medium ${
                  atencioso === true
                    ? "border-[#1A3A5C] bg-[#1A3A5C]/5"
                    : "border-gray-200 bg-white hover:border-gray-300"
                }`}
              >
                <span className="text-[#1E2D3D]">Sim</span>
              </button>
              <button
                onClick={() => setAtencioso(false)}
                className={`h-14 rounded-xl border-2 transition-all font-medium ${
                  atencioso === false
                    ? "border-[#1A3A5C] bg-[#1A3A5C]/5"
                    : "border-gray-200 bg-white hover:border-gray-300"
                }`}
              >
                <span className="text-[#1E2D3D]">Não</span>
              </button>
            </div>
          </div>

          <div>
            <h3 className="text-[#1E2D3D] font-semibold mb-3 text-sm">Você se sentiu bem atendido?</h3>
            <div className="grid grid-cols-2 gap-4">
              <button
                onClick={() => setConfortavel(true)}
                className={`h-14 rounded-xl border-2 transition-all font-medium ${
                  confortavel === true
                    ? "border-[#1A3A5C] bg-[#1A3A5C]/5"
                    : "border-gray-200 bg-white hover:border-gray-300"
                }`}
              >
                <span className="text-[#1E2D3D]">Sim</span>
              </button>
              <button
                onClick={() => setConfortavel(false)}
                className={`h-14 rounded-xl border-2 transition-all font-medium ${
                  confortavel === false
                    ? "border-[#1A3A5C] bg-[#1A3A5C]/5"
                    : "border-gray-200 bg-white hover:border-gray-300"
                }`}
              >
                <span className="text-[#1E2D3D]">Não</span>
              </button>
            </div>
          </div>
        </div>

        <div>
          <h3 className="text-[#1E2D3D] font-semibold mb-3 text-sm">Comentários adicionais (opcional)</h3>
          <textarea
            value={comentarios}
            onChange={(e) => setComentarios(e.target.value)}
            placeholder="Compartilhe sua experiência com o atendimento..."
            rows={4}
            className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl text-[#1E2D3D] placeholder:text-[#64748B] focus:outline-none focus:ring-2 focus:ring-[#2E6DA4] focus:border-transparent transition-all resize-none"
          />
        </div>

        <button
          onClick={handleEnviar}
          disabled={avaliacao === 0 || !experiencia || atencioso === null || confortavel === null}
          className="w-full h-14 bg-[#1A3A5C] hover:bg-[#0F2640] active:scale-[0.98] text-white rounded-xl transition-all shadow-lg shadow-[#1A3A5C]/20 disabled:opacity-50 disabled:cursor-not-allowed font-medium"
        >
          Enviar Avaliação
        </button>
      </div>
    </div>
  );
}
