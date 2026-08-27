import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router";
import { Mic, MicOff, Video, VideoOff, MessageCircle, PhoneOff, Maximize2, User } from "lucide-react";

export function VideoChamadaScreen() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [micAtivo, setMicAtivo] = useState(true);
  const [cameraAtiva, setCameraAtiva] = useState(true);
  const [showChat, setShowChat] = useState(false);
  const [duracao, setDuracao] = useState(0);
  const [showEncerrarModal, setShowEncerrarModal] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setDuracao((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const formatarTempo = (segundos: number) => {
    const horas = Math.floor(segundos / 3600);
    const minutos = Math.floor((segundos % 3600) / 60);
    const segs = segundos % 60;

    if (horas > 0) {
      return `${horas.toString().padStart(2, "0")}:${minutos
        .toString()
        .padStart(2, "0")}:${segs.toString().padStart(2, "0")}`;
    }
    return `${minutos.toString().padStart(2, "0")}:${segs.toString().padStart(2, "0")}`;
  };

  const handleEncerrar = () => {
    navigate(`/app/avaliacao/${id}`);
  };

  return (
    <div className="relative h-full bg-black overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900 to-gray-800 flex items-center justify-center">
        <div className="relative w-full h-full flex items-center justify-center">
          <div className="w-48 h-48 rounded-full bg-gradient-to-br from-[#2E6DA4] to-[#00A650] flex items-center justify-center">
            <User className="w-24 h-24 text-white" />
          </div>
        </div>
      </div>

      <div className="absolute top-0 left-0 right-0 bg-gradient-to-b from-black/60 to-transparent px-6 py-6 z-10">
        <div className="flex items-start justify-between">
          <div>
            <h2 className="text-white text-lg mb-1 font-semibold">Dr. Pedro Santos</h2>
            <p className="text-white/60 text-xs mb-1">Clínica Geral</p>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-[#00A650] animate-pulse"></div>
              <span className="text-white/80 text-sm">Teleconsulta em andamento</span>
            </div>
          </div>

          <div className="bg-black/40 backdrop-blur-sm px-4 py-2 rounded-full">
            <span className="text-white text-sm font-mono">{formatarTempo(duracao)}</span>
          </div>
        </div>
      </div>

      <div className="absolute bottom-28 right-4 z-20">
        <div className="w-28 h-40 rounded-2xl bg-gray-800 border-2 border-white/20 overflow-hidden shadow-2xl">
          {cameraAtiva ? (
            <div className="w-full h-full bg-gradient-to-br from-gray-700 to-gray-900 flex items-center justify-center">
              <User className="w-12 h-12 text-white/50" />
            </div>
          ) : (
            <div className="w-full h-full bg-gray-900 flex items-center justify-center">
              <VideoOff className="w-8 h-8 text-white/50" />
            </div>
          )}
        </div>
        <button className="absolute -bottom-3 -right-3 w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/30 transition-all">
          <Maximize2 className="w-5 h-5 text-white" />
        </button>
      </div>

      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/60 to-transparent px-6 pb-10 pt-20 z-10">
        <div className="flex items-center justify-center gap-4">
          <button
            onClick={() => setMicAtivo(!micAtivo)}
            className={`w-16 h-16 rounded-full flex items-center justify-center transition-all shadow-lg ${
              micAtivo
                ? "bg-white/20 backdrop-blur-sm hover:bg-white/30"
                : "bg-red-500 hover:bg-red-600"
            }`}
          >
            {micAtivo ? (
              <Mic className="w-7 h-7 text-white" />
            ) : (
              <MicOff className="w-7 h-7 text-white" />
            )}
          </button>

          <button
            onClick={() => setCameraAtiva(!cameraAtiva)}
            className={`w-16 h-16 rounded-full flex items-center justify-center transition-all shadow-lg ${
              cameraAtiva
                ? "bg-white/20 backdrop-blur-sm hover:bg-white/30"
                : "bg-red-500 hover:bg-red-600"
            }`}
          >
            {cameraAtiva ? (
              <Video className="w-7 h-7 text-white" />
            ) : (
              <VideoOff className="w-7 h-7 text-white" />
            )}
          </button>

          <button
            onClick={() => setShowChat(!showChat)}
            className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/30 transition-all shadow-lg relative"
          >
            <MessageCircle className="w-7 h-7 text-white" />
            <div className="absolute -top-1 -right-1 w-5 h-5 bg-[#2E6DA4] rounded-full flex items-center justify-center">
              <span className="text-white text-xs">3</span>
            </div>
          </button>

          <button
            onClick={() => setShowEncerrarModal(true)}
            className="w-16 h-16 bg-red-500 hover:bg-red-600 active:scale-95 rounded-full flex items-center justify-center transition-all shadow-lg shadow-red-500/50"
          >
            <PhoneOff className="w-7 h-7 text-white" />
          </button>
        </div>

        <div className="mt-6 flex justify-center gap-2">
          <div className={`w-2 h-2 rounded-full transition-all ${micAtivo ? "bg-[#00A650]" : "bg-red-500"}`}></div>
          <div className={`w-2 h-2 rounded-full transition-all ${cameraAtiva ? "bg-[#00A650]" : "bg-red-500"}`}></div>
          <div className="w-2 h-2 rounded-full bg-[#00A650]"></div>
        </div>
      </div>

      {showChat && (
        <div className="absolute right-0 top-0 bottom-0 w-80 bg-white z-30 shadow-2xl animate-fade-in">
          <div className="h-full flex flex-col">
            <div className="bg-[#2E6DA4] px-6 py-4 flex items-center justify-between">
              <h3 className="text-white">Chat</h3>
              <button
                onClick={() => setShowChat(false)}
                className="w-8 h-8 hover:bg-white/20 rounded-lg flex items-center justify-center transition-colors"
              >
                <span className="text-white text-xl">×</span>
              </button>
            </div>

            <div className="flex-1 p-4 overflow-y-auto space-y-3">
              <div className="bg-gray-100 p-3 rounded-xl rounded-bl-none">
                <p className="text-[#1E2D3D] text-sm">Oi! Como você está?</p>
                <span className="text-[#64748B] text-xs mt-1 block">14:23</span>
              </div>
              <div className="bg-[#00A650] p-3 rounded-xl rounded-br-none ml-auto max-w-[80%]">
                <p className="text-white text-sm">Estou bem, obrigado!</p>
                <span className="text-white/70 text-xs mt-1 block text-right">14:25</span>
              </div>
            </div>

            <div className="p-4 border-t border-gray-200">
              <input
                type="text"
                placeholder="Digite uma mensagem..."
                className="w-full h-12 px-4 bg-gray-100 rounded-xl text-[#1E2D3D] placeholder:text-[#64748B] focus:outline-none focus:ring-2 focus:ring-[#2E6DA4]"
              />
            </div>
          </div>
        </div>
      )}

      {showEncerrarModal && (
        <div className="absolute inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-40 p-6 animate-fade-in">
          <div className="bg-white rounded-2xl p-6 max-w-sm w-full shadow-2xl">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <PhoneOff className="w-8 h-8 text-red-600" />
            </div>
            <h2 className="text-[#1E2D3D] text-xl text-center mb-2">Encerrar Chamada?</h2>
            <p className="text-[#64748B] text-sm text-center mb-6">
              Duração da consulta: {formatarTempo(duracao)}
            </p>
            <div className="space-y-3">
              <button
                onClick={handleEncerrar}
                className="w-full h-12 bg-red-600 hover:bg-red-700 text-white rounded-xl transition-all"
              >
                Sim, Encerrar
              </button>
              <button
                onClick={() => setShowEncerrarModal(false)}
                className="w-full h-12 bg-gray-100 hover:bg-gray-200 text-[#1E2D3D] rounded-xl transition-all"
              >
                Continuar Chamada
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
