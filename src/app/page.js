"use client"
import AboutMeSection from "@/components/AboutMeSection";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import Navbar from "@/components/Navbar";
import ProjectSection from "@/components/ProjectSection";

export default function Home() {
  return (

    <div className="flex min-h-screen flex-col bg-[#121212] w-full">
      <Navbar/>
    <div className="mx-auto w-full max-w-screen-xl px-4 sm:px-6 lg:px-12 py-4">
   <HeroSection/>

  <section id="about" className="scroll-mt-24">
  <AboutMeSection />
</section>



   <section id="projects" className="scroll-mt-24">
  <ProjectSection />
</section>

   <section id="contact" className="scroll-mt-24">
</section>

 <section id="chatbot" className="scroll-mt-24">
</section>

   </div>  
   <div className="mx-auto w-full max-w-screen-xl px-4 sm:px-6 lg:px-12">
     <Footer/>
   </div>
    </div>
  );
}
