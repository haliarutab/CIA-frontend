'use client';

import React from 'react';

export default function ArchitectureFlow() {
  return (
    // "fixed inset-0" pins the card exactly to the screen margins, killing all scrollbars
    <section className="relative w-full bg-white text-[#0b1932] font-sans antialiased flex flex-col items-center justify-center py-16 sm:py-20 md:py-24 px-4 sm:p-6 md:p-10 lg:p-14 selection:bg-blue-500/10 select-none">
      
      {/* Container to center content block perfectly within viewport */}
      <div className="w-full max-w-6xl flex flex-col min-h-0 justify-center gap-y-4 sm:gap-y-6 md:gap-y-8 lg:gap-y-10 my-auto">
        
        {/* Top Header Section */}
        <div className="text-center max-w-2xl mx-auto shrink-0 px-2">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-[#111827] mb-2 sm:mb-3">
            Architecture Flow
          </h2>
          <p className="text-xs sm:text-sm md:text-base text-gray-500 font-medium max-w-lg mx-auto leading-relaxed">
            A 3-step visual timeline showing how the data safely travels without being compromised.
          </p>
        </div>

        {/* Dynamic 3-Column Workspace Frame */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6 w-full min-h-0 max-h-[540px] md:max-h-[360px] lg:max-h-[420px] items-stretch">
          
          {/* CARD 1: CONNECT */}
          <div className="bg-white border border-gray-100 rounded-2xl p-4 lg:p-6 flex flex-col items-center text-center justify-between shadow-[0_8px_30px_rgba(0,0,0,0.015)] hover:shadow-[0_12px_40px_rgba(0,0,0,0.03)] transition-all duration-300 min-h-0 group">
            
            {/* Vector Graphic: Headset + Devices */}
            <div className="w-full flex-1 min-h-0 flex items-center justify-center max-h-[110px] sm:max-h-[130px] md:max-h-[150px] lg:max-h-[180px]">
              <svg viewBox="0 0 240 140" className="h-full w-auto max-w-full transform group-hover:scale-[1.01] transition-transform duration-300">
                <defs>
                  <linearGradient id="blueGlow" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.4" />
                    <stop offset="100%" stopColor="#818cf8" stopOpacity="0" />
                  </linearGradient>
                  <linearGradient id="padlockGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#ec4899" />
                    <stop offset="50%" stopColor="#8b5cf6" />
                    <stop offset="100%" stopColor="#3b82f6" />
                  </linearGradient>
                </defs>
                <path d="M20,70 C60,40 100,100 140,70 C180,40 200,80 220,70" fill="none" stroke="#f1f5f9" strokeWidth="2" />
                <path d="M20,80 C70,110 110,40 150,80 C190,120 200,60 220,80" fill="none" stroke="#e2e8f0" strokeWidth="1" strokeDasharray="4,3" />
                
                <ellipse cx="120" cy="70" rx="45" ry="35" fill="url(#blueGlow)" />

                <g transform="translate(25, 55) rotate(-5)">
                  <rect width="18" height="34" rx="4" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" filter="drop-shadow(0 4px 6px rgba(0,0,0,0.05))" />
                  <rect x="2" y="2" width="14" height="26" rx="2" fill="#f8fafc" />
                  <circle cx="9" cy="31" r="1" fill="#94a3b8" />
                </g>

                <g transform="translate(195, 50) rotate(8)">
                  <rect width="18" height="34" rx="4" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" filter="drop-shadow(0 4px 6px rgba(0,0,0,0.05))" />
                  <rect x="2" y="2" width="14" height="30" rx="2" fill="#f0fdf4" />
                  <circle cx="9" cy="15" r="4" fill="none" stroke="#10b981" strokeWidth="1" />
                  <circle cx="9" cy="15" r="1.5" fill="#10b981" />
                </g>

                <g transform="translate(65, 45)">
                  <rect x="15" y="-15" width="80" height="60" rx="8" fill="none" stroke="#bae6fd" strokeWidth="1.5" strokeDasharray="3,2" opacity="0.7" />
                  <rect x="47" y="-5" width="16" height="18" rx="3" fill="url(#padlockGrad)" />
                  <path d="M51,-5 V-10 A4,4 0 0,1 59,-5 V-5" fill="none" stroke="#93c5fd" strokeWidth="1.5" />
                  <circle cx="55" cy="4" r="2" fill="#ffffff" />
                  <path d="M-15,20 C15,20 20,25 35,22 M125,18 C95,18 90,25 75,22" fill="none" stroke="#cbd5e1" strokeWidth="1.5" strokeLinecap="round" />
                  <rect x="10" y="12" width="90" height="34" rx="17" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" filter="drop-shadow(0 10px 15px rgba(0,0,0,0.08))" />
                  <path d="M10,29 C35,29 40,38 55,38 C70,38 75,29 100,29" fill="none" stroke="#e2e8f0" strokeWidth="1.5" />
                  <rect x="14" y="16" width="82" height="20" rx="10" fill="#0f172a" />
                  <path d="M14,26 C30,16 80,16 96,26" fill="none" stroke="#a855f7" strokeWidth="1.5" opacity="0.8" />
                  <ellipse cx="55" cy="32" rx="18" ry="4" fill="#6366f1" opacity="0.3" />
                </g>
              </svg>
            </div>
            
            {/* Content Text Block */}
            <div className="shrink-0 mt-2">
              <h3 className="text-sm sm:text-base md:text-lg font-bold text-[#111827] mb-1 tracking-tight">
                Connect
              </h3>
              <p className="text-[11px] sm:text-xs text-gray-500 leading-relaxed max-w-[250px] mx-auto">
                User triggers the CIA portal via web, mobile, or a Metaverse gateway.
              </p>
            </div>
          </div>

          {/* CARD 2: VERIFY */}
          <div className="bg-white border border-gray-100 rounded-2xl p-4 lg:p-6 flex flex-col items-center text-center justify-between shadow-[0_8px_30px_rgba(0,0,0,0.015)] hover:shadow-[0_12px_40px_rgba(0,0,0,0.03)] transition-all duration-300 min-h-0 group">
            
            {/* Rich Vector Graphic: Biometric Face Scanner Phone */}
            <div className="w-full flex-1 min-h-0 flex items-center justify-center max-h-[110px] sm:max-h-[130px] md:max-h-[150px] lg:max-h-[180px]">
              <svg viewBox="0 0 240 140" className="h-full w-auto max-w-full transform group-hover:scale-[1.01] transition-transform duration-300">
                <defs>
                  <linearGradient id="greenGlow" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#22c55e" stopOpacity="0.15" />
                    <stop offset="100%" stopColor="#22c55e" stopOpacity="0" />
                  </linearGradient>
                </defs>

                <g transform="translate(30, 48)">
                  <ellipse cx="14" cy="6" rx="14" ry="5" fill="#93c5fd" />
                  <path d="M0,6 V18 A14,5 0 0,0 28,18 V6" fill="#3b82f6" />
                  <ellipse cx="14" cy="12" rx="14" ry="4" fill="#2563eb" opacity="0.4" />
                  <ellipse cx="14" cy="18" rx="14" ry="5" fill="#1d4ed8" />
                  <rect x="-4" y="24" width="36" height="12" rx="3" fill="#f0f9ff" stroke="#e0f2fe" strokeWidth="1" />
                  <text x="14" y="32" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#0369a1" letterSpacing="0.2">AML</text>
                </g>

                <g transform="translate(182, 48)">
                  <ellipse cx="14" cy="6" rx="14" ry="5" fill="#93c5fd" />
                  <path d="M0,6 V18 A14,5 0 0,0 28,18 V6" fill="#3b82f6" />
                  <ellipse cx="14" cy="12" rx="14" ry="4" fill="#2563eb" opacity="0.4" />
                  <ellipse cx="14" cy="18" rx="14" ry="5" fill="#1d4ed8" />
                  <rect x="-4" y="24" width="36" height="12" rx="3" fill="#f0f9ff" stroke="#e0f2fe" strokeWidth="1" />
                  <text x="14" y="32" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#0369a1" letterSpacing="0.2">NTN</text>
                </g>

                <g transform="translate(88, 15)">
                  <circle cx="32" cy="55" r="32" fill="url(#greenGlow)" />
                  <rect width="64" height="110" rx="10" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2" filter="drop-shadow(0 12px 24px rgba(0,0,0,0.06))" />
                  <line x1="24" y1="5" x2="40" y2="5" stroke="#cbd5e1" strokeWidth="2" strokeLinecap="round" />

                  <g transform="translate(14, 18)" stroke="#38bdf8" strokeWidth="1" fill="none" opacity="0.8">
                    <ellipse cx="18" cy="22" rx="14" ry="18" strokeDasharray="2,1" />
                    <path d="M9,20 Q18,28 27,20" />
                    <path d="M12,16 Q15,13 18,16 M18,16 Q21,13 24,16" />
                    <path d="M18,20 V28 H16" />
                    <path d="M7,22 H29" stroke="#22c55e" strokeWidth="1.5" opacity="0.7" />
                  </g>

                  <rect x="6" y="68" width="52" height="13" rx="3" fill="#f0fdf4" stroke="#bbf7d0" strokeWidth="1" />
                  <text x="32" y="76" textAnchor="middle" fontSize="5" fontWeight="bold" fill="#166534" letterSpacing="0.2">AI-DRIVEN DETECTED</text>

                  <circle cx="16" cy="92" r="2" fill="#22c55e" />
                  <line x1="22" y1="92" x2="48" y2="92" stroke="#e2e8f0" strokeWidth="2" />
                  <circle cx="16" cy="100" r="2" fill="#22c55e" />
                  <line x1="22" y1="100" x2="44" y2="100" stroke="#e2e8f0" strokeWidth="2" />
                </g>
              </svg>
            </div>

            {/* Content Text Block */}
            <div className="shrink-0 mt-2">
              <h3 className="text-sm sm:text-base md:text-lg font-bold text-[#111827] mb-1 tracking-tight">
                Verify
              </h3>
              <p className="text-[11px] sm:text-xs text-gray-500 leading-relaxed max-w-[250px] mx-auto">
                AI-driven facial liveness, document OCR, and cross-border NTN/AML checks process in milliseconds.
              </p>
            </div>
          </div>

          {/* CARD 3: AUTHORIZE */}
          <div className="bg-white border border-gray-100 rounded-2xl p-4 lg:p-6 flex flex-col items-center text-center justify-between shadow-[0_8px_30px_rgba(0,0,0,0.015)] hover:shadow-[0_12px_40px_rgba(0,0,0,0.03)] transition-all duration-300 min-h-0 group">
            
            {/* Rich Vector Graphic: Crystal Key + Minted Token + Vault Vault Box */}
            <div className="w-full flex-1 min-h-0 flex items-center justify-center max-h-[110px] sm:max-h-[130px] md:max-h-[150px] lg:max-h-[180px]">
              <svg viewBox="0 0 240 140" className="h-full w-auto max-w-full transform group-hover:scale-[1.01] transition-transform duration-300">
                <defs>
                  <linearGradient id="keyGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#bae6fd" />
                    <stop offset="50%" stopColor="#38bdf8" />
                    <stop offset="100%" stopColor="#0284c7" />
                  </linearGradient>
                </defs>

                <g transform="translate(35, 25)">
                  <polygon points="25,15 40,5 55,15 40,25" fill="none" stroke="url(#keyGrad)" strokeWidth="2" />
                  <polygon points="28,15 40,8 52,15 40,22" fill="none" stroke="#38bdf8" strokeWidth="1" />
                  <circle cx="40" cy="15" r="3" fill="#0ea5e9" />
                  
                  <line x1="55" y1="15" x2="115" y2="15" stroke="url(#keyGrad)" strokeWidth="2.5" />
                  <line x1="55" y1="15" x2="115" y2="15" stroke="#ffffff" strokeWidth="1" strokeDasharray="3,2" />
                  <rect x="100" y="15" width="6" height="10" fill="url(#keyGrad)" />
                  <rect x="108" y="15" width="5" height="7" fill="url(#keyGrad)" />
                </g>

                <g transform="translate(142, 45)">
                  <rect width="66" height="58" rx="6" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2" filter="drop-shadow(0 12px 20px rgba(0,0,0,0.06))" />
                  <rect x="4" y="4" width="58" height="50" rx="4" fill="none" stroke="#f1f5f9" strokeWidth="2" />
                  
                  <circle cx="6" cy="14" r="2" fill="#94a3b8" />
                  <circle cx="6" cy="44" r="2" fill="#94a3b8" />

                  <circle cx="36" cy="28" r="16" fill="#eff6ff" stroke="#bfdbfe" strokeWidth="1.5" />
                  <circle cx="36" cy="28" r="10" fill="#3b82f6" />
                  
                  <path d="M32,28 V24 A4,4 0 0,1 40,24 V28" fill="none" stroke="#ffffff" strokeWidth="1.5" />
                  <circle cx="36" cy="29" r="1.5" fill="#ffffff" />
                </g>

                <g transform="translate(32, 60)">
                  <circle cx="32" cy="32" r="24" fill="#ffffff" stroke="#94a3b8" strokeWidth="1.5" filter="drop-shadow(0 8px 16px rgba(0,0,0,0.08))" />
                  <circle cx="32" cy="32" r="20" fill="#f8fafc" stroke="#38bdf8" strokeWidth="1.5" />
                  <circle cx="32" cy="32" r="16" fill="none" stroke="#cbd5e1" strokeWidth="1" strokeDasharray="3,2" />
                  
                  <text x="32" y="37" textAnchor="middle" fontSize="13" fontWeight="900" fill="#0ea5e9" letterSpacing="0.4">ID</text>

                  <rect x="-10" y="8" width="28" height="8" rx="2" fill="#f0fdf4" stroke="#bbf7d0" strokeWidth="0.75" transform="rotate(-5)" />
                  <circle cx="-5" cy="11" r="1" fill="#22c55e" />
                </g>
              </svg>
            </div>

            {/* Content Text Block */}
            <div className="shrink-0 mt-2">
              <h3 className="text-sm sm:text-base md:text-lg font-bold text-[#111827] mb-1 tracking-tight">
                Authorize
              </h3>
              <p className="text-[11px] sm:text-xs text-gray-500 leading-relaxed max-w-[250px] mx-auto">
                An encrypted, zero-knowledge identity token is issued, granting instant access while leaving data private.
              </p>
            </div>
          </div>

        </div>
      </div>

    </section>
  );
}