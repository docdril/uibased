import React, { useState, useEffect, useRef } from 'react';
import { 
  motion, 
  useScroll, 
  useTransform, 
  useSpring, 
  useMotionValue, 
  AnimatePresence,
  useInView
} from 'framer-motion';
import { ArrowDownRight, MoveRight, ArrowRight } from 'lucide-react';

// --- DATA & ASSETS ---
const IMAGES = {
  hero: "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?q=80&w=2564&auto=format&fit=crop",
  // Updated with highly reliable abstract 3D tech renders
  story1: "https://images.unsplash.com/photo-1614729939124-032f0b56c9ce?q=80&w=2500&auto=format&fit=crop",
  story2: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=2500&auto=format&fit=crop",
  story3: "https://images.unsplash.com/photo-1642427749670-f20e2e76ed8c?q=80&w=2500&auto=format&fit=crop",
  gallery: [
    "https://images.unsplash.com/photo-1614729939124-032f0b56c9ce?q=80&w=2500&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1642427749670-f20e2e76ed8c?q=80&w=2500&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?q=80&w=2500&auto=format&fit=crop"
  ],
  work: [
    { title: "Neural Engine v2", type: "Compute Core", img: "https://images.unsplash.com/photo-1633424160358-00566371c223?q=80&w=2000&auto=format&fit=crop" },
    { title: "Quantum Array", type: "Server Infrastructure", img: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=2000&auto=format&fit=crop" },
    { title: "Synth-OS", type: "Operating System", img: "https://images.unsplash.com/photo-1642427749670-f20e2e76ed8c?q=80&w=2000&auto=format&fit=crop" },
    { title: "Aura Network", type: "Distributed Ledger", img: "https://images.unsplash.com/photo-1614729939124-032f0b56c9ce?q=80&w=2000&auto=format&fit=crop" }
  ]
};

// --- CUSTOM HOOKS ---
const useMousePosition = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  useEffect(() => {
    const updateMousePosition = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', updateMousePosition);
    return () => window.removeEventListener('mousemove', updateMousePosition);
  }, []);
  return mousePosition;
};

// --- COMPONENTS ---

const GridBackground = () => (
  <div className="fixed inset-0 z-0 pointer-events-none opacity-[0.2]">
    <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.1)_1px,transparent_1px)] bg-[size:50px_50px] [mask-image:radial-gradient(ellipse_80%_80%_at_50%_50%,#000_20%,transparent_100%)]" />
  </div>
);

const CSS3DCore = () => (
  <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10" style={{ perspective: '1000px' }}>
    <motion.div 
      animate={{ rotateX: 360, rotateY: 360 }}
      transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
      className="w-[120%] md:w-[80%] aspect-square relative"
      style={{ transformStyle: 'preserve-3d' }}
    >
      {[...Array(8)].map((_, i) => (
        <div 
          key={i} 
          className="absolute inset-0 border border-blue-400/20 rounded-full"
          style={{ transform: `rotateX(${i * 22.5}deg) rotateY(${i * 22.5}deg)` }}
        />
      ))}
    </motion.div>
  </div>
);

const TechHUD = () => (
  <div className="absolute inset-0 pointer-events-none z-20 mix-blend-screen p-4">
    <CSS3DCore />
    {/* Scanning Line */}
    <motion.div 
      animate={{ top: ["0%", "100%", "0%"] }}
      transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
      className="absolute left-0 w-full h-[2px] bg-blue-500/50 shadow-[0_0_20px_2px_rgba(59,130,246,0.6)] z-30"
    />
    {/* Corners */}
    <div className="absolute top-4 left-4 w-8 h-8 border-t border-l border-white/50" />
    <div className="absolute top-4 right-4 w-8 h-8 border-t border-r border-white/50" />
    <div className="absolute bottom-4 left-4 w-8 h-8 border-b border-l border-white/50" />
    <div className="absolute bottom-4 right-4 w-8 h-8 border-b border-r border-white/50" />
    {/* Data readouts */}
    <div className="absolute bottom-6 right-6 text-[10px] font-mono text-white/70 text-right leading-tight">
      SYS.OP. NORMAL<br/>
      CORE_TMP: 32.4°C<br/>
      LATENCY: 0.04ms<br/>
      UPLINK: ACTIVE
    </div>
  </div>
);

const Preloader = ({ onComplete }) => {
  useEffect(() => {
    const timer = setTimeout(onComplete, 2000);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div 
      initial={{ y: 0 }}
      animate={{ y: "-100%" }}
      transition={{ duration: 1, delay: 1.5, ease: [0.76, 0, 0.24, 1] }}
      className="fixed inset-0 z-[100] bg-white flex flex-col items-center justify-center text-black"
    >
      <div className="overflow-hidden">
        <motion.h1 
          initial={{ y: "100%" }}
          animate={{ y: 0 }}
          transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
          className="text-4xl md:text-6xl font-bold tracking-tighter"
        >
          NEXUS.
        </motion.h1>
      </div>
      <motion.div 
        initial={{ width: 0 }}
        animate={{ width: "200px" }}
        transition={{ duration: 1, delay: 0.5, ease: "easeInOut" }}
        className="h-[2px] bg-black mt-8"
      />
    </motion.div>
  );
};

const NoiseOverlay = () => (
  <div 
    className="pointer-events-none fixed inset-0 z-50 h-full w-full opacity-[0.03] mix-blend-overlay"
    style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}
  />
);

const CustomCursor = ({ cursorState }) => {
  const { x, y } = useMousePosition();
  const size = cursorState === 'hover' ? 80 : 12;
  
  const cursorX = useSpring(x, { stiffness: 400, damping: 28, mass: 0.5 });
  const cursorY = useSpring(y, { stiffness: 400, damping: 28, mass: 0.5 });

  return (
    <motion.div
      className="fixed top-0 left-0 rounded-full pointer-events-none z-[99] flex items-center justify-center overflow-hidden mix-blend-difference bg-white text-black"
      animate={{
        width: size,
        height: size,
        x: cursorX.get() - size / 2,
        y: cursorY.get() - size / 2,
      }}
      transition={{ type: "spring", stiffness: 300, damping: 28, mass: 0.5 }}
      style={{ x: cursorX, y: cursorY, translateX: '-50%', translateY: '-50%' }}
    >
      <AnimatePresence>
        {cursorState === 'hover' && (
          <motion.span
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            className="text-[10px] font-bold tracking-widest uppercase"
          >
            Explore
          </motion.span>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

const Magnetic = ({ children }) => {
  const ref = useRef(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouse = (e) => {
    const { clientX, clientY } = e;
    const { height, width, left, top } = ref.current.getBoundingClientRect();
    const middleX = clientX - (left + width / 2);
    const middleY = clientY - (top + height / 2);
    setPosition({ x: middleX * 0.2, y: middleY * 0.2 });
  };

  const reset = () => setPosition({ x: 0, y: 0 });

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouse}
      onMouseLeave={reset}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: 'spring', stiffness: 150, damping: 15, mass: 0.1 }}
      className="inline-block cursor-none"
    >
      {children}
    </motion.div>
  );
};

// --- SECTIONS ---

const HeroSection = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const imageScale = useTransform(scrollYProgress, [0, 1], [0.4, 1.2]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section ref={containerRef} className="relative h-[150vh] bg-neutral-950">
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">
        
        {/* Dynamic Scaling Image with HUD */}
        <motion.div 
          style={{ scale: imageScale }}
          className="absolute w-full h-full max-w-2xl max-h-[60vh] md:max-h-[80vh] origin-center z-0 p-4 md:p-0"
        >
          <div className="w-full h-full relative overflow-hidden rounded-xl md:rounded-2xl border border-white/10 bg-neutral-900 shadow-[0_0_50px_rgba(0,0,0,0.8)]">
            <TechHUD />
            <img src={IMAGES.hero} alt="Abstract 3D core" className="w-full h-full object-cover object-center scale-110 opacity-70" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/40 mix-blend-overlay" />
          </div>
        </motion.div>

        {/* Foreground Text */}
        <motion.div 
          style={{ y: textY, opacity: textOpacity }}
          className="relative z-10 w-full px-6 md:px-12 flex flex-col justify-between h-full py-24 pointer-events-none"
        >
          <div className="flex justify-between items-start">
            <p className="text-white/60 text-sm tracking-widest uppercase font-medium max-w-xs">
              Next-Gen Computing <br/> Built for tomorrow
            </p>
            <ArrowDownRight className="text-white w-8 h-8" />
          </div>

          <div>
            <div className="overflow-hidden">
              <motion.h1 
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{ duration: 1.2, delay: 1.8, ease: [0.76, 0, 0.24, 1] }}
                className="text-[12vw] md:text-[10vw] leading-[0.8] font-bold tracking-tighter text-white uppercase mix-blend-difference"
              >
                Cognitive
              </motion.h1>
            </div>
            <div className="overflow-hidden flex items-center gap-6">
              <motion.h1 
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{ duration: 1.2, delay: 1.9, ease: [0.76, 0, 0.24, 1] }}
                className="text-[12vw] md:text-[10vw] leading-[0.8] font-bold tracking-tighter text-white/50 uppercase mix-blend-difference"
              >
                Intelligence
              </motion.h1>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

const MarqueeSection = () => {
  return (
    <div className="py-24 bg-white text-black overflow-hidden flex whitespace-nowrap">
      <motion.div
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 20, ease: "linear", repeat: Infinity }}
        className="flex gap-12 text-[8vw] font-bold tracking-tighter uppercase items-center"
      >
        <span>Neural Processing</span>
        <span className="w-4 h-4 md:w-8 md:h-8 bg-black rounded-full" />
        <span>Quantum Compute</span>
        <span className="w-4 h-4 md:w-8 md:h-8 bg-black rounded-full" />
        <span>Autonomous Systems</span>
        <span className="w-4 h-4 md:w-8 md:h-8 bg-black rounded-full" />
        <span>Neural Processing</span>
        <span className="w-4 h-4 md:w-8 md:h-8 bg-black rounded-full" />
        <span>Quantum Compute</span>
        <span className="w-4 h-4 md:w-8 md:h-8 bg-black rounded-full" />
        <span>Autonomous Systems</span>
      </motion.div>
    </div>
  );
};

const StickyStorySection = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Calculate active image index based on scroll
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    return scrollYProgress.onChange((latest) => {
      if (latest < 0.33) setActiveIndex(0);
      else if (latest < 0.66) setActiveIndex(1);
      else setActiveIndex(2);
    });
  }, [scrollYProgress]);

  const texts = [
    { title: "01. The Compute Core", body: "We engineer processing architecture that defies traditional limits. Our neural chips perform at quantum speeds, bridging the gap between artificial and biological reasoning." },
    { title: "02. The Mesh Network", body: "Connectivity is no longer linear. We deploy decentralized, self-healing data grids that route intelligence seamlessly across global infrastructure in microseconds." },
    { title: "03. The Synth Interface", body: "Hardware is meaningless without a human bridge. Our operating systems predict intent, molding the digital environment around the user's cognitive flow." }
  ];

  const images = [IMAGES.story1, IMAGES.story2, IMAGES.story3];

  return (
    <section ref={containerRef} className="relative bg-neutral-950 flex flex-col md:flex-row px-6 md:px-12 py-24 gap-12">
      {/* Sticky Left: Images */}
      <div className="w-full md:w-1/2 h-[50vh] md:h-screen sticky top-0 md:top-0 py-12 md:py-24 flex items-center justify-center">
        {/* Added background, border, and loader pulse so it still looks premium if an image fails */}
        <div className="relative w-full h-full rounded-2xl overflow-hidden bg-neutral-900 border border-white/10 shadow-[0_0_40px_rgba(0,0,0,0.5)]">
          <div className="absolute inset-0 bg-white/5 animate-pulse" />
          <AnimatePresence mode="wait">
            <motion.img
              key={activeIndex}
              src={images[activeIndex]}
              initial={{ opacity: 0, scale: 1.1 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
              className="absolute inset-0 w-full h-full object-cover z-10"
              alt={`Story ${activeIndex}`}
              // Hide the broken image icon natively if URL fails
              onError={(e) => { e.currentTarget.style.display = 'none'; }}
            />
          </AnimatePresence>
        </div>
      </div>

      {/* Scrolling Right: Text */}
      <div className="w-full md:w-1/2 py-[10vh] md:py-[50vh] flex flex-col gap-[30vh] md:gap-[70vh]">
        {texts.map((text, i) => (
          <div key={i} className="max-w-md">
            <h2 className="text-2xl md:text-4xl font-semibold mb-6 text-white">{text.title}</h2>
            <p className="text-lg md:text-xl text-white/60 leading-relaxed">{text.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

const WorkHoverSection = ({ setCursorState }) => {
  const [activeImg, setActiveImg] = useState(null);
  const { x, y } = useMousePosition();
  
  // Springs for the floating image to create a slight drag effect
  const springX = useSpring(x, { stiffness: 100, damping: 25, mass: 1 });
  const springY = useSpring(y, { stiffness: 100, damping: 25, mass: 1 });

  return (
    <section className="py-32 px-6 md:px-12 bg-neutral-950 relative overflow-hidden">
      <h2 className="text-white/40 text-sm tracking-widest uppercase mb-16">Ecosystem Products</h2>
      
      <div className="flex flex-col border-t border-white/10">
        {IMAGES.work.map((item, i) => (
          <div 
            key={i}
            onMouseEnter={() => { setActiveImg(item.img); setCursorState('hover'); }}
            onMouseLeave={() => { setActiveImg(null); setCursorState('default'); }}
            className="group flex flex-col md:flex-row md:items-center justify-between py-12 border-b border-white/10 cursor-none relative z-10"
          >
            <h3 className="text-4xl md:text-7xl font-medium tracking-tighter text-white group-hover:pl-6 transition-all duration-500 ease-[0.76,0,0.24,1]">
              {item.title}
            </h3>
            <span className="text-white/50 text-sm md:text-lg mt-4 md:mt-0 tracking-wide uppercase">
              {item.type}
            </span>
          </div>
        ))}
      </div>

      {/* Floating Image that follows cursor */}
      <motion.div
        className="fixed top-0 left-0 w-[300px] h-[400px] pointer-events-none z-40 rounded-xl overflow-hidden shadow-2xl hidden md:block"
        style={{ x: springX, y: springY, translateX: '-50%', translateY: '-50%' }}
      >
        <AnimatePresence>
          {activeImg && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.8, rotate: 5 }}
              transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
              className="w-full h-full relative"
            >
              <img src={activeImg} alt="Work preview" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-black/20" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  );
};

const HorizontalGallery = ({ setCursorState }) => {
  const targetRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: targetRef });
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-66.66%"]); // Move 2/3rds of the content left

  return (
    <section ref={targetRef} className="relative h-[300vh] bg-neutral-900">
      <div className="sticky top-0 h-screen overflow-hidden flex items-center bg-neutral-950">
        <motion.div style={{ x }} className="flex w-[300vw] h-full items-center">
          
          {/* Panel 1 */}
          <div className="w-[100vw] h-[80vh] px-12 flex items-center justify-center shrink-0" style={{ perspective: 1200 }}>
             <motion.div 
                whileHover={{ scale: 0.98, rotateY: 5 }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                className="w-full h-full relative overflow-hidden rounded-2xl group cursor-none border border-white/10 shadow-[0_0_40px_rgba(0,0,0,0.5)]"
                onMouseEnter={() => setCursorState('hover')}
                onMouseLeave={() => setCursorState('default')}
              >
                {/* Internal parallax image */}
                <motion.img 
                  style={{ x: useTransform(scrollYProgress, [0, 0.3], ["0%", "20%"]) }}
                  src={IMAGES.gallery[0]} 
                  className="absolute inset-0 w-[120%] h-full object-cover object-center opacity-80"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-700" />
                <div className="absolute inset-6 border border-white/5 rounded-xl pointer-events-none" />
             </motion.div>
          </div>

          {/* Panel 2 */}
          <div className="w-[100vw] h-[80vh] px-12 flex items-center justify-center shrink-0" style={{ perspective: 1200 }}>
             <motion.div 
                whileHover={{ scale: 0.98, rotateY: 5 }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                className="w-full h-full relative overflow-hidden rounded-2xl group cursor-none border border-white/10 shadow-[0_0_40px_rgba(0,0,0,0.5)]"
                onMouseEnter={() => setCursorState('hover')}
                onMouseLeave={() => setCursorState('default')}
              >
                <motion.img 
                  style={{ x: useTransform(scrollYProgress, [0.3, 0.6], ["-20%", "20%"]) }}
                  src={IMAGES.gallery[1]} 
                  className="absolute inset-0 w-[120%] h-full object-cover object-center opacity-80"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-700" />
                <div className="absolute inset-6 border border-white/5 rounded-xl pointer-events-none" />
             </motion.div>
          </div>

          {/* Panel 3 */}
          <div className="w-[100vw] h-[80vh] px-12 flex items-center justify-center shrink-0" style={{ perspective: 1200 }}>
             <motion.div 
                whileHover={{ scale: 0.98, rotateY: 5 }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                className="w-full h-full relative overflow-hidden rounded-2xl group cursor-none border border-white/10 shadow-[0_0_40px_rgba(0,0,0,0.5)]"
                onMouseEnter={() => setCursorState('hover')}
                onMouseLeave={() => setCursorState('default')}
              >
                <motion.img 
                  style={{ x: useTransform(scrollYProgress, [0.6, 1], ["-20%", "0%"]) }}
                  src={IMAGES.gallery[2]} 
                  className="absolute inset-0 w-[120%] h-full object-cover object-center opacity-80"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-700" />
                <div className="absolute inset-6 border border-white/5 rounded-xl pointer-events-none" />
             </motion.div>
          </div>

        </motion.div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <section className="relative h-screen bg-black text-white flex flex-col justify-end overflow-hidden pt-24" style={{ clipPath: "polygon(0% 0, 100% 0%, 100% 100%, 0 100%)" }}>
      {/* Fixed background behind content for a reveal effect */}
      <div className="fixed bottom-0 left-0 w-full h-screen -z-10 bg-white" />
      
      <div className="relative z-10 w-full h-full bg-black rounded-t-[3rem] p-6 md:p-12 flex flex-col justify-between">
        
        <div className="flex flex-col md:flex-row justify-between items-start gap-12 mt-12">
          <div className="max-w-2xl">
            <h2 className="text-5xl md:text-8xl font-bold tracking-tighter mb-8">
              DEPLOY THE <br/> FUTURE.
            </h2>
            <Magnetic>
              <button className="group relative inline-flex items-center gap-4 bg-white text-black px-8 py-5 rounded-full text-sm font-bold uppercase tracking-widest overflow-hidden cursor-none">
                <span className="relative z-10">Request Access</span>
                <MoveRight className="relative z-10 w-5 h-5 group-hover:translate-x-2 transition-transform" />
                <div className="absolute inset-0 bg-neutral-200 transform scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500 ease-[0.76,0,0.24,1]" />
              </button>
            </Magnetic>
          </div>
          
          <div className="flex gap-16 text-sm uppercase tracking-widest text-white/50 font-medium">
            <div className="flex flex-col gap-4">
              <span className="text-white mb-2">Socials</span>
              <a href="#" className="hover:text-white transition-colors cursor-none">GitHub</a>
              <a href="#" className="hover:text-white transition-colors cursor-none">Twitter (X)</a>
              <a href="#" className="hover:text-white transition-colors cursor-none">Discord</a>
            </div>
            <div className="flex flex-col gap-4">
              <span className="text-white mb-2">Terminals</span>
              <p>Silicon Valley, US</p>
              <p>Tokyo, JP</p>
            </div>
          </div>
        </div>

        <div className="w-full border-t border-white/20 pt-8 mt-12 flex justify-between items-center text-xs uppercase tracking-widest text-white/40">
          <span>© 2026 Nexus Technologies</span>
          <span>Encrypted Connection</span>
        </div>
      </div>
    </section>
  );
};

// --- MAIN APP ---

export default function App() {
  const [loading, setLoading] = useState(true);
  const [cursorState, setCursorState] = useState('default');

  useEffect(() => {
    document.body.style.cursor = 'none';
    document.body.style.backgroundColor = '#0a0a0a';
    // Prevent scroll restoration jumping
    window.history.scrollRestoration = 'manual';
    return () => { document.body.style.cursor = 'auto'; };
  }, []);

  return (
    <div className="font-sans bg-neutral-950 text-white selection:bg-white/30 selection:text-white min-h-screen relative">
      <GridBackground />
      <NoiseOverlay />
      <CustomCursor cursorState={cursorState} />
      
      <AnimatePresence mode="wait">
        {loading && <Preloader onComplete={() => setLoading(false)} />}
      </AnimatePresence>

      <header className="fixed top-0 left-0 w-full p-6 md:p-8 flex justify-between items-center z-50 mix-blend-difference pointer-events-none">
        <div className="font-bold text-xl tracking-tighter uppercase text-white pointer-events-auto">Nexus.</div>
        <div className="pointer-events-auto">
          <Magnetic>
            <button className="text-sm font-medium tracking-widest uppercase hover:opacity-70 transition-opacity cursor-none text-white">
              System
            </button>
          </Magnetic>
        </div>
      </header>

      <main className={loading ? "h-screen overflow-hidden" : ""}>
        <HeroSection />
        <MarqueeSection />
        <StickyStorySection />
        <WorkHoverSection setCursorState={setCursorState} />
        <HorizontalGallery setCursorState={setCursorState} />
        <Footer />
      </main>
    </div>
  );
}