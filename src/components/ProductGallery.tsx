"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils";

const images = [
  { id: 1, src: "/images/hero_car.png", alt: "Front View", label: "01 / Front View" },
  { id: 2, src: "/images/gallery_car_1.png", alt: "Tail Light", label: "02 / Taillight Signature" },
  { id: 3, src: "/images/gallery_car_2.png", alt: "Side Profile", label: "03 / Aerodynamic Profile" },
];

export default function ProductGallery() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="py-32 bg-[#050505] relative w-full overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="mb-16 flex flex-col md:flex-row justify-between items-end">
          <motion.h2 
            className="text-4xl md:text-6xl font-bold tracking-tight text-white mb-4 md:mb-0"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            Design <span className="text-[var(--color-accent)]">Sculpted</span> <br /> 
            By Wind
          </motion.h2>
          <motion.p 
            className="text-neutral-400 max-w-md"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Every curve and surface has been engineered to reduce drag and increase downforce without compromising on the luxurious aesthetic.
          </motion.p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 min-h-[60vh]">
          {/* Main Display */}
          <motion.div 
            className="relative lg:w-2/3 h-[50vh] lg:h-auto rounded-3xl overflow-hidden group"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <Image
              src={images[activeIndex].src}
              alt={images[activeIndex].alt}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-8">
              <p className="text-white text-xl font-medium tracking-wide">
                {images[activeIndex].label}
              </p>
            </div>
          </motion.div>

          {/* Thumbnails */}
          <div className="lg:w-1/3 flex flex-row lg:flex-col gap-4">
            {images.map((img, idx) => (
              <motion.button
                key={img.id}
                onClick={() => setActiveIndex(idx)}
                className={cn(
                  "relative flex-1 h-24 lg:h-auto rounded-2xl overflow-hidden border-2 transition-all duration-300",
                  activeIndex === idx ? "border-[var(--color-accent)] opacity-100" : "border-transparent opacity-50 hover:opacity-100"
                )}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.5 + idx * 0.1 }}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover"
                />
              </motion.button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
