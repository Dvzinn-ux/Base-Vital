import { useState } from "react";
import { useNavigate } from "react-router";
import { ArrowLeft, Shield, Eye, Mail, Database, AlertTriangle, FileText, ChevronRight } from "lucide-react";

export function PrivacidadeScreen() {
  const navigate = useNavigate();
  const [configuracoes, setConfiguracoes] = useState({
    historicoVisivel: true,
    notificacoesEmail: true,
    compartilharDados: false,
  });
  const [showConfirmacaoExcluir, setShowConfirmacaoExcluir] = useState(false);

  const toggleConfig = (key: keyof typeof configuracoes) => {
    setConfiguracoes({ ...configuracoes, [key]: !configuracoes[key] });
  };

  return (
    <div className="h-full bg-[#F5F7FA]">
      <div className="bg-white px-6 py-4 flex items-center gap-4 border-b border-gray-200 sticky top-0 z-10">
        <button
          onClick={() => navigate("/app/perfil")}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-[#1E2D3D]" />
        </button>
        <h1 className="text-[#1E2D3D] text-xl">Privacidade e Segurança</h1>
      </div>

      <div className="px-6 py-8 space-y-6">
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
          <div className="px-5 py-4 border-b border-gray-100">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#2E6DA4]/10 rounded-xl flex items-center justify-center">
                <Shield className="w-5 h-5 text-[#2E6DA4]" />
              </div>
              <h2 className="text-[#1E2D3D]">Configurações de Privacidade</h2>
            </div>
          </div>

          <div className="divide-y divide-gray-100">
            <div className="px-5 py-4 flex items-center justify-between">
              <div className="flex items-center gap-3 flex-1">
                <Eye className="w-5 h-5 text-[#64748B]" />
                <div>
                  <h3 className="text-[#1E2D3D] text-sm">Histórico de humor visível</h3>
                  <p className="text-[#64748B] text-xs mt-0.5">
                    Psicólogos podem ver seu histórico
                  </p>
                </div>
              </div>
              <button
                onClick={() => toggleConfig("historicoVisivel")}
                className={`w-14 h-8 rounded-full transition-all ${
                  configuracoes.historicoVisivel ? "bg-[#2E6DA4]" : "bg-gray-300"
                }`}
              >
                <div
                  className={`w-6 h-6 bg-white rounded-full shadow-md transition-all ${
                    configuracoes.historicoVisivel ? "ml-7" : "ml-1"
                  }`}
                />
              </button>
            </div>

            <div className="px-5 py-4 flex items-center justify-between">
              <div className="flex items-center gap-3 flex-1">
                <Mail className="w-5 h-5 text-[#64748B]" />
                <div>
                  <h3 className="text-[#1E2D3D] text-sm">Notificações por email</h3>
                  <p className="text-[#64748B] text-xs mt-0.5">
                    Receber lembretes e atualizações
                  </p>
                </div>
              </div>
              <button
                onClick={() => toggleConfig("notificacoesEmail")}
                className={`w-14 h-8 rounded-full transition-all ${
                  configuracoes.notificacoesEmail ? "bg-[#2E6DA4]" : "bg-gray-300"
                }`}
              >
                <div
                  className={`w-6 h-6 bg-white rounded-full shadow-md transition-all ${
                    configuracoes.notificacoesEmail ? "ml-7" : "ml-1"
                  }`}
                />
              </button>
            </div>

            <div className="px-5 py-4 flex items-center justify-between">
              <div className="flex items-center gap-3 flex-1">
                <Database className="w-5 h-5 text-[#64748B]" />
                <div>
                  <h3 className="text-[#1E2D3D] text-sm">Dados para pesquisa</h3>
                  <p className="text-[#64748B] text-xs mt-0.5">
                    Compartilhar dados anônimos
                  </p>
                </div>
              </div>
              <button
                onClick={() => toggleConfig("compartilharDados")}
                className={`w-14 h-8 rounded-full transition-all ${
                  configuracoes.compartilharDados ? "bg-[#2E6DA4]" : "bg-gray-300"
                }`}
              >
                <div
                  className={`w-6 h-6 bg-white rounded-full shadow-md transition-all ${
                    configuracoes.compartilharDados ? "ml-7" : "ml-1"
                  }`}
                />
              </button>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
          <div className="px-5 py-4 border-b border-gray-100">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#2E6DA4]/10 rounded-xl flex items-center justify-center">
                <FileText className="w-5 h-5 text-[#2E6DA4]" />
              </div>
              <h2 className="text-[#1E2D3D]">Documentos Legais</h2>
            </div>
          </div>

          <div className="divide-y divide-gray-100">
            <button
              onClick={() => navigate("/app/termos")}
              className="w-full px-5 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
            >
              <span className="text-[#1E2D3D]">Termos de Uso</span>
              <ChevronRight className="w-5 h-5 text-[#64748B]" />
            </button>

            <button
              onClick={() => navigate("/app/politica")}
              className="w-full px-5 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
            >
              <span className="text-[#1E2D3D]">Política de Privacidade</span>
              <ChevronRight className="w-5 h-5 text-[#64748B]" />
            </button>
          </div>
        </div>

        <div className="bg-red-50 rounded-2xl border-2 border-red-200 overflow-hidden">
          <div className="px-5 py-4 border-b border-red-200">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-red-100 rounded-xl flex items-center justify-center">
                <AlertTriangle className="w-5 h-5 text-red-600" />
              </div>
              <h2 className="text-red-600">Zona de Perigo</h2>
            </div>
          </div>

          <div className="px-5 py-4">
            <h3 className="text-[#1E2D3D] mb-2">Excluir minha conta</h3>
            <p className="text-[#64748B] text-sm mb-4 leading-relaxed">
              Esta ação é permanente e irá apagar todos os seus dados, incluindo histórico de
              consultas, conversas e avaliações.
            </p>
            <button
              onClick={() => setShowConfirmacaoExcluir(true)}
              className="w-full h-12 bg-red-600 hover:bg-red-700 active:scale-[0.98] text-white rounded-xl transition-all"
            >
              Excluir Conta Permanentemente
            </button>
          </div>
        </div>
      </div>

      {showConfirmacaoExcluir && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-6">
          <div className="bg-white rounded-2xl p-6 max-w-sm w-full shadow-2xl animate-fade-in">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <AlertTriangle className="w-8 h-8 text-red-600" />
            </div>
            <h2 className="text-[#1E2D3D] text-xl text-center mb-2">Tem certeza?</h2>
            <p className="text-[#64748B] text-sm text-center mb-6 leading-relaxed">
              Esta ação não pode ser desfeita. Todos os seus dados serão permanentemente excluídos.
            </p>
            <div className="space-y-3">
              <button
                onClick={() => navigate("/login")}
                className="w-full h-12 bg-red-600 hover:bg-red-700 text-white rounded-xl transition-all"
              >
                Sim, Excluir Conta
              </button>
              <button
                onClick={() => setShowConfirmacaoExcluir(false)}
                className="w-full h-12 bg-gray-100 hover:bg-gray-200 text-[#1E2D3D] rounded-xl transition-all"
              >
                Cancelar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
