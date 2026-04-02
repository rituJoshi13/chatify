"use client";

import { motion } from "framer-motion";

export default function ContactSection() {
  return (
    <section className="py-24 bg-black relative w-full overflow-hidden">
      <div className="container mx-auto px-6 max-w-4xl relative z-10">
        
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Reserve Your <span className="text-[var(--color-accent)]">Future</span></h2>
          <p className="text-neutral-400">Join the exclusive list of Aura owners. Secure your build spot today.</p>
        </motion.div>

        <motion.form 
          className="bg-[#0a0a0a] p-8 md:p-12 rounded-3xl border border-neutral-900 shadow-2xl"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            <div className="flex flex-col gap-2">
              <label className="text-xs uppercase tracking-widest text-neutral-500 font-bold ml-2">First Name</label>
              <input 
                type="text" 
                className="bg-transparent border-b border-neutral-800 pb-2 text-white outline-none focus:border-[var(--color-accent)] transition-colors px-2"
                placeholder="John"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-xs uppercase tracking-widest text-neutral-500 font-bold ml-2">Last Name</label>
              <input 
                type="text" 
                className="bg-transparent border-b border-neutral-800 pb-2 text-white outline-none focus:border-[var(--color-accent)] transition-colors px-2"
                placeholder="Doe"
              />
            </div>
            <div className="flex flex-col gap-2 md:col-span-2">
              <label className="text-xs uppercase tracking-widest text-neutral-500 font-bold ml-2">Email Address</label>
              <input 
                type="email" 
                className="bg-transparent border-b border-neutral-800 pb-2 text-white outline-none focus:border-[var(--color-accent)] transition-colors px-2"
                placeholder="john@example.com"
              />
            </div>
            <div className="flex flex-col gap-2 md:col-span-2">
              <label className="text-xs uppercase tracking-widest text-neutral-500 font-bold ml-2">Interest</label>
              <select className="bg-transparent border-b border-neutral-800 pb-2 text-white outline-none focus:border-[var(--color-accent)] transition-colors px-2 appearance-none">
                <option value="test-drive" className="bg-black text-white">Book a Test Drive</option>
                <option value="purchase" className="bg-black text-white">Purchase Inquiry</option>
                <option value="fleet" className="bg-black text-white">Fleet Information</option>
              </select>
            </div>
          </div>

          <button 
            type="button" 
            onClick={(e) => e.preventDefault()}
            className="w-full py-4 bg-white text-black font-black uppercase text-sm tracking-widest rounded-xl hover:bg-[var(--color-accent)] transition-colors duration-300 mt-4 glow-btn"
          >
            Submit Inquiry
          </button>
        </motion.form>
      </div>

      {/* Abstract light flare */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[var(--color-accent-glow)] rounded-full blur-[150px] opacity-20 pointer-events-none"></div>
    </section>
  );
}
