"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Battery, Wind, Gauge, Zap } from "lucide-react";

const specs = [
  { id: 1, title: "0-60 MPH", value: "1.9s", icon: Zap },
  { id: 2, title: "Top Speed", value: "250 mph", icon: Gauge },
  { id: 3, title: "Range", value: "520 mi", icon: Battery },
  { id: 4, title: "Drag Coefficient", value: "0.20", icon: Wind },
];

export default function AboutSection() {
  return (
    <section className="py-32 bg-black relative w-full border-t border-neutral-900 border-b overflow-hidden">
      <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        {/* Text Content */}
        <div>
          <motion.h2 
            className="text-4xl md:text-5xl font-bold text-white mb-6"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Engineering <br />
            <span className="text-[var(--color-accent)] tracking-widest">Masterpiece</span>
          </motion.h2>
          
          <motion.p 
            className="text-neutral-400 text-lg leading-relaxed mb-10"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Powered by a revolutionary solid-state battery system and tri-motor all-wheel drive, the Aura V9 redefines what's possible. Experience instant torque and unparalleled handling dynamics thanks to our active aerodynamic surfaces.
          </motion.p>
          
          <div className="grid grid-cols-2 gap-8">
            {specs.map((spec, idx) => {
              const Icon = spec.icon;
              return (
                <motion.div 
                  key={spec.id}
                  className="flex flex-col gap-2"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.3 + idx * 0.1 }}
                >
                  <Icon className="text-[var(--color-accent)] w-8 h-8 mb-2" />
                  <span className="text-3xl font-black text-white">{spec.value}</span>
                  <span className="text-sm tracking-wider text-neutral-500 uppercase">{spec.title}</span>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Image / Engine visual */}
        <motion.div 
          className="relative h-[600px] w-full rounded-2xl overflow-hidden border border-neutral-800"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <Image
            src="/images/about_engine.png"
            alt="Engine Details"
            fill
            className="object-cover"
          />
          {/* Overlay grid pattern or tech-look */}
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 mix-blend-overlay"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-transparent to-transparent"></div>
        </motion.div>

      </div>
    </section>
  );
}
