import IdentityHero from "./home/IdentityHero";
import Navbar from "@/components/common/Navbar/navbar";
import ArchitectureFlow from "./home/ArchitectureFlow";
import CoreIdentityModules from "./home/CoreIdentityModules";
import FAQAndCTASection from "./home/FAQAndCTASection";
import Footer from "@/components/common/Footer/footer";
export default function Home() {
  return (
    <div className="flex flex-col min-h-screen w-full overflow-x-hidden text-black/90 font-sans">
      
      <Navbar /> 
      
      {/* Both sections will now stack cleanly on top of each other */}
      <IdentityHero />
      <ArchitectureFlow />
<CoreIdentityModules />
      <FAQAndCTASection />
      <Footer /> 
    </div>
  );
}