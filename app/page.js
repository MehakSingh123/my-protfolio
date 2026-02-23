import Scene from "../components/three/Scene";
import Hero from "../components/Hero";
import Skills from "@/components/Skills";
import Projects from "@/components/projects";
import Experience from "@/components/experiences";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
export default function Home() {
  return (
    <main className="relative">
      {/* 3D Background */}
      <Scene />

      {/* Foreground Content */}
      <Hero />
      <Skills/>
      <Projects/>
      <Experience/>
      <Contact/>
      <Footer/>
      {/* Spacer for scrolling - more sections can go here */}
     
    </main>
  );
}