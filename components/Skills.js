"use client";
import { motion } from "framer-motion";
import { useState } from "react";

const skills = [
  { name: "HTML", desc: "Structure & SEO", color: "bg-orange-600" },
  { name: "C++", desc: "Problem Solving", color: "bg-orange-700" },
  { name: "CSS", desc: "Design & Layout", color: "bg-blue-500" },
  { name: "JavaScript", desc: "Logic & Interactivity", color: "bg-yellow-500" },
  { name: "Next.js", desc: "Fullstack Framework", color: "bg-zinc-800" },
  { name: "Tailwind", desc: "Atomic Styling", color: "bg-cyan-500" },
  { name: "MongoDB", desc: "NoSQL Databases", color: "bg-green-600" },
  { name: "Express", desc: "Server-side Logic", color: "bg-gray-600" },
  { name: "MySQL", desc: "Relational Data", color: "bg-blue-700" },
];

export default function Skills() {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  // Adjusted for better mobile scaling
  const radiusX = 350; 
  const radiusY = 220; 

  return (
    <section 
      id="skills" 
      /* FIX: Changed min-h-screen to min-h-fit and justify-center to justify-start 
         This stops the section from stretching and creating the 'bottom gap' 
      */
      className="relative min-h-fit w-full flex flex-col items-center justify-start py-20 md:py-32 overflow-visible"
    >
      
      {/* --- BACKGROUND WATERMARK --- */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
        <h2 className="text-[20vw] font-black text-white/5 uppercase italic tracking-tighter">
          SKILLS
        </h2>
      </div>

      {/* --- MAIN TOP HEADING --- */}
      <div className="relative z-30 mb-16 md:mb-24 text-center pointer-events-none">
        <motion.h2 
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-5xl md:text-7xl font-black text-white uppercase tracking-tighter italic"
        >
          MY <span className="text-blue-500">SKILLS</span>
        </motion.h2>
        <div className="h-1.5 w-24 bg-blue-600 mx-auto mt-4 rounded-full shadow-[0_0_15px_rgba(37,99,235,0.5)]" />
      </div>

      {/* --- ORBIT CONTAINER --- */}
      <div 
        className="relative w-full max-w-7xl h-125 md:h-150 flex items-center justify-center z-20"
        onMouseLeave={() => setHoveredIndex(null)}
      >
        {skills.map((skill, i) => {
          const angle = (i * (360 / skills.length)) * (Math.PI / 180);
          
          const xPos = Math.cos(angle) * radiusX;
          const yPos = Math.sin(angle) * radiusY;
          
          const isHovered = hoveredIndex === i;
          const isAnythingHovered = hoveredIndex !== null;

          return (
            <motion.div
              key={i}
              onMouseEnter={() => setHoveredIndex(i)}
              animate={{ 
                /* Mobile check: if screen is small, we reduce the spread */
                x: isHovered ? 0 : xPos, 
                y: isHovered ? 0 : yPos,
                scale: isHovered ? 1.3 : 1,
                rotate: 0,
                opacity: isHovered ? 1 : isAnythingHovered ? 0.05 : 1,
                zIndex: isHovered ? 100 : 1,
              }}
              transition={{
                type: "spring",
                stiffness: 150,
                damping: 20,
              }}
              className={`absolute w-40 h-56 md:w-56 md:h-72 rounded-3xl p-6 md:p-8 shadow-2xl cursor-pointer border border-white/20 backdrop-blur-xl ${skill.color} bg-opacity-95 flex flex-col justify-between`}
              style={{
                pointerEvents: isAnythingHovered && !isHovered ? "none" : "auto",
                /* Using translation for smoother positioning on mobile emulators */
                left: '50%',
                top: '50%',
                marginLeft: '-80px', // Half of mobile width
                marginTop: '-112px', // Half of mobile height
                md: {
                  marginLeft: '-112px',
                  marginTop: '-144px'
                }
              }}
            >
              <div className="relative z-10 pointer-events-none">
                <h3 className="text-xl md:text-3xl font-black text-white leading-tight uppercase italic">
                  {skill.name}
                </h3>
                <div className="h-1 w-10 bg-white mt-3 rounded-full" />
              </div>
              
              <div className="relative z-10 pointer-events-none">
                <p className="text-white font-bold text-[10px] md:text-xs uppercase tracking-wider leading-relaxed">
                  {skill.desc}
                </p>
                <div className="mt-4 text-[9px] text-white/40 font-mono">
                  0{i + 1} // TECH-STK
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
      
      {/* Visual Spacer to ensure the next section doesn't overlap */}
      <div className="h-20 w-full" />
    </section>
  );
}