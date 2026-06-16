"use client";

import { useEffect, useRef, useState } from "react";

/**
 * RobotMascot — an original SVG robot whose eyes track the cursor.
 * It blinks on a timer, tilts its head toward the pointer, and its
 * antenna light pulses. The signature, memorable element of the page.
 */
export default function RobotMascot() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [pupil, setPupil] = useState({ x: 0, y: 0 });
  const [tilt, setTilt] = useState(0);
  const [blink, setBlink] = useState(false);
  const [awake, setAwake] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setAwake(true);

    const onMove = (e: MouseEvent) => {
      const el = wrapRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height * 0.42; // eye line
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const dist = Math.hypot(dx, dy) || 1;
      // Clamp pupil travel to a small radius
      const max = 6;
      const nx = (dx / dist) * Math.min(max, dist / 22);
      const ny = (dy / dist) * Math.min(max, dist / 22);
      setPupil({ x: nx, y: ny });
      // Head tilt follows horizontal position, gently
      setTilt(Math.max(-8, Math.min(8, dx / 60)));
    };

    if (!reduce) window.addEventListener("mousemove", onMove);

    // Blink loop
    let blinkTimer: ReturnType<typeof setTimeout>;
    const scheduleBlink = () => {
      blinkTimer = setTimeout(() => {
        setBlink(true);
        setTimeout(() => setBlink(false), 140);
        scheduleBlink();
      }, 2200 + Math.random() * 2600);
    };
    if (!reduce) scheduleBlink();

    return () => {
      window.removeEventListener("mousemove", onMove);
      clearTimeout(blinkTimer);
    };
  }, []);

  return (
    <div
      ref={wrapRef}
      className="relative mx-auto w-full max-w-[340px] select-none"
      aria-hidden="true"
      style={{
        opacity: awake ? 1 : 0,
        transform: awake ? "translateY(0)" : "translateY(20px)",
        transition: "opacity 0.8s ease, transform 0.8s ease",
      }}
    >
      {/* Soft glow behind robot */}
      <div className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-signal/15 blur-[80px]" />

      <svg
        viewBox="0 0 320 360"
        className="relative w-full"
        style={{
          transform: `rotate(${tilt * 0.4}deg)`,
          transition: "transform 0.3s ease-out",
          animation: "robotFloat 6s ease-in-out infinite",
        }}
      >
        <defs>
          <linearGradient id="bodyGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#11162a" />
            <stop offset="1" stopColor="#0b0f1f" />
          </linearGradient>
          <linearGradient id="headGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#141a32" />
            <stop offset="1" stopColor="#0d1226" />
          </linearGradient>
          <linearGradient id="eyeGlow" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#00e5ff" />
            <stop offset="1" stopColor="#7c5cff" />
          </linearGradient>
          <radialGradient id="screenGlow" cx="0.5" cy="0.4" r="0.7">
            <stop offset="0" stopColor="#0a1530" />
            <stop offset="1" stopColor="#070b18" />
          </radialGradient>
          <filter id="softGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="3" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Antenna */}
        <line x1="160" y1="58" x2="160" y2="26" stroke="#2a3358" strokeWidth="4" strokeLinecap="round" />
        <circle cx="160" cy="20" r="8" fill="url(#eyeGlow)" filter="url(#softGlow)">
          <animate attributeName="opacity" values="0.5;1;0.5" dur="2.4s" repeatCount="indefinite" />
        </circle>

        {/* Body */}
        <rect x="92" y="220" width="136" height="116" rx="28" fill="url(#bodyGrad)" stroke="#222a4a" strokeWidth="2" />
        {/* Chest light strip */}
        <rect x="120" y="248" width="80" height="8" rx="4" fill="#1c2340" />
        <rect x="120" y="248" width="48" height="8" rx="4" fill="url(#eyeGlow)" opacity="0.85">
          <animate attributeName="width" values="20;72;20" dur="3s" repeatCount="indefinite" />
        </rect>
        {/* Chest dots */}
        <circle cx="128" cy="280" r="4" fill="#00e5ff" opacity="0.7" />
        <circle cx="146" cy="280" r="4" fill="#7c5cff" opacity="0.7" />
        <circle cx="164" cy="280" r="4" fill="#2a3358" />

        {/* Arms */}
        <rect x="66" y="232" width="20" height="64" rx="10" fill="url(#bodyGrad)" stroke="#222a4a" strokeWidth="2">
          <animateTransform attributeName="transform" type="rotate" values="0 76 236; 6 76 236; 0 76 236" dur="5s" repeatCount="indefinite" />
        </rect>
        <rect x="234" y="232" width="20" height="64" rx="10" fill="url(#bodyGrad)" stroke="#222a4a" strokeWidth="2">
          <animateTransform attributeName="transform" type="rotate" values="0 244 236; -6 244 236; 0 244 236" dur="5s" repeatCount="indefinite" />
        </rect>

        {/* Neck */}
        <rect x="148" y="200" width="24" height="28" rx="6" fill="#1a2038" />

        {/* Head */}
        <rect x="78" y="62" width="164" height="146" rx="36" fill="url(#headGrad)" stroke="#262e52" strokeWidth="2" />
        {/* Face screen */}
        <rect x="96" y="84" width="128" height="102" rx="24" fill="url(#screenGlow)" stroke="#1c2340" strokeWidth="1.5" />

        {/* Ears / side modules */}
        <rect x="66" y="104" width="14" height="44" rx="7" fill="#11162a" stroke="#262e52" strokeWidth="2" />
        <rect x="240" y="104" width="14" height="44" rx="7" fill="#11162a" stroke="#262e52" strokeWidth="2" />

        {/* Eyes — group translates with pupil tracking */}
        <g transform={`translate(${pupil.x}, ${pupil.y})`} style={{ transition: "transform 0.12s ease-out" }}>
          {/* Left eye */}
          <g>
            <ellipse cx="138" cy="128" rx="15" ry={blink ? 1.5 : 17} fill="url(#eyeGlow)" filter="url(#softGlow)" style={{ transition: "ry 0.08s ease" }} />
            {!blink && <circle cx="143" cy="122" r="4" fill="#eaffff" opacity="0.9" />}
          </g>
          {/* Right eye */}
          <g>
            <ellipse cx="182" cy="128" rx="15" ry={blink ? 1.5 : 17} fill="url(#eyeGlow)" filter="url(#softGlow)" style={{ transition: "ry 0.08s ease" }} />
            {!blink && <circle cx="187" cy="122" r="4" fill="#eaffff" opacity="0.9" />}
          </g>
        </g>

        {/* Mouth — little smile that flickers like a soundwave */}
        <g>
          <rect x="146" y="160" width="4" height="8" rx="2" fill="#00e5ff" opacity="0.8">
            <animate attributeName="height" values="4;12;4" dur="1.3s" repeatCount="indefinite" />
            <animate attributeName="y" values="162;158;162" dur="1.3s" repeatCount="indefinite" />
          </rect>
          <rect x="154" y="158" width="4" height="12" rx="2" fill="#7c5cff" opacity="0.8">
            <animate attributeName="height" values="8;16;8" dur="1.1s" repeatCount="indefinite" />
            <animate attributeName="y" values="160;154;160" dur="1.1s" repeatCount="indefinite" />
          </rect>
          <rect x="162" y="160" width="4" height="8" rx="2" fill="#00e5ff" opacity="0.8">
            <animate attributeName="height" values="4;12;4" dur="1.5s" repeatCount="indefinite" />
            <animate attributeName="y" values="162;158;162" dur="1.5s" repeatCount="indefinite" />
          </rect>
          <rect x="170" y="158" width="4" height="12" rx="2" fill="#7c5cff" opacity="0.8">
            <animate attributeName="height" values="10;16;10" dur="1.2s" repeatCount="indefinite" />
            <animate attributeName="y" values="159;154;159" dur="1.2s" repeatCount="indefinite" />
          </rect>
        </g>

        {/* Shadow */}
        <ellipse cx="160" cy="346" rx="74" ry="9" fill="#000" opacity="0.35">
          <animate attributeName="rx" values="74;66;74" dur="6s" repeatCount="indefinite" />
        </ellipse>
      </svg>

      <style>{`
        @keyframes robotFloat {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-14px); }
        }
      `}</style>
    </div>
  );
}
