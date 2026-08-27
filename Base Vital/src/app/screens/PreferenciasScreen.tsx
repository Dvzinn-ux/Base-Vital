import { useState } from "react";
import { useNavigate } from "react-router";
import { ArrowLeft, Moon, Sun, Bell, Type, Globe } from "lucide-react";

export function PreferenciasScreen() {
  const navigate = useNavigate();
  const [tema, setTema] = useState<"claro" | "escuro">("claro");
  const [notificacoes, setNotificacoes] = useState(true);
  const [tamanhoTexto, setTamanhoTexto] = useState("medio");
  const [idioma, setIdioma] = useState("pt-BR");

  return (
    <div className="h-full bg-[#F5F7FA]">
      <div className="bg-white px-6 py-4 flex items-center gap-4 border-b border-gray-200 sticky top-0 z-10">
        <button
          onClick={() => navigate("/app/perfil")}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-[#1E2D3D]" />
        </button>
        <h1 className="text-[#1E2D3D] text-xl">Preferências</h1>
      </div>

      <div className="px-6 py-8 space-y-6">
        <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-12 bg-[#2E6DA4]/10 rounded-xl flex items-center justify-center">
              {tema === "claro" ? (
                <Sun className="w-6 h-6 text-[#2E6DA4]" />
              ) : (
                <Moon className="w-6 h-6 text-[#2E6DA4]" />
              )}
            </div>
            <div>
              <h3 className="text-[#1E2D3D]">Tema do App</h3>
              <p className="text-[#64748B] text-sm">Escolha entre claro ou escuro</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => setTema("claro")}
              className={`h-16 rounded-xl border-2 transition-all flex items-center justify-center gap-2 ${
                tema === "claro"
                  ? "border-[#2E6DA4] bg-[#2E6DA4]/5"
                  : "border-gray-200 hover:border-gray-300"
              }`}
            >
              <Sun className="w-5 h-5 text-[#1E2D3D]" />
              <span className="text-[#1E2D3D]">Claro</span>
            </button>
            <button
              onClick={() => setTema("escuro")}
              className={`h-16 rounded-xl border-2 transition-all flex items-center justify-center gap-2 ${
                tema === "escuro"
                  ? "border-[#2E6DA4] bg-[#2E6DA4]/5"
                  : "border-gray-200 hover:border-gray-300"
              }`}
            >
              <Moon className="w-5 h-5 text-[#1E2D3D]" />
              <span className="text-[#1E2D3D]">Escuro</span>
            </button>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-[#2E6DA4]/10 rounded-xl flex items-center justify-center">
                <Bell className="w-6 h-6 text-[#2E6DA4]" />
              </div>
              <div>
                <h3 className="text-[#1E2D3D]">Notificações</h3>
                <p className="text-[#64748B] text-sm">Receber alertas do app</p>
              </div>
            </div>
            <button
              onClick={() => setNotificacoes(!notificacoes)}
              className={`w-14 h-8 rounded-full transition-all ${
                notificacoes ? "bg-[#2E6DA4]" : "bg-gray-300"
              }`}
            >
              <div
                className={`w-6 h-6 bg-white rounded-full shadow-md transition-all ${
                  notificacoes ? "ml-7" : "ml-1"
                }`}
              />
            </button>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-12 bg-[#2E6DA4]/10 rounded-xl flex items-center justify-center">
              <Type className="w-6 h-6 text-[#2E6DA4]" />
            </div>
            <div>
              <h3 className="text-[#1E2D3D]">Tamanho do Texto</h3>
              <p className="text-[#64748B] text-sm">Ajuste a legibilidade</p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            {[
              { id: "pequeno", label: "Pequeno" },
              { id: "medio", label: "Médio" },
              { id: "grande", label: "Grande" },
            ].map((tamanho) => (
              <button
                key={tamanho.id}
                onClick={() => setTamanhoTexto(tamanho.id)}
                className={`h-14 rounded-xl border-2 transition-all ${
                  tamanhoTexto === tamanho.id
                    ? "border-[#2E6DA4] bg-[#2E6DA4]/5"
                    : "border-gray-200 hover:border-gray-300"
                }`}
              >
                <span className="text-[#1E2D3D] text-sm">{tamanho.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-12 bg-[#2E6DA4]/10 rounded-xl flex items-center justify-center">
              <Globe className="w-6 h-6 text-[#2E6DA4]" />
            </div>
            <div>
              <h3 className="text-[#1E2D3D]">Idioma</h3>
              <p className="text-[#64748B] text-sm">Selecione o idioma do app</p>
            </div>
          </div>

          <select
            value={idioma}
            onChange={(e) => setIdioma(e.target.value)}
            className="w-full h-14 px-4 bg-white border-2 border-gray-200 rounded-xl text-[#1E2D3D] focus:outline-none focus:border-[#2E6DA4] transition-all appearance-none"
          >
            <option value="pt-BR">Português (Brasil)</option>
            <option value="en">English</option>
            <option value="es">Español</option>
          </select>
        </div>
      </div>
    </div>
  );
}
