# Base Vital

Aplicativo mobile de agendamento médico digital, desenvolvido como protótipo interativo de alta fidelidade simulando uma interface iPhone 15 Pro. Conecta pacientes a médicos e unidades de saúde (UBS/hospitais), com foco em consultas, triagem de sintomas, chat e prontuário digital.

---

## Visão Geral

| Item        | Detalhe                                 |
| ----------- | --------------------------------------- |
| Plataforma  | Web (protótipo mobile-first, 393×852px) |
| Framework   | React 18 + Vite 6                       |
| Estilização | Tailwind CSS 4                          |
| Roteamento  | React Router 7                          |
| Ícones      | Lucide React                            |
| Animações   | Motion (Framer)                         |

---

## Telas

O app possui **19 telas** organizadas em dois fluxos:

### Fluxo de Autenticação

| Rota        | Tela             | Descrição                           |
| ----------- | ---------------- | ----------------------------------- |
| `/`         | `SplashScreen`   | Tela de abertura com logo animado   |
| `/login`    | `LoginScreen`    | Login com CPF/email e senha         |
| `/cadastro` | `CadastroScreen` | Cadastro com CPF e Cartão SUS (CNS) |

### Fluxo Principal (autenticado)

| Rota                 | Tela                  | Descrição                                                 |
| -------------------- | --------------------- | --------------------------------------------------------- |
| `/app`               | `HomeScreen`          | Dashboard com atalhos, próxima consulta e triagem         |
| `/app/agendamento`   | `AgendamentoScreen`   | Calendário + horários + especialidade médica              |
| `/app/profissionais` | `ProfissionaisScreen` | Lista de médicos com CRM, especialidade e disponibilidade |
| `/app/autoavaliacao` | `AutoavaliacaoScreen` | Triagem de sintomas pré-consulta                          |
| `/app/chat/:id`      | `ChatScreen`          | Chat com médico (com suporte a vídeo)                     |
| `/app/historico`     | `HistoricoScreen`     | Prontuário com CID-10 e histórico de consultas            |
| `/app/notificacoes`  | `NotificacoesScreen`  | Alertas e lembretes de consulta                           |
| `/app/avaliacao/:id` | `AvaliacaoScreen`     | Avaliação pós-consulta com estrelas                       |
| `/app/perfil`        | `PerfilScreen`        | Perfil do paciente e configurações                        |
| `/app/editar-dados`  | `EditarDadosScreen`   | Edição de dados pessoais                                  |
| `/app/alterar-senha` | `AlterarSenhaScreen`  | Troca de senha                                            |
| `/app/preferencias`  | `PreferenciasScreen`  | Tema, notificações, tamanho de texto e idioma             |
| `/app/privacidade`   | `PrivacidadeScreen`   | Privacidade e segurança                                   |
| `/app/termos`        | `TermosScreen`        | Termos de uso                                             |
| `/app/politica`      | `PoliticaScreen`      | Política de privacidade                                   |
| `/videochamada/:id`  | `VideoChamadaScreen`  | Teleconsulta com controles de microfone, câmera e chat    |

---

## Arquitetura

```
src/
├── app/
│   ├── App.tsx                    # Entrada com PhoneFrame + RouterProvider
│   ├── routes.tsx                 # Definição de todas as rotas
│   ├── components/
│   │   ├── PhoneFrame.tsx         # Frame iPhone 15 Pro com Dynamic Island
│   │   ├── MainLayout.tsx         # Layout base com nav bar + botão SOS
│   │   ├── BaseVitalLogo.tsx      # Logo SVG vetorial escalável
│   │   ├── figma/
│   │   │   └── ImageWithFallback.tsx
│   │   └── ui/                    # 40+ componentes Radix/shadcn
│   └── screens/                   # 19 telas do app
├── imports/                       # Assets importados
└── styles/
    ├── fonts.css                  # Google Fonts
    ├── theme.css                  # Tokens de design (cores, radius, tipografia)
    └── index.css                  # Tailwind base + utilities
```

---

## Paleta de Cores

| Token                | Valor                 | Uso                                              |
| -------------------- | --------------------- | ------------------------------------------------ |
| `--primary`          | `#1A3A5C`             | Azul navy — botões, headers, elementos primários |
| `--secondary`        | `#00A650`             | Verde SUS — destaques, badges de sucesso         |
| `--accent`           | `#2E6DA4`             | Azul médio — gradientes, links, ícones ativos    |
| `--background`       | `#F5F7FA`             | Fundo geral das telas claras                     |
| `--foreground`       | `#1E2D3D`             | Texto principal                                  |
| `--muted-foreground` | `#64748B`             | Texto secundário, labels                         |
| `--card`             | `#FFFFFF`             | Fundo de cards                                   |
| `--border`           | `rgba(30,45,61,0.12)` | Bordas sutis                                     |

---

## Componentes de Interface

### `PhoneFrame`

Simula um iPhone 15 Pro com moldura titânio, Dynamic Island funcional, status bar com hora e ícones de sinal/wi-fi/bateria (SVG custom) e botões laterais.

### `BaseVitalLogo`

Logo SVG vetorial com três figuras humanas dentro de um círculo navy, escudo com cruz médica, efeitos neumórficos e glow — escalável de 32px a qualquer tamanho.

### `MainLayout`

Layout raiz das telas autenticadas: barra de navegação inferior flutuante com 5 abas (Início, Agendar, Chat, Alertas, Perfil) e botão SOS/Emergência flutuante visível na home.

---

## Funcionalidades

- **Agendamento** — seleção de especialidade médica (10 opções), calendário interativo e grade de horários
- **Teleconsulta** — videochamada com controles de microfone, câmera e chat lateral
- **Triagem de Sintomas** — avaliação pré-consulta com sintoma principal, intensidade e febre
- **Prontuário Digital** — histórico com CID-10, local de atendimento e retorno agendado
- **Chat Médico** — conversa em tempo real com o médico
- **Notificações** — lembretes de consulta, resultados de exames e confirmações
- **Avaliação Pós-Consulta** — sistema de estrelas + feedback qualitativo
- **SOS Emergência** — botão de acesso rápido na home screen

---

## Como Executar

```bash
# Instalar dependências
npm install

# Iniciar em desenvolvimento
npm run dev

# Build de produção
npm run build
```

O app abre em `http://localhost:5173` e renderiza o protótipo dentro da moldura do iPhone diretamente no navegador.

---

## Stack Completa

- **React 18** + **TypeScript**
- **Vite 6** (bundler)
- **Tailwind CSS 4** (via plugin Vite, sem config separado)
- **React Router 7** (createBrowserRouter)
- **Lucide React** (ícones)
- **Motion** (animações)
- **Radix UI** (primitivos acessíveis)
- **Recharts** (gráficos)
- **date-fns** (manipulação de datas)
- **Sonner** (notificações toast)
