import { useNavigate } from "react-router";
import { ArrowLeft } from "lucide-react";

export function TermosScreen() {
  const navigate = useNavigate();

  return (
    <div className="h-full bg-[#F5F7FA]">
      <div className="bg-white px-6 py-4 flex items-center gap-4 border-b border-gray-200 sticky top-0 z-10">
        <button
          onClick={() => navigate("/app/privacidade")}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-[#1E2D3D]" />
        </button>
        <h1 className="text-[#1E2D3D] text-xl">Termos de Uso</h1>
      </div>

      <div className="px-6 py-8 max-w-2xl">
        <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm space-y-6">
          <div>
            <p className="text-[#64748B] text-sm mb-4">Última atualização: 29 de Abril, 2026</p>
            <h2 className="text-[#1E2D3D] text-lg mb-3">1. Aceitação dos Termos</h2>
            <p className="text-[#64748B] leading-relaxed">
              Ao acessar e usar a plataforma MindCare, você concorda em cumprir e estar vinculado
              aos seguintes termos e condições de uso. Se você não concordar com qualquer parte
              destes termos, não deverá usar nossos serviços.
            </p>
          </div>

          <div>
            <h2 className="text-[#1E2D3D] text-lg mb-3">2. Descrição do Serviço</h2>
            <p className="text-[#64748B] leading-relaxed">
              MindCare é uma plataforma digital que conecta pacientes a profissionais de saúde
              mental licenciados. Oferecemos serviços de consultas online e presenciais, chat em
              tempo real, agendamento de consultas e ferramentas de autoavaliação emocional.
            </p>
          </div>

          <div>
            <h2 className="text-[#1E2D3D] text-lg mb-3">3. Privacidade e Confidencialidade</h2>
            <p className="text-[#64748B] leading-relaxed">
              Todas as informações compartilhadas através da plataforma são tratadas com estrito
              sigilo profissional. Os profissionais de saúde mental seguem os códigos de ética
              aplicáveis e as leis de proteção de dados (LGPD).
            </p>
          </div>

          <div>
            <h2 className="text-[#1E2D3D] text-lg mb-3">4. Responsabilidades do Usuário</h2>
            <p className="text-[#64748B] leading-relaxed mb-3">
              Você concorda em:
            </p>
            <ul className="list-disc pl-6 text-[#64748B] space-y-2">
              <li>Fornecer informações precisas e atualizadas</li>
              <li>Manter a confidencialidade de suas credenciais de login</li>
              <li>Não compartilhar sua conta com terceiros</li>
              <li>Utilizar a plataforma apenas para fins legítimos</li>
              <li>Respeitar os profissionais e outros usuários</li>
            </ul>
          </div>

          <div>
            <h2 className="text-[#1E2D3D] text-lg mb-3">5. Limitações de Responsabilidade</h2>
            <p className="text-[#64748B] leading-relaxed">
              A plataforma MindCare não se responsabiliza por emergências médicas ou situações de
              crise. Em casos de emergência, procure imediatamente o serviço de emergência local
              (SAMU 192 ou Polícia 190).
            </p>
          </div>

          <div>
            <h2 className="text-[#1E2D3D] text-lg mb-3">6. Modificações dos Termos</h2>
            <p className="text-[#64748B] leading-relaxed">
              Reservamos o direito de modificar estes termos a qualquer momento. Notificaremos os
              usuários sobre mudanças significativas através da plataforma ou por e-mail.
            </p>
          </div>

          <div>
            <h2 className="text-[#1E2D3D] text-lg mb-3">7. Contato</h2>
            <p className="text-[#64748B] leading-relaxed">
              Para dúvidas sobre estes termos, entre em contato conosco em:{" "}
              <a href="mailto:legal@mindcare.com.br" className="text-[#2E6DA4] hover:underline">
                legal@mindcare.com.br
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
