import Navbar from "@/src/components/landing/Navbar";
import Hero from "@/src/components/landing/Hero";
import Problem from "@/src/components/landing/Problem";
import CredentialFlow from "@/src/components/landing/CredentialFlow";
import Features from "@/src/components/landing/Features";
import DemoRoles from "@/src/components/landing/DemoRoles";
import Architecture from "@/src/components/landing/Architecture";
import CTA from "@/src/components/landing/CTA";
import Footer from "@/src/components/landing/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#F7F5F0] text-[#151515]">
      <Navbar />
      <main>
        <Hero />
        <Problem />
        <CredentialFlow />
        <Features />
        <DemoRoles />
        <Architecture />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
