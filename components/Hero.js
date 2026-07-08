"use client";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section 
      id="hero"
      className="relative w-full flex flex-col items-start justify-start bg-transparent overflow-hidden px-6 sm:px-10"
    >
      
      {/* KINETIC BACKGROUND */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden whitespace-nowrap opacity-[0.03]">
        <motion.h2
          animate={{ x: [0, -1000] }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="text-[20vw] font-black uppercase italic text-white"
        >
          WELCOME TO MEHAK'S SPACE • WELCOME TO MEHAK'S SPACE •&nbsp;
        </motion.h2>
      </div>

      {/* CONTAINER: 
          - Changed pt-24 (mobile) to md:pt-48 (desktop).
          - This '48' (192px) provides a premium, spacious feel for lg screens
            without letting the browser force a center-gap.
      */}
      <div className="relative z-10 w-full max-w-7xl mx-auto pt-24 pb-10 md:pt-48 md:pb-20">
        <div className="flex flex-col items-start gap-2">
          
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-blue-500 font-mono text-[9px] md:text-sm uppercase tracking-[0.4em] mb-2"
          >
            [ System.Initialize: Welcome to Mehak's Space ]
          </motion.p>

          <motion.div
            initial={{ x: -30, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: "circOut" }}
          >
            <h1
              className="text-[clamp(3.2rem,15vw,8.5rem)] font-black leading-[0.85] tracking-tighter text-white uppercase whitespace-nowrap"
              style={{
                transform: "skewX(-10deg)",
                paddingRight: "0.8em", 
              }}
            >
              MEHAK
              <br />
              <span className="text-transparent bg-clip-text bg-linear-to-r from-blue-600 to-cyan-500 inline-block">
                SINGH
              </span>
            </h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="md:ml-[8%] mt-6 md:mt-10 max-w-xl"
          >
            <p className="text-base md:text-2xl text-zinc-400 font-light leading-snug">
              Building <span className="text-white font-bold italic">intelligent interfaces</span> and robust architectures.
            </p>

            <div className="mt-8 md:mt-12 flex items-center gap-8">
              <a
                href="/Resume updated.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative text-white uppercase font-black text-[10px] md:text-sm tracking-[0.3em] italic no-underline"
              >
                Look Resume
                <div className="h-0.5 w-full bg-blue-600 scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500 mt-1" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* TERMINAL DECORATION */}
      <div className="hidden md:block pb-10 pl-4">
        <div className="text-[10px] font-mono text-zinc-600">
          <p>LOC: 30.9010° N, 75.8573° E</p>
        </div>
      </div>
    </section>
  );
}