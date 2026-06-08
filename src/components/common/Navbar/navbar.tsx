'use client';

import React, { useState } from 'react';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { label: 'Home', href: '#' },
    { label: 'Modules', href: '#' },
    { label: 'How it works', href: '#' },
    { label: 'FAQs', href: '#' },
    { label: 'Support', href: '#' },
  ];

  return (
    <nav className="w-screen h-20 bg-white border-b border-slate-100 shrink-0 relative z-50 select-none">
      <div className="h-full w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        
        {/* Left Side: Logo */}
        <div className="flex-shrink-0">
          <a href="#" className="text-xl sm:text-2xl font-bold text-[#1e293b] tracking-tight">
            Logo
          </a>
        </div>

        {/* Center: Desktop Navigation Links (Hidden on mobile/tablet <= 1023px) */}
        <div className="hidden lg:flex items-center gap-x-8 xl:gap-x-10">
          {navLinks.map((link, idx) => (
            <a
              key={idx}
              href={link.href}
              className="text-sm font-medium text-slate-500 hover:text-[#05318f] transition-colors duration-200"
          >
              {link.label}
            </a>
          ))}
        </div>

        {/* Right Side: Desktop Actions (Hidden on mobile/tablet) */}
        <div className="hidden lg:flex items-center gap-x-5">
          <a href="#" className="text-sm font-bold text-[#1e293b] hover:text-[#05318f] transition-colors duration-200">
            Log in
          </a>
          <a
            href="#"
            className="bg-[#05318f] hover:bg-[#032266] text-white text-sm font-bold py-2.5 px-6 rounded-full transition-all duration-200 shadow-sm"
          >
            Sign up
          </a>
        </div>

        {/* Mobile/Tablet Menu Toggle Button (Visible only on screens <= 1023px) */}
        <div className="flex lg:hidden">
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            type="button"
            className="text-slate-600 hover:text-[#0b1932] p-2 focus:outline-none"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? (
              // Close Icon
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              // Hamburger Icon
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>

      </div>

      {/* Responsive Mobile Overlay Dropdown Drawer */}
      {isMenuOpen && (
        <div className="absolute top-20 left-0 w-full bg-white border-b border-slate-100 shadow-xl flex flex-col p-5 space-y-4 lg:hidden animate-in fade-in slide-in-from-top-3 duration-200 z-40 max-h-[calc(100dvh-80px)] overflow-y-auto">
          <div className="flex flex-col space-y-3.5">
            {navLinks.map((link, idx) => (
              <a
                key={idx}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className="text-sm font-semibold text-slate-600 hover:text-[#05318f] py-1"
              >
                {link.label}
              </a>
            ))}
          </div>
          
          <div className="border-t border-slate-100 pt-4 flex flex-col gap-3">
            <a
              href="#"
              onClick={() => setIsMenuOpen(false)}
              className="text-center text-sm font-bold text-[#1e293b] hover:text-[#05318f] py-2"
            >
              Log in
            </a>
            <a
              href="#"
              onClick={() => setIsMenuOpen(false)}
              className="bg-[#05318f] hover:bg-[#032266] text-white text-center text-sm font-bold py-2.5 rounded-full transition-all duration-200"
            >
              Sign up
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}