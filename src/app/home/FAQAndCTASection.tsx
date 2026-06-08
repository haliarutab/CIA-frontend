"use client";

import React, { useState } from "react";

// FAQ Data extracted from the image
const faqs = [
  {
    question: "What makes CIA different from standard login providers?",
    answer:
      "Our solution utilizes advanced biometric encryption and decentralized verification protocols to ensure higher security compared to standard passwords or basic 2FA.",
  },
  {
    question: "How does CIA ensure GDPR and HIPAA data compliance?",
    answer:
      "We employ privacy-by-design architecture, zero-knowledge proofs, and strict data localization policies to remain fully compliant with global data protection regulations.",
  },
  {
    question: "Does CIA store my biometric data on a centralized server?",
    answer:
      "No, biometric templates are encrypted and decentralized. We never store raw biometric data on a single centralized database.",
  },
  {
    question: "How do Metaverse platforms integrate facial recognition?",
    answer:
      "Platforms use our cross-engine SDKs (Unity/Unreal) to seamlessly authenticate users into their avatars using real-time facial topography scanning.",
  },
];

export default function FAQAndCTASection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="min-h-screen bg-[#F9FAFB] flex flex-col items-center py-20 px-4 sm:px-6 md:px-8 font-sans">
      
      {/* --- FAQ SECTION --- */}
      <div className="w-full max-w-[850px] flex flex-col items-center mb-32">
        <h2 className="text-[28px] sm:text-[32px] md:text-[36px] font-bold text-[#111827] text-center mb-3 tracking-tight">
          Frequently Asked Questions
        </h2>
        <p className="text-[15px] sm:text-base text-[#6B7280] text-center mb-10">
          Everything you need to know about CIA
        </p>

        <div className="w-full space-y-3">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="w-full bg-transparent border border-[#E5E7EB] rounded-xl overflow-hidden transition-all duration-200"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-6 py-[18px] flex justify-between items-center text-left focus:outline-none"
              >
                <span className="text-[13px] sm:text-[14px] font-medium text-[#111827] pr-4">
                  {faq.question}
                </span>
                <span className="flex-shrink-0 ml-2">
                  <svg
                    className={`w-4 h-4 text-[#9CA3AF] transition-transform duration-200 ${
                      openIndex === index ? "rotate-180" : "rotate-0"
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </span>
              </button>

              {/* Expandable Answer Section */}
              <div
                className={`px-6 text-[#6B7280] text-sm overflow-hidden transition-all duration-300 ease-in-out ${
                  openIndex === index
                    ? "max-h-40 pb-5 opacity-100"
                    : "max-h-0 pb-0 opacity-0"
                }`}
              >
                {faq.answer}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* --- CTA SECTION --- */}
      <div className="w-full max-w-[1024px] flex flex-col items-center text-center px-2 mb-20">
        <h1 className="text-[32px] sm:text-[40px] md:text-[48px] font-bold text-[#030712] mb-4 tracking-tight leading-[1.1]">
          Ready to Secure Your Platform's Ecosystem?
        </h1>
        <p className="text-[15px] sm:text-[16px] md:text-[18px] text-[#9CA3AF] mb-8 max-w-[800px]">
          Join thousands of platforms already using CIA for identity verification
        </p>

        <button className="group inline-flex items-center justify-center bg-[#11388E] hover:bg-[#0A2D7A] transition-colors duration-200 text-white font-medium text-[14px] py-3 px-6 rounded-lg shadow-sm">
          Contact us
          <svg
            className="w-4 h-4 ml-2 transition-transform duration-200 group-hover:translate-x-1"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2.5}
              d="M14 5l7 7m0 0l-7 7m7-7H3"
            />
          </svg>
        </button>
      </div>

      {/* --- BOTTOM BLUE CARD SECTION --- */}
      <div className="w-full max-w-[1050px] bg-[#0E3589] rounded-[24px] flex flex-col md:flex-row items-center justify-between p-10 md:p-14 shadow-lg overflow-hidden relative">
        
        {/* Left Side Content */}
        <div className="z-10 w-full md:w-1/2 flex flex-col items-start text-left mb-10 md:mb-0">
          <h2 className="text-[28px] md:text-[36px] font-bold text-white mb-4 tracking-tight leading-tight">
            Secure Your Ecosystem Today
          </h2>
          <p className="text-[#9DB3E3] text-[14px] md:text-[16px] mb-8 max-w-[400px] leading-relaxed">
            Integrate global KYC, AML, and next-gen biometric compliance into your
            platform with a single API call.
          </p>
          <button className="bg-white hover:bg-gray-50 text-[#0E3589] font-semibold text-[14px] py-3 px-6 rounded-lg transition-colors">
            Get Started Now
          </button>
        </div>

        {/* Right Side Graphic (CSS Approximation) */}
        <div className="z-10 w-full md:w-1/2 flex justify-center md:justify-end items-center relative">
          
          {/* Decorative Dotted Lines */}
          <div className="absolute top-1/2 left-0 w-full h-[2px] border-t-2 border-dashed border-[#ffffff30] -z-10"></div>

          {/* Side floating items */}
          <div className="flex flex-col space-y-4 mr-4 hidden md:flex">
             <div className="bg-white rounded-lg p-2 flex items-center space-x-2 w-24 h-10 shadow-sm opacity-90">
               <div className="w-4 h-4 bg-blue-100 rounded-full flex items-center justify-center">
                 <div className="w-2 h-2 border-t-2 border-r-2 border-blue-500 rotate-45 transform"></div>
               </div>
               <div className="flex-1 space-y-1">
                 <div className="w-full h-1 bg-gray-200 rounded"></div>
                 <div className="w-2/3 h-1 bg-gray-200 rounded"></div>
               </div>
             </div>
             <div className="bg-white rounded-lg p-2 flex items-center space-x-2 w-24 h-10 shadow-sm opacity-90">
               <div className="w-4 h-4 bg-yellow-100 rounded-full flex items-center justify-center text-yellow-500 text-[10px] font-bold">!</div>
               <div className="flex-1 space-y-1">
                 <div className="w-full h-1 bg-gray-200 rounded"></div>
                 <div className="w-2/3 h-1 bg-gray-200 rounded"></div>
               </div>
             </div>
             <div className="bg-white rounded-lg p-2 flex items-center space-x-2 w-24 h-8 shadow-sm opacity-90">
                <div className="flex-1 space-y-1">
                 <div className="w-full h-1 bg-blue-400 rounded"></div>
                 <div className="w-1/2 h-1 bg-gray-200 rounded"></div>
               </div>
             </div>
          </div>

          {/* Main Center Card */}
          <div className="bg-white rounded-[20px] p-6 w-[200px] shadow-2xl flex flex-col items-center relative z-20">
            <div className="w-12 h-2 bg-gray-200 rounded-full mb-6"></div>
            
            {/* Face Scan Graphic */}
            <div className="w-24 h-24 rounded-full bg-blue-50 border-2 border-blue-100 flex items-center justify-center relative mb-6">
               {/* Scanner brackets */}
               <div className="absolute top-1 left-1 w-3 h-3 border-t-2 border-l-2 border-blue-400"></div>
               <div className="absolute top-1 right-1 w-3 h-3 border-t-2 border-r-2 border-blue-400"></div>
               <div className="absolute bottom-1 left-1 w-3 h-3 border-b-2 border-l-2 border-blue-400"></div>
               <div className="absolute bottom-1 right-1 w-3 h-3 border-b-2 border-r-2 border-blue-400"></div>
               
               {/* Smiling Face */}
               <svg className="w-10 h-10 text-blue-300" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 8c.83 0 1.5.67 1.5 1.5S10.83 13 10 13s-1.5-.67-1.5-1.5S9.17 10 10 10zm4 0c.83 0 1.5.67 1.5 1.5S14.83 13 14 13s-1.5-.67-1.5-1.5S13.17 10 14 10zm-2 7c-2.33 0-4.31-1.46-5.11-3.5h10.22c-.8 2.04-2.78 3.5-5.11 3.5z" />
               </svg>

               <div className="absolute -bottom-2 -right-2 bg-green-500 w-5 h-5 rounded-full border-2 border-white flex items-center justify-center">
                  <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>
               </div>
            </div>

            {/* Dummy Text Lines */}
            <div className="w-full space-y-2 mb-4">
              <div className="w-full flex space-x-2">
                <div className="w-8 h-2 bg-blue-200 rounded-sm"></div>
                <div className="w-full h-2 bg-gray-100 rounded-sm"></div>
              </div>
              <div className="w-full flex space-x-2">
                <div className="w-8 h-2 bg-blue-200 rounded-sm"></div>
                <div className="w-3/4 h-2 bg-gray-100 rounded-sm"></div>
              </div>
              <div className="w-full flex space-x-2">
                <div className="w-8 h-2 bg-blue-200 rounded-sm"></div>
                <div className="w-1/2 h-2 bg-gray-100 rounded-sm"></div>
              </div>
            </div>

            {/* Success Bar */}
            <div className="w-full bg-green-50 rounded-full h-6 flex items-center px-3 space-x-2">
               <svg className="w-3 h-3 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>
               <div className="flex-1 h-1 bg-green-400 rounded-full"></div>
            </div>
          </div>

          {/* Right floating items */}
          <div className="flex flex-col space-y-4 ml-4 hidden md:flex">
             <div className="bg-white rounded-lg p-2 flex items-center space-x-2 w-24 h-10 shadow-sm opacity-90">
               <div className="w-4 h-4 bg-blue-100 rounded-sm flex items-center justify-center text-blue-500">
                  <div className="w-2 h-2 bg-blue-400 rounded-sm"></div>
               </div>
               <div className="flex-1 space-y-1">
                 <div className="w-full h-1 bg-gray-200 rounded"></div>
                 <div className="w-2/3 h-1 bg-gray-200 rounded"></div>
               </div>
             </div>
             <div className="bg-white rounded-lg p-2 flex items-center space-x-2 w-24 h-10 shadow-sm opacity-90">
               <div className="w-4 h-4 bg-green-100 rounded-sm flex items-center justify-center">
                  <svg className="w-2 h-2 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>
               </div>
               <div className="flex-1 space-y-1">
                 <div className="w-full h-1 bg-gray-200 rounded"></div>
                 <div className="w-2/3 h-1 bg-gray-200 rounded"></div>
               </div>
             </div>
             <div className="bg-white rounded-lg p-2 flex items-center space-x-2 w-24 h-8 shadow-sm opacity-90">
                <div className="flex-1 space-y-1">
                 <div className="w-full h-1 bg-purple-400 rounded"></div>
                 <div className="w-1/2 h-1 bg-gray-200 rounded"></div>
               </div>
             </div>
          </div>
        </div>

      </div>

    </section>
  );
}