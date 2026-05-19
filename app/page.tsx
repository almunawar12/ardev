import Navbar from "@/components/Navbar";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import FeaturedProjects from "@/components/sections/FeaturedProjects";
import MoreProjects from "@/components/sections/MoreProjects";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <div className="h-px bg-gradient-to-r from-transparent via-[#1e293b] to-transparent" />
        <About />
        <div className="h-px bg-gradient-to-r from-transparent via-[#1e293b] to-transparent" />
        <FeaturedProjects />
        <MoreProjects />
        <Contact />
      </main>
    </>
  );
}
