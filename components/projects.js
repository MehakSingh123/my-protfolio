"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

// ... (projects array stays exactly the same)
const projects = [
    {
        id: 1,
        title: "Red Cross Society",
        desc: "A full-scale platform for the Red Cross Society to manage blood donations and emergency relief.",
        longDesc: "Developed a comprehensive web solution for the Red Cross Society focusing on real-time blood availability tracking, emergency response coordination, and secure donor registration. The platform features an interactive map for locating local chapters and a streamlined portal for volunteer management.",
        tech: ["HTML", "Node.js", "MongoDB", "Google Maps API"],
        color: "bg-red-950", 
        image: "/red.png", 
      },
  {
    id: 2,
    title: "HackHive",
    desc: "A web-based platform offering pre-installed ethical hacking tools within isolated Docker containers.",
    longDesc: "HackHive provides a secure, sandboxed environment for security researchers. It features real-time output logs, intelligent command suggestions via AI, and modular container management. Built to be beginner-friendly while maintaining professional-grade toolsets like Nmap and Gobuster.",
    tech: ["Next.js", "Tailwind", "Docker", "Groq API"],
    color: "bg-zinc-900",
    image: "/hackhive.png", 
  },
  {
    id: 3,
    title: "Token Lender",
    desc: "A decentralized peer-to-peer lending protocol for crypto assets with automated smart contracts.",
    longDesc: "Token Lender leverages Solidity smart contracts to facilitate trustless borrowing and lending. It features automated collateral management, real-time interest rate calculations, and a seamless Web3 dashboard for tracking active positions.",
    tech: ["Next.js","Tailwind","Mongodb","Postgresql","Render API"],
    color: "bg-blue-900",
    image: "/tokenlender.png",
  },
  {
    id: 4,
    title: "Plant Detection",
    desc: "AI-powered web app for plant leaf disease detection using deep learning.",
    longDesc: "Integrated deep learning-based image classification using PyTorch. The system provides real-time predictions and intelligent remedy suggestions via Gemini API, helping farmers identify and treat crop diseases instantly.",
    tech: ["Python", "PyTorch", "Flask", "React"],
    color: "bg-emerald-900",
    image: "/plant.png",
  },
  {
    id: 5,
    title: "Wanderlust",
    desc: "A platform that connects travelers with unique accommodations globally.",
    longDesc: "Led full-stack development with integrated personalized search, map location visualization, and secure user authentication. Built with a focus on high-performance data fetching and responsive UI/UX.",
    tech: ["MongoDB", "Express", "Node.js", "HTML"],
    color: "bg-orange-800",
    image: "/wanderlust.png",
  }
];

export default function Projects() {
  const [index, setIndex] = useState(0);
  const [selectedProject, setSelectedProject] = useState(null);

  const nextProject = (e) => {
    e.stopPropagation();
    setIndex((prev) => (prev + 1) % projects.length);
  };

  return (
    <section 
      id="projects" 
      /* UPDATED PADDING:
         - 'pt-6' keeps it tight on small screens.
         - 'md:pt-48' adds that requested "little extra" space for desktop/lg screens.
         - Removed 'py-20' to control top and bottom independently.
      */
      className="relative min-h-fit w-full flex flex-col items-center justify-start pt-6 md:pt-48 pb-20 md:pb-32 bg-transparent overflow-hidden"
    >
      
      {/* Header - All styling preserved */}
      <div className="text-center mb-16 md:mb-24 z-10 pointer-events-none">
        <h2 className="text-4xl md:text-7xl font-black text-white uppercase tracking-tighter italic">
          Featured <span className="text-blue-500">Works</span>
        </h2>
        <div className="h-1.5 w-24 bg-blue-600 mx-auto mt-4 rounded-full shadow-[0_0_15px_rgba(37,99,235,0.5)]" />
      </div>

      {/* --- PROJECT DECK (All logic & z-index preserved) --- */}
      <div className="relative w-75 h-100 md:w-[320px] md:h-105 flex items-center justify-center">
        <AnimatePresence mode="popLayout">
          {projects.map((project, i) => {
            const distance = (i - index + projects.length) % projects.length;
            if (distance > 2) return null; 

            return (
              <motion.div
                key={project.id}
                onClick={nextProject}
                style={{ zIndex: projects.length - distance, transformOrigin: "bottom center" }}
                initial={{ opacity: 0, scale: 0.8, y: 50 }}
                animate={{
                  opacity: 1 - distance * 0.35,
                  scale: 1 - distance * 0.1,
                  y: distance * -20,
                  rotateX: distance * -10,
                }}
                exit={{ x: 500, rotate: 25, opacity: 0 }}
                className={`absolute w-full h-full rounded-[2.5rem] p-8 shadow-2xl border border-white/10 ${project.color} bg-opacity-95 backdrop-blur-xl flex flex-col justify-center text-center cursor-pointer overflow-hidden`}
              >
                <div className="absolute inset-0 bg-linear-to-b from-white/5 via-transparent to-black/20" />
                
                <div className="relative z-20 flex flex-col items-center">
                  <span className="text-[10px] font-mono text-blue-500 mb-4 block tracking-[0.5em] font-bold uppercase opacity-80">
                    Project // 0{project.id}
                  </span>
                  
                  <h3 className="text-3xl md:text-4xl font-black text-white uppercase italic leading-none mb-6 tracking-tighter">
                    {project.title}
                  </h3>
                  
                  <p className="text-white/70 text-xs md:text-sm mb-8 leading-relaxed max-w-[90%]">
                    {project.desc}
                  </p>
                  
                  <button 
                    onClick={(e) => { e.stopPropagation(); setSelectedProject(project); }}
                    className="px-6 py-3 bg-white text-black font-black rounded-xl text-[10px] uppercase tracking-widest hover:bg-blue-600 hover:text-white transition-all duration-300 shadow-xl"
                  >
                    Read More
                  </button>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {/* --- MODAL (Functionality preserved) --- */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-100 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            />

            <motion.div 
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              className="relative w-full max-w-2xl max-h-[85vh] bg-[#0d1117] rounded-xl overflow-hidden shadow-2xl border border-white/10 flex flex-col"
            >
              <div className="h-12 bg-[#161b22] border-b border-white/5 flex items-center justify-between px-4 shrink-0">
                <div className="flex gap-2 items-center">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-[#ff5f56]" />
                    <div className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
                    <div className="w-3 h-3 rounded-full bg-[#27c93f]" />
                  </div>
                  <span className="ml-3 text-[10px] font-medium text-zinc-500 font-mono tracking-tight uppercase">
                    {selectedProject.title} / source
                  </span>
                </div>
                <button onClick={() => setSelectedProject(null)} className="text-zinc-500 hover:text-white transition-colors p-2">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M18 6L6 18M6 6l12 12"/></svg>
                </button>
              </div>

              <div className="flex-1 overflow-y-auto bg-[#0d1117]">
                <div className="relative aspect-video w-full bg-zinc-950 border-b border-white/5">
                  <img src={selectedProject.image} alt={selectedProject.title} className="w-full h-full object-cover object-top" />
                </div>
                <div className="p-8 md:p-10 flex flex-col">
                  <h3 className="text-3xl font-bold text-white mb-4 tracking-tight">{selectedProject.title}</h3>
                  <p className="text-zinc-400 text-sm md:text-base leading-relaxed mb-6">{selectedProject.longDesc}</p>
                  <ul className="space-y-4">
                     <li className="flex items-start gap-3">
                        <span className="text-blue-500 font-bold">•</span>
                        <p className="text-zinc-300 text-sm leading-snug">Built using <span className="text-white font-medium">{selectedProject.tech.join(", ")}</span>.</p>
                     </li>
                  </ul>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <div className="h-20 w-full" />
    </section>
  );
}