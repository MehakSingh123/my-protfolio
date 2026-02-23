"use client";
import { motion } from "framer-motion";

const journey = [
  {
    type: "work",
    title: "District Technological Intern",
    location: "Office of the Deputy Commissioner, Ludhiana",
    period: "Jan 2026 - Present",
    desc: "Working on-site under the District Magistrate to implement technological solutions for administrative efficiency and public service delivery.",
    color: "text-blue-400",
    bg: "bg-blue-500/10"
  },
  {
    type: "training",
    title: "Full Stack MERN Developer",
    location: "Apna College",
    period: "2024 - 2025",
    desc: "Comprehensive certification in MongoDB, Express.js, React, and Node.js. Mastered modern web architecture and scalable application design.",
    color: "text-orange-400",
    bg: "bg-orange-500/10"
  },
  {
    type: "training",
    title: "Industrial Training: Artificial Intelligence",
    location: "Techversys Solutions",
    period: "June 2025 - July 2025",
    desc: "Worked under Mr. Nikhil Kumar on AI projects, demonstrating professional aptitude in machine learning models and intelligent systems.",
    color: "text-purple-400",
    bg: "bg-purple-500/10"
  }
];

export default function Experience() {
  return (
    <section 
      id="experience" 
      /* FIX: Changed min-h-screen to min-h-fit. 
         This stops the section from stretching to fill the entire 1442px height. 
      */
      className="relative min-h-fit w-full py-20 md:py-32 bg-transparent flex flex-col items-center justify-start"
    >
      
      {/* Header */}
      <div className="text-center mb-16 md:mb-24 z-10 px-4 pointer-events-none">
        <h2 className="text-4xl md:text-7xl font-black text-white uppercase tracking-tighter italic">
          Professional <span className="text-blue-500">Journey</span>
        </h2>
        {/* Added blue bar for design consistency across all sections */}
        <div className="h-1.5 w-24 bg-blue-600 mx-auto mt-4 rounded-full shadow-[0_0_15px_rgba(37,99,235,0.5)]" />
        
        <p className="text-zinc-500 font-mono text-[10px] mt-6 uppercase tracking-[0.4em]">
          Mehak_Singh // Experience_Log.sys
        </p>
      </div>

      <div className="relative max-w-5xl w-full px-6">
        {/* Central Axis Line */}
        <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-linear-to-b from-blue-500/50 via-white/10 to-transparent md:-translate-x-1/2" />

        <div className="space-y-16 md:space-y-24">
          {journey.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              className={`relative flex flex-col md:flex-row items-center ${
                index % 2 === 0 ? "md:flex-row-reverse" : ""
              }`}
            >
              {/* Timeline Glowing Node */}
              <div className="absolute left-2 md:left-1/2 w-12 h-12 flex items-center justify-center md:-translate-x-1/2 z-20">
                <div className="w-3 h-3 rounded-full animate-pulse shadow-[0_0_15px_rgba(255,255,255,0.5)] bg-white" />
              </div>

              {/* Information Card */}
              <div className="w-full md:w-[45%] ml-16 md:ml-0">
                <motion.div 
                  whileHover={{ y: -5, scale: 1.01 }}
                  className="bg-[#0d1117]/80 border border-white/10 p-7 rounded-[2.5rem] relative overflow-hidden group shadow-2xl backdrop-blur-md"
                >
                  <div className={`inline-block px-4 py-1.5 rounded-full mb-5 text-[9px] font-black uppercase tracking-widest ${item.bg} ${item.color} border border-current opacity-80`}>
                    {item.type === 'work' ? '💼 Professional Exp' : '🎓 Technical Training'}
                  </div>

                  <span className="block text-zinc-500 font-mono text-[11px] mb-2">{item.period}</span>
                  
                  <h3 className="text-2xl font-bold text-white mb-1 group-hover:text-blue-400 transition-colors leading-tight">
                    {item.title}
                  </h3>
                  
                  <p className="text-blue-500 font-bold text-xs mb-4 uppercase tracking-wider">
                    {item.location}
                  </p>
                  
                  <p className="text-zinc-400 text-sm leading-relaxed font-medium">
                    {item.desc}
                  </p>

                  <div className={`absolute top-0 right-0 w-20 h-20 opacity-5 pointer-events-none transition-transform group-hover:scale-125 ${item.color.replace('text', 'bg')}`} 
                       style={{ clipPath: 'polygon(100% 0, 0 0, 100% 100%)' }} />
                </motion.div>
              </div>

              <div className="hidden md:block w-[45%]" />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Final Spacer */}
      <div className="h-20 w-full" />
    </section>
  );
}