import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, useSpring, AnimatePresence } from 'framer-motion';
import { 
  ShoppingBag, 
  Menu, 
  X, 
  ArrowRight, 
  ArrowUpRight,
  Maximize2,
  Scan,
  Globe,
  Layers
} from 'lucide-react';

// --- Custom Components ---

const StackingCard = ({ item, index, total, scrollYProgress }) => {
  const start = index / total;
  const end = (index + 1) / total;
  
  // Scale down slightly as the next card comes in
  const scale = useTransform(scrollYProgress, [start, end], [1, 0.9]);
  const opacity = useTransform(scrollYProgress, [start, end], [1, 0.8]);
  
  return (
    <motion.div 
      style={{ 
        scale, 
        opacity,
        top: `calc(10% + ${index * 40}px)` 
      }}
      className="sticky h-[70vh] w-full rounded-[40px] overflow-hidden bg-[#1a1a1a] border border-white/5 shadow-2xl flex flex-col md:flex-row items-stretch"
    >
      <div className="flex-1 p-8 md:p-16 flex flex-col justify-between">
        <div>
          <span className="text-blue-500 font-mono text-sm tracking-tighter mb-4 block">SERIES_00{index + 1}</span>
          <h3 className="text-4xl md:text-6xl font-bold tracking-tighter mb-6">{item.title}</h3>
          <p className="text-gray-400 max-w-sm leading-relaxed text-lg">{item.description}</p>
        </div>
        <div className="flex gap-4">
          <button className="px-8 py-4 bg-white text-black font-bold rounded-full text-sm uppercase tracking-widest hover:bg-blue-500 transition-colors">
            Shop Now
          </button>
          <button className="p-4 rounded-full border border-white/10 hover:bg-white/5 transition-colors">
            <ArrowUpRight size={20} />
          </button>
        </div>
      </div>
      <div className="flex-1 relative overflow-hidden">
        <img 
          src={item.image} 
          alt={item.title} 
          className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
        />
      </div>
    </motion.div>
  );
};

const App = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const containerRef = useRef(null);
  const stackRef = useRef(null);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });
  
  const { scrollYProgress: stackProgress } = useScroll({
    target: stackRef,
    offset: ["start start", "end end"]
  });

  const products = [
    {
      title: "TITAN ECHO",
      description: "Machined from a single block of grade-5 aerospace titanium. Weightless strength for the modern vanguard.",
      image: "https://images.unsplash.com/photo-1577803645773-f96470509666?auto=format&fit=crop&q=80&w=1200"
    },
    {
      title: "COBALT NOIR",
      description: "Deep polarized lenses with 4K clarity technology. Engineered to neutralize glare in high-altitude environments.",
      image: "https://images.unsplash.com/photo-1509100104048-6373f65cd551?auto=format&fit=crop&q=80&w=1200"
    },
    {
      title: "AURORA GEN-2",
      description: "Photochromic adaptation that reacts to light intensity in milliseconds. The ultimate crossover for day and night.",
      image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&q=80&w=1200"
    }
  ];

  return (
    <div className="bg-[#050505] text-white selection:bg-blue-500 font-sans antialiased overflow-x-hidden">
      
      {/* Dynamic Nav */}
      <nav className="fixed top-0 w-full z-[100] px-6 py-8 mix-blend-difference">
        <div className="max-w-[1800px] mx-auto flex justify-between items-center">
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-xl font-black tracking-[-0.05em]"
          >
            OPTIC VOGUE Studio™
          </motion.div>
          
          <div className="hidden md:flex gap-12 text-[10px] uppercase tracking-[0.3em] font-bold">
            <a href="#lab" className="hover:text-blue-500 transition-colors">Laboratory</a>
            <a href="#archive" className="hover:text-blue-500 transition-colors">Archive</a>
            <a href="#bespoke" className="hover:text-blue-500 transition-colors">Bespoke</a>
          </div>

          <div className="flex gap-6 items-center">
            <button className="text-[10px] uppercase tracking-widest font-bold border border-white/20 px-6 py-2 rounded-full hover:bg-white hover:text-black transition-all">
              Cart (0)
            </button>
            <button  onClick={() => setIsMenuOpen(true)} className="p-2 hover:cursor-pointer">
              <Menu size={24} />
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section - Oversized Typography */}
      <section className="relative h-screen flex flex-col justify-center items-center px-6 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <motion.div 
            style={{ y: useTransform(smoothProgress, [0, 1], [0, 200]) }}
            className="w-full h-full opacity-40 grayscale "
          >
            <img 
              src="https://images.unsplash.com/photo-1591076482161-42ce6da69f67?auto=format&fit=crop&q=80&w=2000" 
              alt="Hero" 
              className="w-full h-full object-cover"
            />
          </motion.div>
        </div>

        <div className="relative z-10 w-full max-w-[1800px]">
          <motion.h1 
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
            className="text-[15vw] font-black leading-[0.8] tracking-tighter text-center"
          >
            OBJECTS <br/> <span className="text-blue-500">OF SIGHT</span>
          </motion.h1>
          
          <div className="mt-20 flex flex-col md:flex-row justify-between items-end gap-10">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
              className="max-w-xs text-sm uppercase tracking-widest text-gray-500"
            >
              CRAFTED IN THE HEART OF BERLIN. <br/> ENGINEERED FOR THE EDGE OF HUMAN VISION.
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.7 }}
              className="flex gap-4"
            >
              <button className="h-16 w-16 rounded-full border border-white/20 flex items-center justify-center hover:bg-blue-500 transition-colors group">
                <ArrowRight className="-rotate-45 group-hover:rotate-0 transition-transform" />
              </button>
              <button className="px-10 h-16 rounded-full bg-white text-black font-bold uppercase text-xs tracking-widest">
                Discover the series
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Horizontal Stats Marquee */}
      <div className="py-10 border-y border-white/10 overflow-hidden flex whitespace-nowrap bg-white text-black uppercase font-black tracking-tighter text-2xl">
        {[...Array(10)].map((_, i) => (
          <motion.div 
            key={i}
            animate={{ x: [0, -100 + "%"] }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="flex items-center px-4"
          >
            <span>Aerospace Titanium</span>
            <div className="w-4 h-4 bg-blue-500 rounded-full mx-8" />
            <span>Ultraviolet Protection</span>
            <div className="w-4 h-4 bg-blue-500 rounded-full mx-8" />
            <span>Berlin Crafted</span>
            <div className="w-4 h-4 bg-blue-500 rounded-full mx-8" />
          </motion.div>
        ))}
      </div>

      {/* Stacking Sections - The "Modern" Part */}
      <section ref={stackRef} className="relative px-6 py-24 bg-[#0a0a0a]">
        <div className="max-w-[1400px] mx-auto">
          <div className="mb-32 flex flex-col md:flex-row justify-between items-start md:items-end">
            <h2 className="text-6xl md:text-8xl font-bold tracking-tighter">THE CORE <br/> ARCHIVE</h2>
            <p className="text-gray-500 max-w-sm mb-4">A legacy of precision. Each frame is a statement of intent, balancing brutalist aesthetics with ergonomic grace.</p>
          </div>

          <div className="relative space-y-[20vh] pb-[20vh]">
            {products.map((item, idx) => (
              <StackingCard 
                key={idx} 
                item={item} 
                index={idx} 
                total={products.length} 
                scrollYProgress={stackProgress} 
              />
            ))}
          </div>
        </div>
      </section>

      {/* Grid Specs Section */}
      <section className="py-32 px-6 bg-black">
        <div className="max-w-[1800px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-1">
          {[
            { icon: <Scan />, title: "Precision Fit", desc: "AI-driven facial mapping for 0.01mm frame accuracy." },
            { icon: <Globe />, title: "Eco Origin", desc: "98% recycled acetate and sustainable supply chains." },
            { icon: <Layers />, title: "Multi-Coat", desc: "12-layer nanocarbon coating for scratch immunity." }
          ].map((spec, i) => (
            <div key={i} className="p-16 bg-[#0a0a0a] hover:bg-blue-600 transition-colors duration-500 group">
              <div className="mb-10 text-blue-500 group-hover:text-white transition-colors">{spec.icon}</div>
              <h4 className="text-3xl font-bold mb-6 tracking-tight">{spec.title}</h4>
              <p className="text-gray-500 group-hover:text-blue-100 transition-colors leading-relaxed">{spec.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Dark Minimal CTA */}
      <section className="h-[80vh] flex items-center justify-center relative overflow-hidden">
         <motion.div 
            style={{ 
              scale: useTransform(smoothProgress, [0.8, 1], [0.8, 1.2]),
              opacity: useTransform(smoothProgress, [0.8, 1], [0.1, 0.4])
            }}
            className="absolute inset-0 flex items-center justify-center font-black text-[30vw] tracking-tighter opacity-10 leading-none select-none"
         >
            VOGUE
         </motion.div>
         
         <div className="relative z-10 text-center">
            <h2 className="text-5xl md:text-8xl font-black mb-12 tracking-tighter">JOIN THE VIEW</h2>
            <div className="flex justify-center gap-6">
               <button className="px-12 py-5 bg-blue-600 rounded-full font-bold uppercase tracking-widest text-sm hover:scale-105 transition-transform">
                  Enter the Studio
               </button>
            </div>
         </div>
      </section>

      {/* Simple Studio Footer */}
      <footer className="py-20 px-6 border-t border-white/5 bg-[#050505]">
        <div className="max-w-[1800px] mx-auto flex flex-col md:flex-row justify-between gap-20">
          <div className="flex-1">
            <div className="text-2xl font-black tracking-tighter mb-10">OPTIC VOGUE</div>
            <div className="flex gap-12 text-sm text-gray-500">
               <div className="space-y-4">
                  <p className="font-bold text-white uppercase text-xs tracking-widest">General</p>
                  <p>Inquiries</p>
                  <p>Press Kit</p>
                  <p>Retailers</p>
               </div>
               <div className="space-y-4">
                  <p className="font-bold text-white uppercase text-xs tracking-widest">Connect</p>
                  <p>Instagram</p>
                  <p>Are.na</p>
                  <p>Twitter</p>
               </div>
            </div>
          </div>
          
          <div className="flex-1 md:text-right flex flex-col justify-between">
            <h3 className="text-3xl md:text-5xl font-light italic text-gray-400">See what others cannot.</h3>
            <div className="mt-20 text-[10px] uppercase tracking-[0.5em] text-gray-600">
              © 2024 Optic Vogue Studio GMBH — All Rights Reserved
            </div>
          </div>
        </div>
      </footer>

      {/* Navigation Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ clipPath: 'circle(0% at 90% 10%)' }}
            animate={{ clipPath: 'circle(150% at 90% 10%)' }}
            exit={{ clipPath: 'circle(0% at 90% 10%)' }}
            transition={{ duration: 0.8, ease: [0.85, 0, 0.15, 1] }}
            className="fixed inset-0 bg-blue-600 z-[200] flex flex-col justify-center px-12 md:px-32"
          >
            <button onClick={() => setIsMenuOpen(false)} className="absolute top-10 right-10 p-4 bg-black/10 rounded-full hover:cursor-pointer">
              <X size={32} />
            </button>
            
            <div className="space-y-6">
              {['Collection', 'Vision', 'Bespoke', 'Contact'].map((label, i) => (
                <motion.div 
                  key={label}
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + (i * 0.1) }}
                  className="text-6xl md:text-9xl font-black tracking-tighter group cursor-pointer"
                >
                  <span className="text-white/40 group-hover:text-white transition-colors duration-300">0{i+1}</span>
                  <span className="ml-8">{label}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default App;