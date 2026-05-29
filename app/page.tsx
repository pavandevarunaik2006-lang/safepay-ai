import Navbar from "@/components/Navbar";
import Hero from "@/components/sections/Hero";
import PhishingDetector from "@/components/sections/PhishingDetector";
import ScamAnalyzer from "@/components/sections/ScamAnalyzer";
import ChatbotAssistant from "@/components/sections/ChatbotAssistant";
import FraudMonitoring from "@/components/sections/FraudMonitoring";
import SecurityTips from "@/components/sections/SecurityTips";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <PhishingDetector />
        <ScamAnalyzer />
        <ChatbotAssistant />
        <FraudMonitoring />
        <SecurityTips />
      </main>
      <Footer />
    </>
  );
}
