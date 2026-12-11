import React, { useState, useEffect } from "react";

export default function App() {

  const [stage, setStage] = useState(0);
  const [sunset, setSunset] = useState(false);

  const startTakeOff = () => {
    setStage(0);
    setTimeout(() => setStage(1), 300);  
    setTimeout(() => setStage(2), 2600); 
    setTimeout(() => setStage(3), 6500); 
  };

  useEffect(() => {
    startTakeOff();
  }, []);

  const planeStyles = {
    0: { left: "4%", bottom: "74px", transform: "rotate(0deg) scale(0.95)", transition: "none" },
    1: { left: "34%", bottom: "74px", transform: "rotate(0deg) scale(0.98)", transition: "left 2.3s cubic-bezier(0.55, 0.05, 0.68, 0.19)" },
    2: { left: "62%", bottom: "58%", transform: "rotate(-16deg) scale(1.04)", transition: "all 3.9s cubic-bezier(0.22, 0.61, 0.36, 1)" },
    3: { left: "58%", bottom: "64%", transform: "rotate(-3deg) scale(1.02)", transition: "all 2.5s ease-out" },
  };

  return (
    <div
      style={{
        position: "relative",
        width: "100vw",
        height: "100vh",
        overflow: "hidden",
        background: sunset
          ? "linear-gradient(to bottom, #0f172a 0%, #831843 45%, #ea580c 78%, #fde047 100%)"
          : "linear-gradient(to bottom, #0369a1 0%, #0ea5e9 45%, #7dd3fc 80%, #e0f2fe 100%)",
        transition: "background 1.5s ease",
        fontFamily: "system-ui, sans-serif",
      }}
    >
      <style>{`
        @keyframes runwayScroll {
          from { background-position-x: 0px; }
          to { background-position-x: -900px; }
        }
        @keyframes cloudDrift {
          from { transform: translateX(115vw); }
          to { transform: translateX(-35vw); }
        }
        @keyframes windStream {
          0% { transform: translateX(110vw); opacity: 0; }
          30% { opacity: 0.75; }
          100% { transform: translateX(-25vw); opacity: 0; }
        }
        @keyframes naturalTurbulence {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          33% { transform: translateY(-5px) rotate(-0.6deg); }
          66% { transform: translateY(4px) rotate(0.5deg); }
        }
        @keyframes sunRays {
          0%, 100% { transform: scale(1); opacity: 0.9; }
          50% { transform: scale(1.08); opacity: 1; }
        }
      `}</style>

      
      <div
        style={{
          position: "absolute",
          top: sunset ? "25%" : "9%",
          right: "12%",
          width: "140px",
          height: "140px",
          borderRadius: "50%",
          background: sunset
            ? "radial-gradient(circle, #fffbeb 20%, #fb923c 55%, rgba(234,88,12,0) 75%)"
            : "radial-gradient(circle, #ffffff 25%, #fef08a 55%, rgba(253,224,71,0) 75%)",
          boxShadow: sunset
            ? "0 0 120px 50px rgba(251, 146, 60, 0.7)"
            : "0 0 130px 55px rgba(254, 240, 138, 0.85)",
          animation: "sunRays 5s infinite ease-in-out",
          transition: "top 1.5s ease",
        }}
      />

      <svg
        viewBox="0 0 1440 220"
        style={{
          position: "absolute",
          bottom: "70px",
          width: "100%",
          height: "180px",
          opacity: sunset ? 0.5 : 0.35,
          zIndex: 2,
        }}
        preserveAspectRatio="none"
      >
        <path
          fill={sunset ? "#3b0764" : "#0284c7"}
          d="M0,160 L180,60 L360,150 L580,30 L820,145 L1080,45 L1300,135 L1440,80 L1440,220 L0,220 Z"
        />
      </svg>

      {[
        { top: "12%", scale: 1.3, dur: "32s", delay: "-5s", z: 4, op: 0.92 },
        { top: "24%", scale: 0.9, dur: "42s", delay: "-18s", z: 3, op: 0.75 },
        { top: "38%", scale: 1.5, dur: "26s", delay: "-11s", z: 12, op: 0.88 }, 
        { top: "52%", scale: 1.1, dur: "36s", delay: "-22s", z: 4, op: 0.8 },
      ].map((c, idx) => (
        <div
          key={idx}
          style={{
            position: "absolute",
            top: c.top,
            left: 0,
            zIndex: c.z,
            opacity: c.op,
            animation: `cloudDrift ${c.dur} linear infinite`,
            animationDelay: c.delay,
            filter: "blur(0.6px) drop-shadow(0 15px 20px rgba(0,0,0,0.08))",
          }}
        >
          <div style={{ transform: `scale(${c.scale})`, position: "relative", width: 200, height: 60, background: sunset ? "#fed7aa" : "#ffffff", borderRadius: 50 }}>
            <div style={{ position: "absolute", top: -30, left: 28, width: 75, height: 75, background: sunset ? "#fed7aa" : "#ffffff", borderRadius: "50%" }} />
            <div style={{ position: "absolute", top: -45, left: 75, width: 95, height: 95, background: sunset ? "#fed7aa" : "#ffffff", borderRadius: "50%" }} />
          </div>
        </div>
      ))}

      {stage >= 1 &&
        [16, 29, 44, 58, 70, 80].map((topPos, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              top: `${topPos}%`,
              left: 0,
              width: `${140 + i * 30}px`,
              height: "2px",
              background: "linear-gradient(to right, transparent, rgba(255,255,255,0.85), transparent)",
              animation: `windStream ${stage === 1 ? 1.8 : 1.1 + (i % 3) * 0.3}s linear infinite`,
              animationDelay: `${i * 0.25}s`,
              zIndex: 8,
            }}
          />
        ))}

      <div style={{ position: "absolute", zIndex: 10, ...planeStyles[stage] }}>
        <div style={{ animation: stage >= 2 ? "naturalTurbulence 3s ease-in-out infinite" : "none" }}>
          {/* Jet Exhaust & Wingtip Vapor Trail */}
          {stage >= 1 && (
            <div
              style={{
                position: "absolute",
                left: "-170px",
                top: "46px",
                width: "180px",
                height: "9px",
                background: "linear-gradient(to left, rgba(255,255,255,0.75), transparent)",
                borderRadius: "10px",
                filter: "blur(4px)",
              }}
            />
          )}

          <svg width="260" height="95" viewBox="0 0 260 95">
           
            <g
              style={{
                opacity: stage < 2 ? 1 : 0,
                transform: stage < 2 ? "translateY(0)" : "translateY(-12px)",
                transition: "all 0.8s ease",
              }}
            >
              <line x1="120" y1="58" x2="120" y2="76" stroke="#334155" strokeWidth="3" />
              <circle cx="120" cy="78" r="5" fill="#0f172a" />
              <line x1="205" y1="56" x2="205" y2="75" stroke="#334155" strokeWidth="2.5" />
              <circle cx="205" cy="77" r="4" fill="#0f172a" />
            </g>

            {/* Tail Fin */}
            <path d="M28 45 L12 8 L38 8 L58 45 Z" fill="#dc2626" />
            {/* Main Fuselage Body */}
            <path
              d="M22 45 C22 34, 185 31, 240 48 C252 52, 248 60, 230 61 L32 61 C20 61, 17 52, 22 45 Z"
              fill="url(#planeBody)"
            />
            {/* Cockpit Glass */}
            <path d="M208 42 L226 46 L224 50 L206 48 Z" fill="#0f172a" />
            {/* Passenger Windows */}
            {[70, 84, 98, 112, 126, 140, 154, 168, 182].map((x) => (
              <circle key={x} cx={x} cy="47" r="2.2" fill="#1e293b" />
            ))}
            {/* Airline Stripe */}
            <path d="M28 53 L232 54 L228 57 L28 56 Z" fill="#dc2626" />
            {/* Swept Main Wing */}
            <path d="M112 52 L80 78 L106 78 L150 53 Z" fill="#cbd5e1" />
            {/* Turbine Engine */}
            <rect x="116" y="60" width="26" height="12" rx="5" fill="#475569" />

            <defs>
              <linearGradient id="planeBody" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="70%" stopColor="#f1f5f9" />
                <stop offset="100%" stopColor="#94a3b8" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          bottom: 0,
          width: "100%",
          height: "76px",
          background: "#1e293b",
          borderTop: "4px solid #64748b",
          zIndex: 6,
        }}
      >
        <div
          style={{
            marginTop: "33px",
            height: "6px",
            width: "100%",
            backgroundImage: "repeating-linear-gradient(to right, #f8fafc 0, #f8fafc 50px, transparent 50px, transparent 100px)",
            animation: stage >= 1 ? "runwayScroll 1.2s linear infinite" : "none",
          }}
        />
      </div>

      <div style={{ position: "absolute", top: 20, left: 20, display: "flex", gap: 10, alignItems: "center", zIndex: 20 }}>
        <button
          onClick={startTakeOff}
          style={{
            padding: "10px 18px",
            borderRadius: "25px",
            border: "none",
            background: "rgba(15, 23, 42, 0.85)",
            color: "#fff",
            fontWeight: "bold",
            cursor: "pointer",
            boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
          }}
        >
          🛫 Take Off Again
        </button>
        <button
          onClick={() => setSunset(!sunset)}
          style={{
            padding: "10px 18px",
            borderRadius: "25px",
            border: "none",
            background: "rgba(255, 255, 255, 0.9)",
            color: "#0f172a",
            fontWeight: "bold",
            cursor: "pointer",
            boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
          }}
        >
          {sunset ? "☀️ Day Sky" : "🌅 Sunset Sky"}
        </button>
        <span
          style={{
            background: "rgba(255,255,255,0.75)",
            padding: "6px 14px",
            borderRadius: "20px",
            fontSize: "13px",
            fontWeight: "bold",
            color: "#0f172a",
          }}
        >
          {stage === 0 && "Ready on Runway"}
          {stage === 1 && "⚡ Accelerating..."}
          {stage === 2 && "🛫 Rotating & Climbing!"}
          {stage === 3 && "☁️ Cruising Above Clouds"}
        </span>
      </div>
    </div>
  );
}
