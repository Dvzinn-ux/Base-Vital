import { useState } from "react";
import { useNavigate } from "react-router";
import { ArrowLeft, Lock, Eye, EyeOff, Check, X } from "lucide-react";

export function AlterarSenhaScreen() {
  const navigate = useNavigate();
  const [senhaAtual, setSenhaAtual] = useState("");
  const [novaSenha, setNovaSenha] = useState("");
  const [confirmarSenha, setConfirmarSenha] = useState("");
  const [mostrarSenhaAtual, setMostrarSenhaAtual] = useState(false);
  const [mostrarNovaSenha, setMostrarNovaSenha] = useState(false);
  const [mostrarConfirmar, setMostrarConfirmar] = useState(false);
  const [erro, setErro] = useState("");
  const [showSucesso, setShowSucesso] = useState(false);

  const requisitos = [
    { id: "length", label: "Mínimo 8 caracteres", valido: novaSenha.length >= 8 },
    { id: "uppercase", label: "Uma letra maiúscula", valido: /[A-Z]/.test(novaSenha) },
    { id: "number", label: "Um número", valido: /[0-9]/.test(novaSenha) },
    { id: "match", label: "Senhas coincidem", valido: novaSenha === confirmarSenha && novaSenha !== "" },
  ];

  const handleSalvar = () => {
    if (!senhaAtual) {
      setErro("Digite sua senha atual");
      return;
    }

    if (novaSenha !== confirmarSenha) {
      setErro("As senhas não coincidem");
      return;
    }

    if (!requisitos.slice(0, 3).every((r) => r.valido)) {
      setErro("A senha não atende aos requisitos mínimos");
      return;
    }

    setErro("");
    setShowSucesso(true);
    setTimeout(() => {
      navigate("/app/perfil");
    }, 2000);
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
        <h1 className="text-[#1E2D3D] text-xl">Alterar Senha</h1>
      </div>

      {showSucesso && (
        <div className="fixed top-20 left-0 right-0 z-50 animate-fade-in px-6">
          <div className="bg-[#00A650] text-white px-6 py-4 rounded-2xl shadow-xl flex items-center gap-3">
            <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
              <Check className="w-5 h-5" />
            </div>
            <p>Senha alterada com sucesso!</p>
          </div>
        </div>
      )}

      <div className="px-6 py-8 space-y-6">
        <div className="space-y-2">
          <label className="text-[#1E2D3D] text-sm pl-1">Senha Atual</label>
          <div className="relative">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#64748B]" />
            <input
              type={mostrarSenhaAtual ? "text" : "password"}
              value={senhaAtual}
              onChange={(e) => setSenhaAtual(e.target.value)}
              placeholder="Digite sua senha atual"
              className="w-full h-14 pl-12 pr-12 bg-white border border-gray-200 rounded-xl text-[#1E2D3D] placeholder:text-[#64748B] focus:outline-none focus:ring-2 focus:ring-[#2E6DA4] focus:border-transparent transition-all"
            />
            <button
              onClick={() => setMostrarSenhaAtual(!mostrarSenhaAtual)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-[#64748B] hover:text-[#1E2D3D]"
            >
              {mostrarSenhaAtual ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
            </button>
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-[#1E2D3D] text-sm pl-1">Nova Senha</label>
          <div className="relative">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#64748B]" />
            <input
              type={mostrarNovaSenha ? "text" : "password"}
              value={novaSenha}
              onChange={(e) => setNovaSenha(e.target.value)}
              placeholder="Digite a nova senha"
              className="w-full h-14 pl-12 pr-12 bg-white border border-gray-200 rounded-xl text-[#1E2D3D] placeholder:text-[#64748B] focus:outline-none focus:ring-2 focus:ring-[#2E6DA4] focus:border-transparent transition-all"
            />
            <button
              onClick={() => setMostrarNovaSenha(!mostrarNovaSenha)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-[#64748B] hover:text-[#1E2D3D]"
            >
              {mostrarNovaSenha ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
            </button>
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-[#1E2D3D] text-sm pl-1">Confirmar Nova Senha</label>
          <div className="relative">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#64748B]" />
            <input
              type={mostrarConfirmar ? "text" : "password"}
              value={confirmarSenha}
              onChange={(e) => setConfirmarSenha(e.target.value)}
              placeholder="Digite a senha novamente"
              className={`w-full h-14 pl-12 pr-12 bg-white border-2 rounded-xl text-[#1E2D3D] placeholder:text-[#64748B] focus:outline-none transition-all ${
                confirmarSenha && novaSenha !== confirmarSenha
                  ? "border-red-500 focus:ring-2 focus:ring-red-500"
                  : "border-gray-200 focus:ring-2 focus:ring-[#2E6DA4]"
              }`}
            />
            <button
              onClick={() => setMostrarConfirmar(!mostrarConfirmar)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-[#64748B] hover:text-[#1E2D3D]"
            >
              {mostrarConfirmar ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {erro && (
          <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-xl flex items-center gap-2">
            <X className="w-5 h-5" />
            <p className="text-sm">{erro}</p>
          </div>
        )}

        <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm">
          <h3 className="text-[#1E2D3D] mb-4">Requisitos da Senha</h3>
          <div className="space-y-3">
            {requisitos.map((req) => (
              <div key={req.id} className="flex items-center gap-3">
                <div
                  className={`w-5 h-5 rounded-full flex items-center justify-center transition-all ${
                    req.valido ? "bg-[#00A650]" : "bg-gray-200"
                  }`}
                >
                  {req.valido && <Check className="w-3 h-3 text-white" />}
                </div>
                <span
                  className={`text-sm transition-colors ${
                    req.valido ? "text-[#00A650]" : "text-[#64748B]"
                  }`}
                >
                  {req.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        <button
          onClick={handleSalvar}
          disabled={!requisitos.every((r) => r.valido) || !senhaAtual}
          className="w-full h-14 bg-[#2E6DA4] hover:bg-[#4A7DE5] active:scale-[0.98] text-white rounded-xl transition-all shadow-lg shadow-[#2E6DA4]/20 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Salvar Nova Senha
        </button>
      </div>
    </div>
  );
}
