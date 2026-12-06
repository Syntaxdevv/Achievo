import HomeNavbar from "../components/layout/HomeNavbar";
import HomeFooter from "../components/layout/HomeFooter";
import HomeHero from "../components/home/HomeHero";
import AboutSection from "../components/home/AboutSection";
import HowItWorks from "../components/home/HowItWorks";
import FAQSection from "../components/home/FAQSection";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#F7F4EF]">
      <div className="relative">
        <HomeHero />
        

        <div className="absolute inset-x-0 top-0 z-50">
          <HomeNavbar />
        </div>
      </div>

      <AboutSection />

      <HowItWorks />

      <FAQSection />

      <HomeFooter />
    </main>
  );
}
