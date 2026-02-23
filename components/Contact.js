"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

export default function Contact() {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(""); // "success" or "error"

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const formData = {
      name: e.target.name.value,
      email: e.target.email.value,
      message: e.target.message.value,
    };

    try {
      const res = await fetch("/api/send", {
        method: "POST",
        body: JSON.stringify(formData),
        headers: { "Content-Type": "application/json" },
      });

      if (res.ok) {
        setStatus("success");
        e.target.reset();
      } else {
        setStatus("error");
      }
    } catch (err) {
      setStatus("error");
    } finally {
      setLoading(false);
      setTimeout(() => setStatus(""), 5000); 
    }
  };

  return (
    <section 
      id="contact" 
      /* REDUCED TOP SPACE: 
         'pt-6' on mobile (24px) instead of 'py-24' (96px).
         'md:pt-32' keeps it looking good on desktop.
      */
      className="relative min-h-fit w-full pt-6 pb-20 md:pt-32 md:pb-32 bg-transparent flex flex-col items-center justify-start overflow-hidden"
    >
      
      {/* Header - REDUCED MARGIN BOTTOM: 'mb-8' for mobile */}
      <div className="text-center mb-8 md:mb-24 z-10 px-4 pointer-events-none">
        <h2 className="text-4xl md:text-7xl font-black text-white uppercase tracking-tighter italic">
          Start a <span className="text-blue-500">Connection</span>
        </h2>
        <div className="h-1.5 w-24 bg-blue-600 mx-auto mt-4 rounded-full shadow-[0_0_15px_rgba(37,99,235,0.5)]" />
        
        <p className="text-zinc-500 font-mono text-[10px] mt-6 uppercase tracking-[0.4em]">
          Mehakveer_Singh // Terminal_Session: Active
        </p>
      </div>

      <div className="relative max-w-6xl w-full px-6 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-20 items-start">
        
        {/* Left Side: Contact Info & Status */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="space-y-8 md:space-y-10"
        >
          <div>
            <h3 className="text-2xl font-bold text-white mb-4">Digital Footprint</h3>
            <p className="text-zinc-400 text-sm md:text-base leading-relaxed max-w-md">
              Currently based in <span className="text-white">Ludhiana, Punjab</span>. 
              Open to collaborations on AI-driven platforms, MERN stack development, and innovative tech solutions.
            </p>
          </div>

          <div className="flex flex-col gap-4">
            <a href="mailto:mehakveersingh@example.com" className="group flex items-center gap-4 p-5 bg-white/5 border border-white/10 rounded-3xl hover:bg-blue-600/10 hover:border-blue-500/50 transition-all">
              <div className="w-12 h-12 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-500 group-hover:scale-110 transition-transform">
                ✉️
              </div>
              <div>
                <p className="text-[10px] text-zinc-500 uppercase font-bold tracking-widest">Email</p>
                <p className="text-white text-sm md:text-base font-medium">mehakveersingh@example.com</p>
              </div>
            </a>

            <a href="https://www.linkedin.com/in/mehakveer-singh-1b116127a/" target="_blank" className="group flex items-center gap-4 p-5 bg-white/5 border border-white/10 rounded-3xl hover:bg-blue-600/10 hover:border-blue-500/50 transition-all">
              <div className="w-12 h-12 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-500 group-hover:scale-110 transition-transform">
                🔗
              </div>
              <div>
                <p className="text-[10px] text-zinc-500 uppercase font-bold tracking-widest">LinkedIn</p>
                <p className="text-white text-sm md:text-base font-medium">linkedin.com/in/mehakveersingh</p>
              </div>
            </a>
          </div>

          <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-emerald-500/10 border border-emerald-500/20 rounded-full">
            <div className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-pulse" />
            <span className="text-[10px] font-black text-emerald-500 uppercase tracking-[0.2em]">Available for New Projects</span>
          </div>
        </motion.div>

        {/* Right Side: Contact Form (The "Terminal") */}
        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="bg-[#0d1117]/80 backdrop-blur-md border border-white/10 p-8 md:p-10 rounded-[2.5rem] shadow-2xl relative"
        >
          <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest ml-1">Identity</label>
                <input name="name" type="text" required placeholder="Your Name" className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white text-sm focus:outline-none focus:border-blue-500 transition-colors" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest ml-1">Secure Email</label>
                <input name="email" type="email" required placeholder="email@address.com" className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white text-sm focus:outline-none focus:border-blue-500 transition-colors" />
              </div>
            </div>
            
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest ml-1">Message Payload</label>
              <textarea name="message" rows="4" required placeholder="How can we collaborate?" className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white text-sm focus:outline-none focus:border-blue-500 transition-colors resize-none"></textarea>
            </div>

            <button 
              disabled={loading}
              className="w-full py-5 bg-blue-600 hover:bg-blue-500 text-white font-black rounded-2xl text-[10px] md:text-xs uppercase tracking-[0.4em] shadow-lg shadow-blue-900/40 transition-all active:scale-[0.98] disabled:opacity-50"
            >
              {loading ? "Transmitting..." : "Transmit Message"}
            </button>

            <AnimatePresence>
              {status === "success" && (
                <motion.p initial={{opacity:0, y:10}} animate={{opacity:1, y:0}} className="text-emerald-500 text-[10px] font-bold uppercase text-center tracking-widest">
                  ✓ Transmission Received Successfully
                </motion.p>
              )}
              {status === "error" && (
                <motion.p initial={{opacity:0, y:10}} animate={{opacity:1, y:0}} className="text-red-500 text-[10px] font-bold uppercase text-center tracking-widest">
                  ⚠ Error: Packet Loss Detected
                </motion.p>
              )}
            </AnimatePresence>
          </form>
        </motion.div>
      </div>

      <div className="h-10 w-full" />
    </section>
  );
}