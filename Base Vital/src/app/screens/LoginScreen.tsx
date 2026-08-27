import { useNavigate } from "react-router";
import { Mail, Lock, Chrome } from "lucide-react";
import { useState } from "react";
import { BaseVitalLogo } from "@/app/components/BaseVitalLogo";

export function LoginScreen() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    navigate("/app");
  };

  return (
    <div className="flex flex-col h-full bg-[#F5F7FA] px-6">
      <div className="flex-1 flex flex-col justify-center py-12">
        <div className="flex flex-col items-center mb-12">
          <BaseVitalLogo size={80} className="mb-4" style={{ filter: "drop-shadow(0 4px 12px rgba(15,61,117,0.30))" }} />
          <h1 className="text-[#1E2D3D] text-2xl font-semibold">Bem-vindo ao Base Vital</h1>
          <p className="text-[#64748B] text-sm mt-2 text-center">Acesse seus agendamentos e prontuários</p>
        </div>

        <div className="space-y-4">
          <div className="space-y-2">
            <label className="text-[#1E2D3D] text-sm pl-1 font-medium">CPF ou Email</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#64748B]" />
              <input
                type="text"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="000.000.000-00 ou email"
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
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full h-14 pl-12 pr-4 bg-white border border-gray-200 rounded-xl text-[#1E2D3D] placeholder:text-[#64748B] focus:outline-none focus:ring-2 focus:ring-[#2E6DA4] focus:border-transparent transition-all"
              />
            </div>
          </div>

          <button className="text-[#2E6DA4] text-sm ml-auto block hover:underline">
            Esqueceu sua senha?
          </button>

          <button
            onClick={handleLogin}
            className="w-full h-14 bg-[#1A3A5C] hover:bg-[#0F2640] active:scale-[0.98] text-white rounded-xl transition-all shadow-lg shadow-[#1A3A5C]/20 font-medium"
          >
            Entrar
          </button>

          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-200"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-[#F5F7FA] text-[#64748B]">ou continue com</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button className="h-14 flex items-center justify-center gap-2 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 active:scale-[0.98] transition-all">
              <Chrome className="w-5 h-5 text-[#1E2D3D]" />
              <span className="text-[#1E2D3D] text-sm">Google</span>
            </button>
            <button className="h-14 flex items-center justify-center gap-2 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 active:scale-[0.98] transition-all">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="#1E2D3D">
                <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/>
              </svg>
              <span className="text-[#1E2D3D] text-sm">Apple</span>
            </button>
          </div>
        </div>
      </div>

      <div className="py-8 text-center">
        <p className="text-[#64748B]">
          Não tem uma conta?{" "}
          <button
            onClick={() => navigate("/cadastro")}
            className="text-[#2E6DA4] hover:underline font-medium"
          >
            Cadastre-se
          </button>
        </p>
      </div>
    </div>
  );
}
