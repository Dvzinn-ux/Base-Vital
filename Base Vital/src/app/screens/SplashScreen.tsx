import { useEffect } from "react";
import { useNavigate } from "react-router";
import { Loader2 } from "lucide-react";
import { BaseVitalLogo } from "@/app/components/BaseVitalLogo";

export function SplashScreen() {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate("/login");
    }, 2500);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div
      className="flex flex-col items-center justify-center h-full"
      style={{ background: "linear-gradient(170deg, #0D2744 0%, #1A3A5C 45%, #1d4e8a 100%)" }}
    >
      <div className="flex flex-col items-center gap-5 animate-fade-in">
        {/* Logo with ambient glow */}
        <div className="relative">
          <div
            className="absolute rounded-full pointer-events-none"
            style={{
              inset: "-32px",
              background: "radial-gradient(circle, rgba(59,130,246,0.30) 0%, rgba(59,130,246,0.04) 60%, transparent 80%)",
              filter: "blur(18px)",
            }}
          />
          <BaseVitalLogo
            size={160}
            className="relative"
            style={{
              filter: "drop-shadow(0 8px 28px rgba(15,61,117,0.60)) drop-shadow(0 2px 8px rgba(0,0,0,0.30))",
            }}
          />
        </div>

        <div className="text-center">
          <h1 className="text-white text-3xl font-bold tracking-tight">Base Vital</h1>
          <p className="text-white/60 text-sm mt-1 tracking-wide">Saúde na palma da mão</p>
        </div>

        <div className="flex flex-col items-center gap-3 mt-4">
          <Loader2 className="w-7 h-7 text-white/70 animate-spin" />
          <p className="text-white/55 text-sm">Conectando ao sistema de saúde...</p>
        </div>
      </div>
    </div>
  );
}
