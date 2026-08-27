import { createBrowserRouter } from "react-router";
import { SplashScreen } from "./screens/SplashScreen";
import { LoginScreen } from "./screens/LoginScreen";
import { CadastroScreen } from "./screens/CadastroScreen";
import { HomeScreen } from "./screens/HomeScreen";
import { AutoavaliacaoScreen } from "./screens/AutoavaliacaoScreen";
import { AgendamentoScreen } from "./screens/AgendamentoScreen";
import { ProfissionaisScreen } from "./screens/ProfissionaisScreen";
import { ChatScreen } from "./screens/ChatScreen";
import { AvaliacaoScreen } from "./screens/AvaliacaoScreen";
import { PerfilScreen } from "./screens/PerfilScreen";
import { PreferenciasScreen } from "./screens/PreferenciasScreen";
import { HistoricoScreen } from "./screens/HistoricoScreen";
import { NotificacoesScreen } from "./screens/NotificacoesScreen";
import { EditarDadosScreen } from "./screens/EditarDadosScreen";
import { AlterarSenhaScreen } from "./screens/AlterarSenhaScreen";
import { PrivacidadeScreen } from "./screens/PrivacidadeScreen";
import { VideoChamadaScreen } from "./screens/VideoChamadaScreen";
import { TermosScreen } from "./screens/TermosScreen";
import { PoliticaScreen } from "./screens/PoliticaScreen";
import { MainLayout } from "./components/MainLayout";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <SplashScreen />,
  },
  {
    path: "/login",
    element: <LoginScreen />,
  },
  {
    path: "/cadastro",
    element: <CadastroScreen />,
  },
  {
    path: "/app",
    element: <MainLayout />,
    children: [
      { index: true, element: <HomeScreen /> },
      { path: "autoavaliacao", element: <AutoavaliacaoScreen /> },
      { path: "agendamento", element: <AgendamentoScreen /> },
      { path: "profissionais", element: <ProfissionaisScreen /> },
      { path: "chat/:id", element: <ChatScreen /> },
      { path: "avaliacao/:id", element: <AvaliacaoScreen /> },
      { path: "perfil", element: <PerfilScreen /> },
      { path: "editar-dados", element: <EditarDadosScreen /> },
      { path: "alterar-senha", element: <AlterarSenhaScreen /> },
      { path: "privacidade", element: <PrivacidadeScreen /> },
      { path: "preferencias", element: <PreferenciasScreen /> },
      { path: "historico", element: <HistoricoScreen /> },
      { path: "notificacoes", element: <NotificacoesScreen /> },
      { path: "termos", element: <TermosScreen /> },
      { path: "politica", element: <PoliticaScreen /> },
    ],
  },
  {
    path: "/videochamada/:id",
    element: <VideoChamadaScreen />,
  },
]);
