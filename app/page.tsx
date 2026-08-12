import { About } from "@/components/About";
import { Capabilities } from "@/components/Capabilities";
import { ClientStrip } from "@/components/ClientStrip";
import { Contact } from "@/components/Contact";
import { FloatingNav } from "@/components/FloatingNav";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Process } from "@/components/Process";
import { SelectedWork } from "@/components/SelectedWork";

export default function Home() {
  return (
    <>
      <FloatingNav />
      <main>
        <Hero />
        <ClientStrip />
        <SelectedWork />
        <Capabilities />
        <About />
        <Process />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
