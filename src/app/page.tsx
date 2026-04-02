import Hero from "@/components/Hero";
import ProductGallery from "@/components/ProductGallery";
import AboutSection from "@/components/AboutSection";
import ContactSection from "@/components/ContactSection";

export const metadata = {
  title: 'Aura V9 | The Future of Performance',
  description: 'Experience the Aura V9. A breathtaking electric hypercar with revolutionary design and engineering.',
}

export default function Home() {
  return (
    <main className="min-h-screen bg-black w-full overflow-hidden font-sans">
      <Hero />
      <ProductGallery />
      <AboutSection />
      <ContactSection />
      
      {/* Footer */}
      <footer className="py-8 bg-[#050505] text-center border-t border-neutral-900 border-opacity-50">
        <p className="text-neutral-600 text-sm tracking-widest uppercase">
          © {new Date().getFullYear()} Aura Automotive. All rights reserved.
        </p>
      </footer>
    </main>
  );
}
