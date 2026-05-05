import React, { useState, useEffect, useRef } from 'react';
import { ShoppingBag, Search, Menu, X, ArrowRight, ChevronRight, Plus } from 'lucide-react';

// --- PREMIUM SCROLL REVEAL COMPONENT ---
const FadeUp = ({ children, delay = 0, className = "" }) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`transition-all duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
      } ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

// --- CURATED PREMIUM DATA ---
const PRODUCTS = [
  { id: 1, name: "Heavyweight Box Tee", price: "$65", category: "Essentials", image: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&q=80&w=800", hover: "https://images.unsplash.com/photo-1583744368321-cb2ce5250444?auto=format&fit=crop&q=80&w=800" },
  { id: 2, name: "Wool Blend Overcoat", price: "$295", category: "Outerwear", image: "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?auto=format&fit=crop&q=80&w=800", hover: "https://images.unsplash.com/photo-1539533113208-f6df8cc8b543?auto=format&fit=crop&q=80&w=800" },
  { id: 3, name: "Pleated Trousers", price: "$145", category: "Bottoms", image: "https://images.unsplash.com/photo-1517423440428-a5a00ad493e8?auto=format&fit=crop&q=80&w=800", hover: "https://images.unsplash.com/photo-1517423568366-8b83523034fd?auto=format&fit=crop&q=80&w=800" },
  { id: 4, name: "Cashmere Knit Sweater", price: "$180", category: "Knitwear", image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=800", hover: "https://images.unsplash.com/photo-1556821839-509aa0914c8d?auto=format&fit=crop&q=80&w=800" }
];

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);

  // Elegant navbar transition
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="bg-[#FAF9F6] text-[#111111] font-sans min-h-screen selection:bg-[#111] selection:text-white">
      
      {/* --- LUXURY NAVBAR --- */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-700 ${isScrolled ? 'bg-[#FAF9F6]/90 backdrop-blur-md py-4' : 'bg-transparent py-8'} px-6 md:px-12 flex justify-between items-center`}>
        {/* Left: Menu & Search */}
        <div className="flex items-center space-x-6 w-1/3">
          <button onClick={() => setIsMenuOpen(true)} className="group flex items-center space-x-2 hover:opacity-60 transition-opacity">
            <Menu className="w-5 h-5" strokeWidth={1.5} />
            <span className="text-xs uppercase tracking-[0.2em] font-medium hidden md:block mt-0.5">Menu</span>
          </button>
          <button className="hidden md:block hover:opacity-60 transition-opacity">
            <Search className="w-5 h-5" strokeWidth={1.5} />
          </button>
        </div>
        
        {/* Center: Brand Logo (Serif for luxury feel) */}
        <div className="w-1/3 flex justify-center">
          <a href="#" className="text-2xl md:text-3xl font-serif tracking-widest uppercase text-center block">
            Maison
          </a>
        </div>
        
        {/* Right: Account & Cart */}
        <div className="flex justify-end items-center space-x-8 w-1/3 text-xs uppercase tracking-[0.2em] font-medium">
          <button className="hidden md:block hover:opacity-60 transition-opacity">Account</button>
          <button onClick={() => setCartOpen(true)} className="flex items-center space-x-2 hover:opacity-60 transition-opacity">
            <span className="hidden md:block mt-0.5">Cart (0)</span>
            <ShoppingBag className="w-5 h-5 md:hidden" strokeWidth={1.5} />
          </button>
        </div>
      </nav>

      {/* --- FULLSCREEN NAVIGATION MENU --- */}
      <div className={`fixed inset-0 z-[100] bg-[#111] text-[#FAF9F6] transition-transform duration-[800ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${isMenuOpen ? 'translate-y-0' : '-translate-y-full'}`}>
        <div className="p-8 md:p-12 flex justify-between items-center">
          <span className="text-2xl font-serif tracking-widest uppercase">Maison</span>
          <button onClick={() => setIsMenuOpen(false)} className="hover:opacity-60 transition-opacity flex items-center space-x-2 text-xs uppercase tracking-[0.2em]">
            <span>Close</span>
            <X className="w-5 h-5" strokeWidth={1.5} />
          </button>
        </div>
        <div className="flex flex-col items-center justify-center h-[70vh] space-y-8">
          {['New Arrivals', 'Collections', 'Essentials', 'Lookbook', 'Journal'].map((item, idx) => (
            <a key={idx} href="#" className="text-4xl md:text-6xl font-serif tracking-tight hover:italic hover:text-zinc-400 transition-all duration-300">
              {item}
            </a>
          ))}
        </div>
      </div>

      {/* --- CART DRAWER --- */}
      <div className={`fixed inset-0 z-[90] pointer-events-none`}>
        {/* Backdrop */}
        <div 
          className={`absolute inset-0 bg-black/20 backdrop-blur-sm transition-opacity duration-500 pointer-events-auto ${cartOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`} 
          onClick={() => setCartOpen(false)}
        />
        {/* Drawer */}
        <div className={`absolute top-0 right-0 h-full w-full md:w-[400px] bg-[#FAF9F6] shadow-2xl transition-transform duration-[800ms] ease-[cubic-bezier(0.16,1,0.3,1)] pointer-events-auto ${cartOpen ? 'translate-x-0' : 'translate-x-full'} flex flex-col`}>
          <div className="p-8 flex justify-between items-center border-b border-zinc-200">
            <span className="text-xs uppercase tracking-[0.2em] font-medium">Shopping Bag</span>
            <button onClick={() => setCartOpen(false)}><X className="w-5 h-5 hover:opacity-60 transition-opacity" strokeWidth={1.5} /></button>
          </div>
          <div className="flex-1 flex flex-col items-center justify-center text-zinc-400 p-8 text-center space-y-4">
            <ShoppingBag className="w-8 h-8 opacity-20" strokeWidth={1} />
            <p className="text-sm">Your bag is currently empty.</p>
            <button onClick={() => setCartOpen(false)} className="text-xs uppercase tracking-[0.2em] font-medium text-[#111] border-b border-[#111] pb-1 mt-4 hover:opacity-60 transition-opacity">
              Continue Shopping
            </button>
          </div>
        </div>
      </div>

      {/* --- CINEMATIC HERO SECTION --- */}
      <header className="relative h-screen min-h-[700px] w-full flex items-center justify-center overflow-hidden bg-[#EAEAEA]">
        {/* High-End Editorial Image */}
        <img 
          src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&q=80&w=2000" 
          alt="Hero Campaign" 
          className="absolute inset-0 w-full h-full object-cover object-top animate-[kenburns_20s_ease-out_forwards]"
        />
        {/* Subtle Dark Gradient Overlay for Text Legibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-black/30 mix-blend-multiply"></div>

        <div className="relative z-10 text-center text-white mt-32 px-4 flex flex-col items-center">
          <FadeUp delay={200}>
            <p className="text-xs uppercase tracking-[0.4em] mb-6 font-medium">Collection 001</p>
          </FadeUp>
          <FadeUp delay={400}>
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-serif tracking-tight leading-[0.9] mb-8">
              A Quiet <br /> Elegance.
            </h1>
          </FadeUp>
          <FadeUp delay={600}>
            <a href="#shop" className="inline-flex items-center space-x-4 bg-white/10 backdrop-blur-md border border-white/20 px-8 py-4 text-xs uppercase tracking-[0.2em] hover:bg-white hover:text-black transition-all duration-500">
              <span>Discover the Collection</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
            </a>
          </FadeUp>
        </div>
      </header>

      {/* --- STATEMENT / PHILOSOPHY --- */}
      <section className="py-32 md:py-48 px-6 max-w-4xl mx-auto text-center">
        <FadeUp>
          <p className="text-2xl md:text-4xl lg:text-5xl font-serif leading-tight text-[#111]">
            "Redefining modern luxury through <span className="italic text-zinc-500">intention</span>. We create timeless silhouettes designed to exist beyond the traditional fashion calendar."
          </p>
        </FadeUp>
      </section>

      {/* --- ASYMMETRIC HIGHLIGHT SECTION --- */}
      <section className="px-6 md:px-12 max-w-[1800px] mx-auto pb-32">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-12 items-center">
          
          <div className="md:col-span-7 relative h-[60vh] md:h-[90vh] overflow-hidden group">
            <img 
              src="https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&q=80&w=1200" 
              alt="Editorial Left" 
              className="w-full h-full object-cover transition-transform duration-[2000ms] group-hover:scale-105"
            />
            <div className="absolute bottom-8 left-8 text-white">
              <span className="text-xs uppercase tracking-[0.2em]">The Fall Coat</span>
            </div>
          </div>

          <div className="md:col-span-5 flex flex-col space-y-6 md:space-y-12 mt-6 md:mt-32">
            <div className="relative h-[40vh] md:h-[50vh] overflow-hidden group">
              <img 
                src="https://images.unsplash.com/photo-1509319117193-57bab727e09d?auto=format&fit=crop&q=80&w=800" 
                alt="Editorial Right" 
                className="w-full h-full object-cover transition-transform duration-[2000ms] group-hover:scale-105"
              />
            </div>
            <FadeUp>
              <h3 className="text-3xl md:text-4xl font-serif mb-4">Structure & Fluidity</h3>
              <p className="text-zinc-500 text-sm leading-relaxed max-w-md mb-8">
                Explore garments engineered with precision tailoring but designed for effortless, everyday draping. The perfect balance of form and function.
              </p>
              <a href="#" className="text-xs uppercase tracking-[0.2em] font-medium border-b border-[#111] pb-1 hover:opacity-50 transition-opacity inline-flex items-center space-x-2">
                <span>Explore the Edit</span>
                <ChevronRight className="w-3 h-3" strokeWidth={2} />
              </a>
            </FadeUp>
          </div>

        </div>
      </section>

      {/* --- MINIMALIST SHOP GRID --- */}
      <section id="shop" className="py-32 bg-white px-6 md:px-12">
        <div className="max-w-[1800px] mx-auto">
          
          <FadeUp>
            <div className="flex justify-between items-end mb-16">
              <h2 className="text-4xl md:text-5xl font-serif">Curated Essentials</h2>
              <a href="#" className="text-xs uppercase tracking-[0.2em] font-medium hover:opacity-50 transition-opacity hidden md:block">
                View Entire Shop
              </a>
            </div>
          </FadeUp>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-16">
            {PRODUCTS.map((product, idx) => (
              <FadeUp key={product.id} delay={idx * 100}>
                <div className="group cursor-pointer">
                  <div className="relative aspect-[3/4] bg-[#f4f4f4] overflow-hidden mb-6">
                    {/* Primary Image */}
                    <img 
                      src={product.image} 
                      alt={product.name} 
                      className="absolute inset-0 w-full h-full object-cover transition-opacity duration-700 group-hover:opacity-0"
                    />
                    {/* Hover Image */}
                    <img 
                      src={product.hover} 
                      alt={`${product.name} alternate`} 
                      className="absolute inset-0 w-full h-full object-cover opacity-0 transition-opacity duration-700 group-hover:opacity-100"
                    />
                    
                    {/* Elegant Add to Cart Overlay */}
                    <div className="absolute inset-x-0 bottom-0 p-4 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 ease-out">
                      <button className="w-full bg-white/90 backdrop-blur text-[#111] py-4 text-xs uppercase tracking-[0.2em] font-medium flex justify-center items-center space-x-2 hover:bg-[#111] hover:text-white transition-colors">
                        <span>Add to Bag</span>
                        <Plus className="w-4 h-4" strokeWidth={1.5} />
                      </button>
                    </div>
                  </div>
                  
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="text-xs text-zinc-500 uppercase tracking-[0.1em] mb-2">{product.category}</p>
                      <h3 className="text-sm font-medium">{product.name}</h3>
                    </div>
                    <p className="text-sm text-zinc-500">{product.price}</p>
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>

          <div className="mt-16 text-center md:hidden">
            <a href="#" className="text-xs uppercase tracking-[0.2em] font-medium border-b border-[#111] pb-1">
              View Entire Shop
            </a>
          </div>
        </div>
      </section>

      {/* --- EDITORIAL PARALLAX BREAK --- */}
      <section className="relative h-[80vh] w-full overflow-hidden flex items-center justify-center">
        {/* Fixed Background for classic parallax feel */}
        <div 
          className="absolute inset-0 w-full h-full bg-fixed bg-cover bg-center"
          style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1490578474895-699bc4e3f44f?auto=format&fit=crop&q=80&w=2000)' }}
        />
        <div className="absolute inset-0 bg-black/40" />
        
        <div className="relative z-10 text-center text-white px-6 max-w-2xl">
          <FadeUp>
            <h2 className="text-5xl md:text-7xl font-serif mb-6">Sustainable Core.</h2>
            <p className="text-sm md:text-base tracking-wide font-light leading-relaxed mb-8 opacity-90">
              We trace every thread. Our latest capsule is built entirely from deadstock luxury fabrics and organic cotton, ensuring a minimal footprint.
            </p>
            <a href="#" className="inline-block border border-white px-8 py-4 text-xs uppercase tracking-[0.2em] hover:bg-white hover:text-black transition-colors duration-500">
              Read Our Process
            </a>
          </FadeUp>
        </div>
      </section>

      {/* --- ARCHITECTURAL FOOTER --- */}
      <footer className="bg-[#111] text-[#FAF9F6] pt-32 pb-12 px-6 md:px-12">
        <div className="max-w-[1800px] mx-auto">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-8 border-b border-white/10 pb-24">
            
            {/* Brand & Newsletter */}
            <div className="lg:col-span-5">
              <a href="#" className="text-4xl font-serif tracking-widest uppercase mb-12 block">Maison</a>
              <p className="text-sm text-zinc-400 mb-8 max-w-sm leading-relaxed">
                Subscribe to receive updates on new arrivals, special offers, and editorial features.
              </p>
              <form className="flex border-b border-white/30 focus-within:border-white transition-colors pb-3 max-w-md" onSubmit={e => e.preventDefault()}>
                <input 
                  type="email" 
                  placeholder="Email Address" 
                  className="bg-transparent border-none outline-none flex-1 text-sm placeholder:text-zinc-600"
                />
                <button type="submit" className="text-xs uppercase tracking-[0.2em] hover:opacity-60 transition-opacity">
                  Subscribe
                </button>
              </form>
            </div>

            {/* Links */}
            <div className="lg:col-span-7 grid grid-cols-2 md:grid-cols-3 gap-8">
              <div>
                <h4 className="text-xs uppercase tracking-[0.2em] font-medium text-zinc-500 mb-8">Shop</h4>
                <ul className="space-y-4 text-sm text-zinc-300">
                  <li><a href="#" className="hover:text-white transition-colors">New Arrivals</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Best Sellers</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Ready To Wear</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Accessories</a></li>
                </ul>
              </div>
              <div>
                <h4 className="text-xs uppercase tracking-[0.2em] font-medium text-zinc-500 mb-8">About</h4>
                <ul className="space-y-4 text-sm text-zinc-300">
                  <li><a href="#" className="hover:text-white transition-colors">Our Story</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Sustainability</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Stores</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
                </ul>
              </div>
              <div className="col-span-2 md:col-span-1 mt-8 md:mt-0">
                <h4 className="text-xs uppercase tracking-[0.2em] font-medium text-zinc-500 mb-8">Connect</h4>
              
              </div>
            </div>

          </div>

          {/* Bottom Legal */}
          <div className="pt-8 flex flex-col md:flex-row justify-between items-start md:items-center text-xs text-zinc-500 tracking-[0.1em] space-y-4 md:space-y-0">
            <p>© 2026 MAISON. ALL RIGHTS RESERVED.</p>
            <div className="flex space-x-6">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>

        </div>
      </footer>

      {/* Animations */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes kenburns {
          0% { transform: scale(1.1) translateY(-2%); }
          100% { transform: scale(1) translateY(0); }
        }
      `}} />
    </div>
  );
}