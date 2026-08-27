import { useNavigate } from "react-router";
import { ArrowLeft, User, Mail, Phone, Lock, CreditCard } from "lucide-react";
import { useState } from "react";

export function CadastroScreen() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    nome: "",
    cpf: "",
    email: "",
    telefone: "",
    senha: "",
    cartaoSus: "",
  });

  const handleSubmit = () => {
    navigate("/app");
  };

  return (
    <div className="flex flex-col h-full bg-[#F5F7FA]">
      <div className="bg-white px-6 py-4 flex items-center gap-4 border-b border-gray-200">
        <button
          onClick={() => navigate("/login")}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-[#1E2D3D]" />
        </button>
        <h1 className="text-[#1E2D3D] text-xl font-semibold">Criar Conta</h1>
      </div>

      <div className="flex-1 px-6 py-6 overflow-y-auto">
        <p className="text-[#64748B] text-sm mb-6">Cadastre-se com seus dados do SUS para acessar o agendamento digital</p>

        <div className="space-y-4">
          <div className="space-y-2">
            <label className="text-[#1E2D3D] text-sm pl-1 font-medium">Nome Completo</label>
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#64748B]" />
              <input
                type="text"
                value={formData.nome}
                onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
                placeholder="João da Silva Santos"
                className="w-full h-14 pl-12 pr-4 bg-white border border-gray-200 rounded-xl text-[#1E2D3D] placeholder:text-[#64748B] focus:outline-none focus:ring-2 focus:ring-[#2E6DA4] focus:border-transparent transition-all"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[#1E2D3D] text-sm pl-1 font-medium">CPF</label>
            <div className="relative">
              <CreditCard className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#64748B]" />
              <input
                type="text"
                value={formData.cpf}
                onChange={(e) => setFormData({ ...formData, cpf: e.target.value })}
                placeholder="000.000.000-00"
                className="w-full h-14 pl-12 pr-4 bg-white border border-gray-200 rounded-xl text-[#1E2D3D] placeholder:text-[#64748B] focus:outline-none focus:ring-2 focus:ring-[#2E6DA4] focus:border-transparent transition-all"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[#1E2D3D] text-sm pl-1 font-medium">Cartão SUS (CNS)</label>
            <div className="relative">
              <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="1" y="4" width="18" height="12" rx="2" stroke="#64748B" strokeWidth="1.5"/>
                <rect x="7" y="7" width="3" height="6" rx="0.75" fill="#64748B" opacity="0.4"/>
                <rect x="4" y="7" width="2" height="6" rx="0.75" fill="#64748B" opacity="0.4"/>
                <rect x="11" y="7" width="5" height="2" rx="0.75" fill="#64748B" opacity="0.4"/>
                <rect x="11" y="10" width="3" height="1.5" rx="0.75" fill="#64748B" opacity="0.4"/>
              </svg>
              <input
                type="text"
                value={formData.cartaoSus}
                onChange={(e) => setFormData({ ...formData, cartaoSus: e.target.value })}
                placeholder="000 0000 0000 0000"
                className="w-full h-14 pl-12 pr-4 bg-white border border-gray-200 rounded-xl text-[#1E2D3D] placeholder:text-[#64748B] focus:outline-none focus:ring-2 focus:ring-[#2E6DA4] focus:border-transparent transition-all"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[#1E2D3D] text-sm pl-1 font-medium">Email</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#64748B]" />
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="seu@email.com"
                className="w-full h-14 pl-12 pr-4 bg-white border border-gray-200 rounded-xl text-[#1E2D3D] placeholder:text-[#64748B] focus:outline-none focus:ring-2 focus:ring-[#2E6DA4] focus:border-transparent transition-all"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[#1E2D3D] text-sm pl-1 font-medium">Telefone</label>
            <div className="relative">
              <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#64748B]" />
              <input
                type="tel"
                value={formData.telefone}
                onChange={(e) => setFormData({ ...formData, telefone: e.target.value })}
                placeholder="(11) 99999-9999"
                className="w-full h-14 pl-12 pr-4 bg-white border border-gray-200 rounded-xl text-[#1E2D3D] placeholder:text-[#64748B] focus:outline-none focus:ring-2 focus:ring-[#2E6DA4] focus:border-transparent transition-all"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[#1E2D3D] text-sm pl-1 font-medium">Senha</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#64748B]" />
              <input
                type="password"
                value={formData.senha}
                onChange={(e) => setFormData({ ...formData, senha: e.target.value })}
                placeholder="Mínimo 8 caracteres"
                className="w-full h-14 pl-12 pr-4 bg-white border border-gray-200 rounded-xl text-[#1E2D3D] placeholder:text-[#64748B] focus:outline-none focus:ring-2 focus:ring-[#2E6DA4] focus:border-transparent transition-all"
              />
            </div>
          </div>

          <button
            onClick={handleSubmit}
            className="w-full h-14 bg-[#1A3A5C] hover:bg-[#0F2640] active:scale-[0.98] text-white rounded-xl transition-all shadow-lg shadow-[#1A3A5C]/20 mt-4 font-medium"
          >
            Criar Conta no Base Vital
          </button>

          <p className="text-[#64748B] text-xs text-center mt-4 leading-relaxed">
            Ao criar uma conta, você concorda com os{" "}
            <span className="text-[#2E6DA4] font-medium">Termos de Uso</span> e{" "}
            <span className="text-[#2E6DA4] font-medium">Política de Privacidade</span>
          </p>
        </div>
      </div>
    </div>
  );
}
