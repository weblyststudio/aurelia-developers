import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TrustStats from "@/components/TrustStats";
import MasterPlan from "@/components/MasterPlan";
import Calculator from "@/components/Calculator";
import Listings from "@/components/Listings";
import Overseas from "@/components/Overseas";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <TrustStats />
        <MasterPlan />
        <Calculator />
        <Listings />
        <Overseas />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
