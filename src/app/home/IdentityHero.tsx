'use client';

import React from 'react';

export default function IdentityHero() {
  return (
    <section className="min-h-screen w-full bg-white text-[#0b1932] font-sans antialiased flex flex-col justify-between p-4 sm:p-6 md:p-10 lg:p-14 selection:bg-blue-500/10 select-none">
      
      {/* Main Hero Inner Grid split */}
      <div className="w-full max-w-7xl mx-auto flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-12 items-center gap-6 lg:gap-12 my-auto">
        
        {/* Left Typography Block */}
        <div className="lg:col-span-7 flex flex-col items-start text-left space-y-4 sm:space-y-6 max-w-xl mx-auto lg:mx-0 shrink-0">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-[#0b1932] leading-[1.1]">
            The Global Standard <br /> for Identity & <br /> Compliance
          </h1>
          <p className="text-xs sm:text-sm md:text-base text-slate-500 font-medium leading-relaxed max-w-lg">
            One secure identity layer powering KYC, AML, and biometric verification across Web3, the Metaverse, and legacy corporate networks. Fully compliant with GDPR & HIPAA.
          </p>
          <button className="bg-[#05318f] hover:bg-[#032266] text-white text-xs sm:text-sm font-bold py-3.5 px-8 rounded-xl transition-all duration-200 shadow-md hover:shadow-lg active:scale-[0.98]">
            Get started
          </button>
        </div>

        {/* Right Concentric Orbit Diagram Graphic */}
        <div className="lg:col-span-5 flex items-center justify-center relative w-full h-full max-h-[240px] sm:max-h-[320px] lg:max-h-none min-h-0 mix-blend-multiply">
          <svg 
            viewBox="0 0 400 400" 
            className="w-full h-full max-w-[260px] sm:max-w-[340px] lg:max-w-none aspect-square"
          >
            <defs>
              {/* Radial backdrop blur glow matching image */}
              <radialGradient id="sphereGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#2563eb" stopOpacity="0.25" />
                <stop offset="100%" stopColor="#2563eb" stopOpacity="0" />
              </radialGradient>
              {/* Central Sphere Gradient profile */}
              <linearGradient id="blueSphere" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#2563eb" />
                <stop offset="100%" stopColor="#1d4ed8" />
              </linearGradient>
            </defs>
            
            {/* Ambient Base Radial Glow layer */}
            <circle cx="200" cy="200" r="110" fill="url(#sphereGlow)" />
            
            {/* 4 Perfect Concentric Orbit Rings */}
            <circle cx="200" cy="200" r="150" fill="none" stroke="#e0f2fe" strokeWidth="1" />
            <circle cx="200" cy="200" r="120" fill="none" stroke="#e0f2fe" strokeWidth="1" />
            <circle cx="200" cy="200" r="90" fill="none" stroke="#e0f2fe" strokeWidth="1" />
            <circle cx="200" cy="200" r="65" fill="none" stroke="#e0f2fe" strokeWidth="1" />
            
            {/* Central Identity Anchor Sphere */}
            <circle cx="200" cy="200" r="42" fill="url(#blueSphere)" filter="drop-shadow(0 12px 20px rgba(29,78,216,0.25))" />
            
            {/* Precise Orbit Nodes (Small Blue Tracking Dots) */}
            {/* Innermost Ring Dots */}
            <circle cx="137" cy="184" r="3.5" fill="#38bdf8" />
            <circle cx="254" cy="232" r="3.5" fill="#38bdf8" />
            
            {/* Second Ring Dot */}
            <circle cx="316" cy="175" r="3.5" fill="#38bdf8" />
            
            {/* Third Ring Dots */}
            <circle cx="95" cy="160" r="3.5" fill="#38bdf8" />
            <circle cx="95" cy="240" r="3.5" fill="#38bdf8" />
            
            {/* Outermost Ring Dot */}
            <circle cx="318" cy="308" r="3.5" fill="#38bdf8" />
          </svg>
        </div>

      </div>

      {/* Bottom Regulatory Trust Badges Footer */}
      <div className="w-full max-w-7xl mx-auto shrink-0 border-t border-slate-100 pt-4 md:pt-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-y-3 gap-x-2 justify-items-center text-slate-500 font-medium text-[11px] sm:text-xs">
          
          {/* Badge 1: GDPR */}
          <div className="flex items-center gap-2 px-2 py-1 w-full max-w-[160px] md:max-w-none justify-center lg:justify-start">
            <span className="text-[#10b981] shrink-0">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
            </span>
            <span className="truncate text-slate-600">GDPR Certified</span>
          </div>

          {/* Badge 2: HIPAA */}
          <div className="flex items-center gap-2 px-2 py-1 w-full max-w-[160px] md:max-w-none justify-center lg:justify-start">
            <span className="text-[#10b981] shrink-0">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><path d="M16 13H8"/><path d="M16 17H8"/><path d="M10 9H8"/></svg>
            </span>
            <span className="truncate text-slate-600">HIPAA Compliant</span>
          </div>

          {/* Badge 3: SOC 2 */}
          <div className="flex items-center gap-2 px-2 py-1 w-full max-w-[160px] md:max-w-none justify-center lg:justify-start">
            <span className="text-[#10b981] shrink-0">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
            </span>
            <span className="truncate text-slate-600">SOC 2 Type II</span>
          </div>

          {/* Badge 4: FATF */}
          <div className="flex items-center gap-2 px-2 py-1 w-full max-w-[160px] md:max-w-none justify-center lg:justify-start">
            <span className="text-[#10b981] shrink-0">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
            </span>
            <span className="truncate text-slate-600">FATF Aligned</span>
          </div>

        </div>
      </div>

    </section>
  );
}