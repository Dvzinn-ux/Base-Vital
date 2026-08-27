import { ReactNode } from "react";

interface PhoneFrameProps {
  children: ReactNode;
}

function SignalIcon() {
  return (
    <svg width="18" height="13" viewBox="0 0 18 13" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="0"    y="9"   width="3.2" height="4"    rx="1.1" fill="white" />
      <rect x="4.7"  y="6"   width="3.2" height="7"    rx="1.1" fill="white" />
      <rect x="9.4"  y="3"   width="3.2" height="10"   rx="1.1" fill="white" />
      <rect x="14.1" y="0"   width="3.2" height="13"   rx="1.1" fill="white" />
    </svg>
  );
}

function WifiIcon() {
  return (
    <svg width="17" height="13" viewBox="0 0 17 13" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Dot */}
      <circle cx="8.5" cy="12" r="1.4" fill="white" />
      {/* Inner arc */}
      <path
        d="M5.2 8.6 Q8.5 5.8 11.8 8.6"
        stroke="white" strokeWidth="1.6" strokeLinecap="round" fill="none"
      />
      {/* Middle arc */}
      <path
        d="M2.2 5.4 Q8.5 0.4 14.8 5.4"
        stroke="white" strokeWidth="1.6" strokeLinecap="round" fill="none"
      />
    </svg>
  );
}

function BatteryIcon() {
  return (
    <svg width="27" height="13" viewBox="0 0 27 13" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Outline */}
      <rect x="0.6" y="1" width="22.4" height="11" rx="3" stroke="white" strokeWidth="1.2" />
      {/* Terminal nub */}
      <path d="M24 4.8 L24 8.2" stroke="white" strokeWidth="2.2" strokeLinecap="round" />
      {/* Fill ~70% */}
      <rect x="2.2" y="2.6" width="15.2" height="7.8" rx="1.8" fill="white" />
    </svg>
  );
}

export function PhoneFrame({ children }: PhoneFrameProps) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-200 to-slate-300 p-8">
      <div className="relative">

        {/* ── Titanium frame (iPhone 15 Pro style) ── */}
        <div
          className="relative w-[393px] h-[852px] rounded-[54px] p-[3px]"
          style={{
            background: "linear-gradient(145deg, #4A4A4C 0%, #2C2C2E 40%, #1C1C1E 70%, #3A3A3C 100%)",
            boxShadow:
              "0 40px 100px rgba(0,0,0,0.60), 0 12px 40px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.12), inset 0 -1px 0 rgba(0,0,0,0.4)",
          }}
        >
          {/* Inner screen area */}
          <div
            className="relative w-full h-full rounded-[51px] overflow-hidden"
            style={{ background: "#0B1220" }}
          >

            {/* ── Status bar ── */}
            <div
              className="absolute top-0 left-0 right-0 z-50 flex items-center"
              style={{
                height: "54px",
                background: "#0B1220",
                paddingLeft: "22px",
                paddingRight: "20px",
              }}
            >
              {/* Time */}
              <span
                style={{
                  color: "#FFFFFF",
                  fontSize: "15px",
                  fontWeight: 600,
                  fontFamily:
                    "-apple-system, 'SF Pro Display', 'SF Pro Text', BlinkMacSystemFont, system-ui, sans-serif",
                  letterSpacing: "-0.3px",
                  lineHeight: 1,
                  userSelect: "none",
                }}
              >
                19:45
              </span>

              {/* Dynamic Island — centered absolutely */}
              <div
                style={{
                  position: "absolute",
                  top: "9px",
                  left: "50%",
                  transform: "translateX(-50%)",
                  width: "126px",
                  height: "37px",
                  background: "#111827",
                  borderRadius: "20px",
                  overflow: "hidden",
                }}
              >
                {/* Top-edge highlight */}
                <div
                  style={{
                    position: "absolute",
                    top: 0,
                    left: "18px",
                    right: "18px",
                    height: "1px",
                    background:
                      "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.13) 30%, rgba(255,255,255,0.13) 70%, transparent 100%)",
                  }}
                />
                {/* Camera dot */}
                <div
                  style={{
                    position: "absolute",
                    top: "50%",
                    right: "16px",
                    transform: "translateY(-50%)",
                    width: "11px",
                    height: "11px",
                    borderRadius: "50%",
                    background: "radial-gradient(circle at 35% 35%, #1c2a3a, #0a0f18)",
                    boxShadow: "inset 0 0 0 1.5px rgba(255,255,255,0.06)",
                  }}
                />
                {/* Camera lens glint */}
                <div
                  style={{
                    position: "absolute",
                    top: "50%",
                    right: "18.5px",
                    transform: "translateY(-60%)",
                    width: "4px",
                    height: "4px",
                    borderRadius: "50%",
                    background: "rgba(255,255,255,0.08)",
                  }}
                />
              </div>

              {/* Right icons */}
              <div className="ml-auto flex items-center gap-[6px]">
                <SignalIcon />
                <WifiIcon />
                <BatteryIcon />
              </div>
            </div>

            {/* ── Screen content ── */}
            <div
              className="w-full h-full overflow-hidden"
              style={{ paddingTop: "54px" }}
            >
              {children}
            </div>
          </div>
        </div>

        {/* Side buttons — muted titanium */}
        {/* Mute switch */}
        <div
          className="absolute rounded-l"
          style={{
            left: "-3px",
            top: "110px",
            width: "3px",
            height: "32px",
            background: "linear-gradient(to right, #2C2C2E, #3A3A3C)",
          }}
        />
        {/* Volume up */}
        <div
          className="absolute rounded-l"
          style={{
            left: "-3px",
            top: "162px",
            width: "3px",
            height: "62px",
            background: "linear-gradient(to right, #2C2C2E, #3A3A3C)",
          }}
        />
        {/* Volume down */}
        <div
          className="absolute rounded-l"
          style={{
            left: "-3px",
            top: "236px",
            width: "3px",
            height: "62px",
            background: "linear-gradient(to right, #2C2C2E, #3A3A3C)",
          }}
        />
        {/* Power button */}
        <div
          className="absolute rounded-r"
          style={{
            right: "-3px",
            top: "188px",
            width: "3px",
            height: "88px",
            background: "linear-gradient(to left, #2C2C2E, #3A3A3C)",
          }}
        />

        {/* Outer glow / reflection */}
        <div
          className="absolute inset-0 rounded-[54px] pointer-events-none"
          style={{
            boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.06)",
          }}
        />
      </div>
    </div>
  );
}
