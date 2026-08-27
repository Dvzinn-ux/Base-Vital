import { useNavigate } from "react-router";
import { ArrowLeft } from "lucide-react";

export function PoliticaScreen() {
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
        <h1 className="text-[#1E2D3D] text-xl">Política de Privacidade</h1>
      </div>

      <div className="px-6 py-8 max-w-2xl">
        <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm space-y-6">
          <div>
            <p className="text-[#64748B] text-sm mb-4">Última atualização: 29 de Abril, 2026</p>
            <h2 className="text-[#1E2D3D] text-lg mb-3">1. Informações que Coletamos</h2>
            <p className="text-[#64748B] leading-relaxed mb-3">
              Coletamos diferentes tipos de informações para fornecer e melhorar nossos serviços:
            </p>
            <ul className="list-disc pl-6 text-[#64748B] space-y-2">
              <li>Informações de cadastro (nome, email, telefone, CPF)</li>
              <li>Dados de saúde mental e autoavaliações emocionais</li>
              <li>Histórico de consultas e conversas com profissionais</li>
              <li>Informações de uso da plataforma</li>
              <li>Dados técnicos (endereço IP, tipo de dispositivo)</li>
            </ul>
          </div>

          <div>
            <h2 className="text-[#1E2D3D] text-lg mb-3">2. Como Usamos Suas Informações</h2>
            <p className="text-[#64748B] leading-relaxed mb-3">
              Utilizamos suas informações para:
            </p>
            <ul className="list-disc pl-6 text-[#64748B] space-y-2">
              <li>Conectá-lo com profissionais de saúde mental qualificados</li>
              <li>Facilitar agendamentos e comunicação</li>
              <li>Personalizar recomendações e sugestões</li>
              <li>Melhorar nossos serviços e experiência do usuário</li>
              <li>Enviar notificações sobre consultas e atualizações</li>
              <li>Cumprir obrigações legais e regulatórias</li>
            </ul>
          </div>

          <div>
            <h2 className="text-[#1E2D3D] text-lg mb-3">3. Compartilhamento de Dados</h2>
            <p className="text-[#64748B] leading-relaxed">
              Compartilhamos suas informações apenas com:
            </p>
            <ul className="list-disc pl-6 text-[#64748B] space-y-2 mt-3">
              <li>Profissionais de saúde mental com quem você agenda consultas</li>
              <li>Prestadores de serviços terceirizados essenciais (hospedagem, pagamentos)</li>
              <li>Autoridades legais quando exigido por lei</li>
            </ul>
            <p className="text-[#64748B] leading-relaxed mt-3">
              Nunca vendemos suas informações pessoais ou de saúde a terceiros.
            </p>
          </div>

          <div>
            <h2 className="text-[#1E2D3D] text-lg mb-3">4. Segurança dos Dados</h2>
            <p className="text-[#64748B] leading-relaxed">
              Implementamos medidas de segurança robustas para proteger suas informações, incluindo:
              criptografia de ponta a ponta, armazenamento seguro em servidores certificados,
              controles de acesso rigorosos e auditorias regulares de segurança.
            </p>
          </div>

          <div>
            <h2 className="text-[#1E2D3D] text-lg mb-3">5. Seus Direitos (LGPD)</h2>
            <p className="text-[#64748B] leading-relaxed mb-3">
              De acordo com a Lei Geral de Proteção de Dados, você tem direito a:
            </p>
            <ul className="list-disc pl-6 text-[#64748B] space-y-2">
              <li>Acessar e revisar suas informações pessoais</li>
              <li>Solicitar correção de dados incorretos</li>
              <li>Solicitar exclusão de seus dados</li>
              <li>Revogar consentimento para processamento de dados</li>
              <li>Exportar seus dados em formato legível</li>
              <li>Opor-se ao processamento de dados em certas situações</li>
            </ul>
          </div>

          <div>
            <h2 className="text-[#1E2D3D] text-lg mb-3">6. Cookies e Tecnologias Similares</h2>
            <p className="text-[#64748B] leading-relaxed">
              Utilizamos cookies e tecnologias similares para melhorar sua experiência, analisar uso
              da plataforma e personalizar conteúdo. Você pode gerenciar preferências de cookies nas
              configurações do aplicativo.
            </p>
          </div>

          <div>
            <h2 className="text-[#1E2D3D] text-lg mb-3">7. Retenção de Dados</h2>
            <p className="text-[#64748B] leading-relaxed">
              Mantemos suas informações pelo tempo necessário para fornecer nossos serviços e cumprir
              obrigações legais. Dados de saúde são mantidos conforme exigências do Conselho Federal
              de Psicologia.
            </p>
          </div>

          <div>
            <h2 className="text-[#1E2D3D] text-lg mb-3">8. Contato - Encarregado de Dados</h2>
            <p className="text-[#64748B] leading-relaxed">
              Para exercer seus direitos ou esclarecer dúvidas sobre privacidade, entre em contato
              com nosso Encarregado de Proteção de Dados:{" "}
              <a href="mailto:privacidade@mindcare.com.br" className="text-[#2E6DA4] hover:underline">
                privacidade@mindcare.com.br
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
