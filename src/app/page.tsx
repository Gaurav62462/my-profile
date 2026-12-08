"use client"

import About from "@/components/About";
import WavePopup from "@/components/CheckVisiter";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
// import Footer from "@/components/Footer";
import Header from "@/components/Header";
// import HobbiesSection from "@/components/HobbiesSection";
import HomeMine from "@/components/Home";
import Projects from "@/components/Projects";
import Resume from "@/components/Resume";
import Skills from "@/components/Skills";
import ScrollProgress from "@/components/ui/ScrollProgress";
// import TestComponent from "@/components/TestComponent";
import { Divider } from "@/constant/CommonFunction";
import { useCheckVisitor } from "@/hooks/useCheckVisitor";
import { useEffect } from "react";

export default function Home() {
  const { checkVisiter } = useCheckVisitor()

  useEffect(() => {
    try {
      const ref = typeof document !== 'undefined' ? document.referrer : '';
      const visitSource = ref || "direct";

      setTimeout(() => {
        checkVisiter(visitSource);
      }, 2000)

    } catch (err) {
      console.error('Error during init:', err);
    }

  }, [checkVisiter]);

  return (
    <div className="relative min-h-screen overflow-x-clip">
      <div aria-hidden className="ambient" />
        <ScrollProgress />
      <Header />
       <main>
        <HomeMine />
        <WavePopup />
        <Divider />
        <About />
        <Divider />
        <Skills />
        <Divider />
        <Resume />
        <Divider />
        <Projects />
        <Divider />
        <Contact />
        {/* <HobbiesSection /> */}
        {/* <Footer /> */}
        {/* <TestComponent /> */}
      </main>
      <Footer />
    </div>
  );
}
