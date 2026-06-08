import Image from 'next/image';

interface IdentityModule {
  id: number;
  title: string;
  description: string;
  image: string;
  reverse: boolean;
}

const CoreIdentityModules: React.FC = () => {
  const modules: IdentityModule[] = [
    {
      id: 1,
      title: "KYC & AML",
      description: "Automated identity document scanning with OCR technology. Verify users instantly with real-time compliance checks and AI-powered document verification.",
      image: "/images/Landing-page/kyc.png",
      reverse: false,
    },
    {
      id: 2,
      title: "Biometrics & Face Recognition",
      description: "Advanced liveness detection with 99.9% accuracy. Secure facial verification in milliseconds using state-of-the-art AI technology.",
      image: "/images/Landing-page/biometric.png",
      reverse: true,
    },
    {
      id: 3,
      title: "NTN Verification",
      description: "National tax registry lookup with instant verification badges and cross-border compliance. Verify tax identities in real-time across multiple jurisdictions.",
      image: "/images/Landing-page/NTN.png",
      reverse: false,
    },
    {
      id: 4,
      title: "Metaverse Single Sign-On",
      description: "Bridge identity seamlessly into virtual spaces and decentralized apps with one click. Enable secure cross-platform authentication for Web3 and virtual worlds.",
      image: "/images/Landing-page/Metaverse.png",
      reverse: true,
    },
  ];

  return (
    <section className="bg-[#FCFCFD] py-12 px-4 sm:px-6 md:px-12 lg:px-20 xl:px-32 max-w-[1440px] mx-auto font-sans antialiased overflow-hidden">
      
      {/* Header Section */}
      <div className="text-center mb-16 md:mb-24 lg:mb-28 max-w-3xl mx-auto">
        <h2 className="text-[24px] sm:text-[28px] md:text-[32px] lg:text-[36px] font-bold text-[#0F172A] tracking-tight transition-all duration-300">
          Core Identity Modules
        </h2>
        <p className="mt-3 md:mt-4 text-[13px] sm:text-[14px] md:text-[16px] text-[#64748B] leading-relaxed max-w-xl mx-auto font-medium">
          Enterprise-grade verification services powered by AI and blockchain technology
        </p>
      </div>

      {/* Alternating Modules Grid */}
      <div className="space-y-16 md:space-y-24 lg:space-y-32">
        {modules.map((module) => (
          <div
            key={module.id}
            className={`flex flex-col gap-6 sm:gap-8 md:gap-12 lg:gap-16 xl:gap-24 items-center ${
              module.reverse ? 'md:flex-row-reverse' : 'md:flex-row'
            }`}
          >
            {/* Optimized Next.js Image Container */}
            <div className="w-full md:w-1/2 flex justify-center">
              <div className="overflow-hidden rounded-2xl md:rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-all duration-300 w-full max-w-[480px] md:max-w-none relative aspect-[4/3]">
                <Image
                  src={module.image}
                  alt={module.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transform hover:scale-[1.02] transition-transform duration-500 ease-out"
                  priority={module.id === 1}
                />
              </div>
            </div>

            {/* Content Container */}
            <div className="w-full md:w-1/2 space-y-3 md:space-y-4 text-left px-2 sm:px-4 md:px-0">
              <h3 className="text-[18px] sm:text-[20px] md:text-[24px] lg:text-[28px] font-bold text-[#0F172A] tracking-tight">
                {module.title}
              </h3>
              <p className="text-[13px] sm:text-[14px] md:text-[15px] lg:text-[16px] text-[#475569] leading-relaxed font-normal">
                {module.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default CoreIdentityModules;