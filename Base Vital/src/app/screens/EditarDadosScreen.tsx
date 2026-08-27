import { useState } from "react";
import { useNavigate } from "react-router";
import { ArrowLeft, User, Mail, Phone, Briefcase, Check } from "lucide-react";

export function EditarDadosScreen() {
  const navigate = useNavigate();
  const [editando, setEditando] = useState<string | null>(null);
  const [showSucesso, setShowSucesso] = useState(false);

  const [dados, setDados] = useState({
    nome: "João Silva",
    email: "joao.silva@email.com",
    telefone: "(11) 99999-9999",
    cpf: "123.456.789-00",
    cargo: "Paciente",
  });

  const handleSalvar = () => {
    setEditando(null);
    setShowSucesso(true);
    setTimeout(() => {
      setShowSucesso(false);
      navigate("/app/perfil");
    }, 2000);
  };

  const campos = [
    { id: "nome", label: "Nome Completo", value: dados.nome, icon: User, key: "nome" },
    { id: "email", label: "Email", value: dados.email, icon: Mail, key: "email" },
    { id: "telefone", label: "Telefone", value: dados.telefone, icon: Phone, key: "telefone" },
    { id: "cpf", label: "CPF", value: dados.cpf, icon: User, key: "cpf" },
    { id: "cargo", label: "Cargo", value: dados.cargo, icon: Briefcase, key: "cargo" },
  ];

  return (
    <div className="h-full bg-[#F5F7FA]">
      <div className="bg-white px-6 py-4 flex items-center gap-4 border-b border-gray-200 sticky top-0 z-10">
        <button
          onClick={() => navigate("/app/perfil")}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-[#1E2D3D]" />
        </button>
        <h1 className="text-[#1E2D3D] text-xl">Editar Dados Pessoais</h1>
      </div>

      {showSucesso && (
        <div className="fixed top-20 left-0 right-0 z-50 animate-fade-in px-6">
          <div className="bg-[#00A650] text-white px-6 py-4 rounded-2xl shadow-xl flex items-center gap-3">
            <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
              <Check className="w-5 h-5" />
            </div>
            <p>Dados atualizados com sucesso!</p>
          </div>
        </div>
      )}

      <div className="px-6 py-8 space-y-4">
        {campos.map((campo) => {
          const Icon = campo.icon;
          const isEditando = editando === campo.id;

          return (
            <div
              key={campo.id}
              onClick={() => !isEditando && setEditando(campo.id)}
              className={`bg-white p-5 rounded-2xl border-2 transition-all cursor-pointer ${
                isEditando
                  ? "border-[#2E6DA4] shadow-lg shadow-[#2E6DA4]/10"
                  : "border-gray-200 hover:border-gray-300"
              }`}
            >
              <label className="text-[#64748B] text-sm mb-2 block">{campo.label}</label>
              <div className="flex items-center gap-3">
                <Icon className="w-5 h-5 text-[#64748B] flex-shrink-0" />
                {isEditando ? (
                  <input
                    type="text"
                    value={dados[campo.key as keyof typeof dados]}
                    onChange={(e) =>
                      setDados({ ...dados, [campo.key]: e.target.value })
                    }
                    autoFocus
                    className="flex-1 text-[#1E2D3D] bg-transparent focus:outline-none"
                  />
                ) : (
                  <span className="text-[#1E2D3D]">{campo.value}</span>
                )}
              </div>
            </div>
          );
        })}

        <button
          onClick={handleSalvar}
          className="w-full h-14 bg-[#2E6DA4] hover:bg-[#4A7DE5] active:scale-[0.98] text-white rounded-xl transition-all shadow-lg shadow-[#2E6DA4]/20 mt-8"
        >
          Salvar Alterações
        </button>
      </div>
    </div>
  );
}
