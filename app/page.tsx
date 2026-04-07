"use client";

import { useEffect, useState, useRef } from "react";
import { motion, useSpring, useMotionValue, AnimatePresence } from "framer-motion";
import { ArrowRight, Plus, Minus, Sun, Moon, X, Star, CheckCircle2 } from "lucide-react";

// --- Custom Hooks & Components ---

function CursorSpotlight() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const updateMousePosition = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", updateMousePosition);
    return () => window.removeEventListener("mousemove", updateMousePosition);
  }, []);

  return (
    <div 
      className="pointer-events-none fixed inset-0 z-0 transition-opacity duration-300"
      style={{ 
        background: `radial-gradient(800px circle at ${mousePosition.x}px ${mousePosition.y}px, var(--spotlight), transparent 40%)` 
      }} 
    />
  );
}

function MagneticButton({ children, className, onClick, type = "button" }: { children: React.ReactNode, className?: string, onClick?: () => void, type?: "button" | "submit" | "reset" }) {
  const ref = useRef<HTMLButtonElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  
  const springConfig = { damping: 15, stiffness: 150, mass: 0.1 };
  const springX = useSpring(x, springConfig);
  const springY = useSpring(y, springConfig);

  const handleMouse = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!ref.current) return;
    const { clientX, clientY } = e;
    const { height, width, left, top } = ref.current.getBoundingClientRect();
    const middleX = clientX - (left + width / 2);
    const middleY = clientY - (top + height / 2);
    x.set(middleX * 0.3);
    y.set(middleY * 0.3);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.button
      ref={ref}
      type={type}
      onMouseMove={handleMouse}
      onMouseLeave={reset}
      onClick={onClick}
      style={{ x: springX, y: springY }}
      whileTap={{ scale: 0.98 }}
      className={`relative flex items-center justify-center ${className}`}
    >
      {children}
    </motion.button>
  );
}

function SecurityCore({ isDark }: { isDark: boolean }) {
  return (
    <div className="relative w-full max-w-[400px] aspect-square mx-auto perspective-[1000px] flex items-center justify-center">
      <div className="absolute inset-0 bg-[var(--accent)] opacity-10 blur-[80px] rounded-full mix-blend-screen transition-opacity duration-500" />
      
      {[1, 2, 3].map((layer) => (
        <motion.div
          key={layer}
          animate={{ 
            rotateX: [0, 360], 
            rotateY: [0, 360],
            rotateZ: [0, 360]
          }}
          transition={{ 
            duration: 25 + layer * 5, 
            repeat: Infinity, 
            ease: "linear",
          }}
          className="absolute inset-0 m-auto rounded-full transition-all duration-500"
          style={{
            width: `${100 - layer * 20}%`,
            height: `${100 - layer * 20}%`,
            background: isDark ? 'linear-gradient(135deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0) 100%)' : 'linear-gradient(135deg, rgba(0,0,0,0.02) 0%, rgba(0,0,0,0) 100%)',
            backdropFilter: 'blur(10px)',
            border: `1px solid var(--border)`,
            boxShadow: isDark ? 'inset 0 0 20px rgba(255,255,255,0.05)' : 'inset 0 0 20px rgba(0,0,0,0.05)',
            transformStyle: 'preserve-3d',
          }}
        />
      ))}

      <motion.div 
        animate={{ scale: [1, 1.1, 1], opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute w-12 h-12 bg-[var(--accent)] rounded-full blur-[15px] transition-all duration-500"
      />
    </div>
  );
}

// --- Data ---
const processSteps = [
  { title: "1. The Facts", desc: "You give us the facts about your life or business. We need accurate details up front, like your exact roof age, your occupation, or your business EIN." },
  { title: "2. The Search", desc: "We take that information and check it against more than 15 top-tier carriers to find the mathematical best fit." },
  { title: "3. The Result", desc: "We show you the best combination of price and coverage we found. The result is a policy tailored to you." },
];

const testimonials = [
  {
    quote: "Checked with 7 different agencies and Grace was the only one that could offer a comparable rate. They took the time to do it right.",
    author: "Verified Texas Customer"
  },
  {
    quote: "They keep my policies tracked and provide me competitive quotes prior to one month of expiry. I have been with them for 8 years. Professional and skilled.",
    author: "Verified Texas Customer"
  },
  {
    quote: "They patiently listen to our problem and advise us as if we are family. They bundled my home and auto and saved us a ton.",
    author: "Verified Texas Customer"
  }
];

export default function GraceInsurance() {
  const [isDark, setIsDark] = useState(true);
  const [showPopup, setShowPopup] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowPopup(true);
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  const themeStyles = {
    '--bg': isDark ? '#080809' : '#F4F4F0',
    '--text': isDark ? '#E0E0E2' : '#1A1A1A',
    '--text-muted': isDark ? 'rgba(224,224,226,0.6)' : 'rgba(26,26,26,0.6)',
    '--border': isDark ? 'rgba(255,255,255,0.1)' : 'rgba(26,26,26,0.1)',
    '--card-bg': isDark ? 'rgba(255,255,255,0.02)' : 'rgba(255,255,255,0.4)',
    '--spotlight': isDark ? 'rgba(46,91,255,0.08)' : 'rgba(46,91,255,0.04)',
    '--accent': '#2E5BFF',
  } as React.CSSProperties;

  const appleCurve = [0.23, 1, 0.32, 1] as const;

  return (
    <div style={themeStyles} className="relative min-h-screen overflow-hidden bg-[var(--bg)] text-[var(--text)] font-sans transition-colors duration-500 selection:bg-[var(--accent)] selection:text-white">
      <CursorSpotlight />

      {/* --- POPUP LEAD MAGNET --- */}
      <AnimatePresence>
        {showPopup && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center px-6 bg-[var(--bg)]/80 backdrop-blur-md"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.9, y: 20, opacity: 0 }}
              transition={{ duration: 0.5, ease: appleCurve }}
              className="relative w-full max-w-2xl bg-[var(--card-bg)] border border-[var(--border)] rounded-[32px] p-10 md:p-16 shadow-2xl text-center overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-b from-[var(--accent)]/10 to-transparent opacity-50 pointer-events-none" />
              
              <button 
                onClick={() => setShowPopup(false)}
                className="absolute top-6 right-6 p-2 rounded-full hover:bg-[var(--text)]/10 transition-colors text-[var(--text-muted)] hover:text-[var(--text)] z-10"
              >
                <X className="w-6 h-6" />
              </button>

              <div className="relative z-10">
                <h2 className="font-serif text-3xl md:text-5xl leading-tight mb-4">
                  Request a free coverage review.
                </h2>
                <p className="text-md md:text-lg font-light text-[var(--text-muted)] mb-8 max-w-xl mx-auto">
                  When you get a quote from Grace Insurance, you get our entire team working for you. Enter your email to start your completely free review.
                </p>
                <form 
                  className="flex flex-col sm:flex-row gap-4 justify-center max-w-xl mx-auto" 
                  onSubmit={(e) => { 
                    e.preventDefault(); 
                    setShowPopup(false); // Close popup on submit
                  }}
                >
                  <input 
                    type="email" 
                    placeholder="Enter your email address" 
                    required
                    className="flex-1 bg-[var(--bg)]/50 border border-[var(--border)] rounded-full px-6 py-4 focus:outline-none focus:border-[var(--accent)] transition-colors text-[var(--text)] placeholder-[var(--text-muted)] backdrop-blur-sm"
                  />
                  <MagneticButton type="submit" className="px-8 py-4 rounded-full bg-[var(--text)] text-[var(--bg)] text-sm font-medium tracking-widest uppercase hover:scale-105 transition-transform whitespace-nowrap">
                    Get My Free Quote
                  </MagneticButton>
                </form>
                <p className="mt-4 text-xs text-[var(--text-muted)]">No spam. No obligation. Just honest numbers.</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* --- NAV --- */}
      <nav className="fixed top-0 w-full z-50 border-b border-[var(--border)] bg-[var(--bg)]/80 backdrop-blur-[20px] transition-colors duration-500">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 h-20 flex items-center justify-between">
          <div className="font-serif text-2xl font-medium tracking-tight">Grace.</div>
          <div className="hidden md:flex items-center gap-8 text-xs font-medium tracking-widest uppercase text-[var(--text-muted)]">
            <a href="#philosophy" className="hover:text-[var(--text)] transition-colors">Philosophy</a>
            <a href="#process" className="hover:text-[var(--text)] transition-colors">Process</a>
            <a href="#founder" className="hover:text-[var(--text)] transition-colors">Founder</a>
          </div>
          <div className="flex items-center gap-6">
            <button 
              onClick={() => setIsDark(!isDark)} 
              className="p-2 rounded-full hover:bg-[var(--text)]/5 transition-colors text-[var(--text-muted)] hover:text-[var(--text)]"
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <a href="tel:9724604144" className="hidden md:block text-xs font-medium tracking-widest uppercase border-b border-[var(--text)] pb-1 hover:opacity-60 transition-opacity">
              (972) 460-4144
            </a>
          </div>
        </div>
      </nav>

      {/* --- HERO --- */}
      <section className="relative pt-40 pb-20 md:pt-56 md:pb-32 px-6 md:px-12 max-w-[1400px] mx-auto z-10 min-h-[90vh] flex items-center">
        <div className="w-full grid lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: appleCurve }}
            className="space-y-8"
          >
            <p className="text-xs font-medium tracking-widest uppercase flex items-center gap-4 text-[var(--text-muted)]">
              <span className="w-8 h-[1px] bg-[var(--text-muted)]"></span>
              For Texas families and business owners.
            </p>
            
            <h1 className="font-serif text-5xl md:text-7xl lg:text-[6rem] leading-[1.05] tracking-tight">
              Grace <br />
              <span className="italic text-[var(--text-muted)]">Insurance.</span>
            </h1>
            
            <p className="text-lg md:text-xl text-[var(--text-muted)] max-w-xl leading-relaxed font-light">
              Stop overpaying the big insurance companies. We use actual data to check over 15 top carriers and find you reliable coverage at a price that makes sense. We customize the policy to your actual life so you avoid denied claims caused by cheap, rushed coverage.
            </p>

            <div className="pt-4 flex flex-col items-start gap-6">
              <MagneticButton className="px-8 py-4 rounded-full bg-[var(--text)] text-[var(--bg)] text-sm font-medium tracking-widest uppercase hover:scale-105 transition-transform">
                Get My Free Quote
              </MagneticButton>
              <p className="text-xs text-[var(--text-muted)] -mt-4 ml-2">No spam. No obligation. Just honest numbers.</p>
              
              <div className="text-sm text-[var(--text-muted)] font-light mt-4 border-l-2 border-[var(--border)] pl-4">
                <p className="mb-2 text-[var(--text)] flex items-center gap-2">
                  <Star className="w-4 h-4 fill-[var(--accent)] text-[var(--accent)]" />
                  <Star className="w-4 h-4 fill-[var(--accent)] text-[var(--accent)]" />
                  <Star className="w-4 h-4 fill-[var(--accent)] text-[var(--accent)]" />
                  <Star className="w-4 h-4 fill-[var(--accent)] text-[var(--accent)]" />
                  <Star className="w-4 h-4 fill-[var(--accent)] text-[var(--accent)]" />
                  <span className="font-medium ml-1">5 out of 5 Perfect Rating (122+ Sulekha Reviews)</span>
                </p>
                <p>Carriers we work with: Safeco, Progressive, Travelers, The Hartford, Geico, Foremost</p>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.5, ease: appleCurve }}
            className="relative hidden lg:block"
          >
            <SecurityCore isDark={isDark} />
          </motion.div>
        </div>
      </section>

      {/* --- PHILOSOPHY (Bento Grid) --- */}
      <section id="philosophy" className="py-24 md:py-32 px-6 md:px-12 z-10 relative">
        <div className="max-w-[1400px] mx-auto">
          <div className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <h2 className="text-xs font-medium tracking-widest uppercase text-[var(--text-muted)]">The Philosophy</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: appleCurve }}
              className="rounded-[24px] bg-[var(--card-bg)] border border-[var(--border)] p-10 md:p-16 backdrop-blur-md transition-colors duration-500"
            >
              <h3 className="font-serif text-3xl md:text-4xl leading-tight mb-6">
                The truth about 15 minute insurance quotes.
              </h3>
              <p className="text-lg font-light leading-relaxed text-[var(--text-muted)]">
                Have you ever wondered how online insurance companies give you a quote in 15 minutes? They guess. They pull basic public data to generate a fast quote just to get your credit card on file.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.1, ease: appleCurve }}
              className="rounded-[24px] bg-[var(--card-bg)] border border-[var(--border)] p-10 md:p-16 backdrop-blur-md transition-colors duration-500"
            >
              <h3 className="font-serif text-3xl md:text-4xl leading-tight mb-6">
                Cheap, fast insurance is a massive risk.
              </h3>
              <p className="text-lg font-light leading-relaxed text-[var(--text-muted)]">
                If that data is wrong, or if they miss a detail about your roof, your business revenue, or your driving history, your claim can be denied when you actually need it. At Grace Insurance, we take the time to get it right.
              </p>
            </motion.div>
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2, ease: appleCurve }}
            className="mt-12 flex justify-center"
          >
            <button className="flex items-center gap-3 border border-[var(--border)] px-8 py-4 rounded-full uppercase tracking-widest text-sm font-medium hover:bg-[var(--text)] hover:text-[var(--bg)] transition-colors duration-300">
              Get My Free Quote <ArrowRight className="w-4 h-4" />
            </button>
          </motion.div>
        </div>
      </section>

      {/* --- PROCESS (Z-Axis Layering) --- */}
      <section id="process" className="py-24 md:py-32 px-6 md:px-12 z-10 relative">
        <div className="max-w-[1400px] mx-auto">
          <div className="mb-16 max-w-2xl">
            <h2 className="text-xs font-medium tracking-widest uppercase text-[var(--text-muted)] mb-6">The Process</h2>
            <h3 className="font-serif text-3xl md:text-5xl leading-tight mb-6">
              Why we take up to 48 hours to quote your policy.
            </h3>
            <p className="text-lg font-light leading-relaxed text-[var(--text-muted)]">
              Most agents ask you three questions and give you a number. We do things differently. To make sure your policy actually pays out if you have an emergency, we need accurate details up front.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {processSteps.map((step, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6, ease: appleCurve }}
                whileHover="hover"
                className="group relative rounded-[24px] bg-[var(--card-bg)] border border-[var(--border)] p-8 overflow-hidden perspective-[1000px] transition-colors duration-500"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-[var(--accent)]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <motion.div 
                  variants={{ hover: { z: 30, y: -5 } }}
                  transition={{ duration: 0.4, ease: appleCurve }}
                  className="relative z-10 h-full flex flex-col justify-between"
                >
                  <h3 className="font-serif text-2xl mb-4">{step.title}</h3>
                  <p className="text-sm text-[var(--text-muted)] font-light leading-relaxed">{step.desc}</p>
                  <div className="mt-8 flex justify-end">
                    <ArrowRight className="w-5 h-5 opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500 text-[var(--accent)]" />
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: appleCurve }}
            className="mt-16 flex justify-center"
          >
            <button className="flex items-center gap-3 border border-[var(--border)] px-8 py-4 rounded-full uppercase tracking-widest text-sm font-medium hover:bg-[var(--text)] hover:text-[var(--bg)] transition-colors duration-300">
              Start The Process <ArrowRight className="w-4 h-4" />
            </button>
          </motion.div>
        </div>
      </section>

      {/* --- FOUNDER (Magnetic/3D Image) --- */}
      <section id="founder" className="py-24 md:py-32 px-6 md:px-12 z-10 relative border-t border-[var(--border)] transition-colors duration-500">
        <div className="max-w-[1400px] mx-auto grid lg:grid-cols-12 gap-12 lg:gap-24 items-center">
          <div className="lg:col-span-5 relative perspective-[1000px]">
            <motion.div 
              whileHover={{ rotateY: -5, rotateX: 5 }}
              transition={{ duration: 0.5, ease: appleCurve }}
              className="relative rounded-[24px] overflow-hidden border border-[var(--border)] bg-[var(--card-bg)] p-2 backdrop-blur-[20px] shadow-2xl transition-colors duration-500"
            >
              <img 
                src="https://d1cg29ukvkl76a.cloudfront.net/media_files/publicmedia/4bdaa147c9311b87e7b7248ad1f8e7460a989ff8b15a283c32c555764af7d102/image.jpg" 
                alt="Jince - Founder" 
                className={`w-full aspect-[4/5] object-cover rounded-[16px] transition-all duration-500 ${isDark ? 'grayscale opacity-90' : ''}`}
              />
            </motion.div>
          </div>
          
          <div className="lg:col-span-7 py-12">
            <h2 className="text-xs font-medium tracking-widest uppercase mb-12 text-[var(--text-muted)]">
              Meet Jince Madamana
            </h2>
            <blockquote className="font-serif text-3xl md:text-4xl leading-tight mb-8">
              &quot;Finding the right insurance is a math problem. It requires taking the exact facts of your life and checking them against every solid carrier in the state.&quot;
            </blockquote>
            <div className="mb-10 space-y-4 text-[var(--text-muted)] font-light text-lg">
              <p>Hi, I am Jince. Before I started Grace Insurance, I studied Chemical Engineering in India and later earned my Masters Degree in Data Science from SMU right here in Texas.</p>
              <p>When I looked at the insurance industry, I saw a broken system. Families and small business owners were paying rising premiums, or worse, getting their claims denied because an agent sold them the wrong policy to make a quick commission.</p>
              <p>That is why I built Grace Insurance. We do the heavy lifting, shop the carriers for you, and track your renewals so you do not overpay.</p>
            </div>
            
            <button className="flex items-center gap-3 border border-[var(--border)] px-8 py-4 rounded-full uppercase tracking-widest text-sm font-medium hover:bg-[var(--text)] hover:text-[var(--bg)] transition-colors duration-300">
              Speak with Jince <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* --- LEAD MAGNET / EMAIL CAPTURE --- */}
      <section className="py-24 md:py-32 px-6 md:px-12 z-10 relative border-t border-[var(--border)] transition-colors duration-500 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[var(--accent)]/5 to-transparent opacity-50" />
        <div className="max-w-[1200px] mx-auto relative z-10 bg-[var(--card-bg)] border border-[var(--border)] rounded-[32px] p-10 md:p-20 backdrop-blur-md shadow-2xl">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-serif text-4xl md:text-5xl leading-tight mb-6">
                Request a free coverage review.
              </h2>
              <p className="text-lg font-light text-[var(--text-muted)] mb-8">
                When you get a quote from Grace Insurance, you get our entire team working for you. Here is what we do for our clients:
              </p>
              <ul className="space-y-4 text-[var(--text-muted)] font-light mb-8">
                <li className="flex gap-3"><CheckCircle2 className="w-5 h-5 text-[var(--accent)] shrink-0"/> We check carriers like Progressive, Safeco, and Travelers to see who has the best rate.</li>
                <li className="flex gap-3"><CheckCircle2 className="w-5 h-5 text-[var(--accent)] shrink-0"/> We review your current policy to see if there are any gaps that could cause a denied claim.</li>
                <li className="flex gap-3"><CheckCircle2 className="w-5 h-5 text-[var(--accent)] shrink-0"/> We track your expiration dates and check your rates again a month before your renewal.</li>
                <li className="flex gap-3"><CheckCircle2 className="w-5 h-5 text-[var(--accent)] shrink-0"/> If you have an accident, you call us. We will guide you on how to report the claim properly.</li>
              </ul>
              <p className="font-medium text-[var(--text)]">This review is completely free.</p>
            </div>
            
            <div className="bg-[var(--bg)]/50 border border-[var(--border)] rounded-[24px] p-8 backdrop-blur-sm">
              <h3 className="font-serif text-2xl mb-6">Start your review</h3>
              <form className="flex flex-col gap-4" onSubmit={(e) => e.preventDefault()}>
                <input 
                  type="email" 
                  placeholder="Enter your email address" 
                  required
                  className="w-full bg-[var(--bg)]/50 border border-[var(--border)] rounded-xl px-6 py-4 focus:outline-none focus:border-[var(--accent)] transition-colors text-[var(--text)] placeholder-[var(--text-muted)]"
                />
                <MagneticButton type="submit" className="w-full py-4 rounded-xl bg-[var(--text)] text-[var(--bg)] text-sm font-medium tracking-widest uppercase hover:scale-[1.02] transition-transform">
                  Request Your Free Quote Now
                </MagneticButton>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* --- TESTIMONIALS --- */}
      <section className="py-24 md:py-32 px-6 md:px-12 z-10 relative border-t border-[var(--border)] transition-colors duration-500">
        <div className="max-w-[1400px] mx-auto">
          <div className="mb-16 text-center">
            <h2 className="font-serif text-4xl md:text-5xl leading-tight mb-4">What our clients say.</h2>
            <p className="text-lg text-[var(--text-muted)] font-light">We have over 120 perfect ratings on Sulekha.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6, ease: appleCurve }}
                className="rounded-[24px] bg-[var(--card-bg)] border border-[var(--border)] p-10 flex flex-col justify-between"
              >
                <div>
                  <div className="flex gap-1 mb-6">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star key={star} className="w-4 h-4 fill-[var(--accent)] text-[var(--accent)]" />
                    ))}
                  </div>
                  <p className="text-lg font-light leading-relaxed text-[var(--text-muted)] mb-8">
                    &quot;{testimonial.quote}&quot;
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[var(--border)] flex items-center justify-center">
                    <span className="font-serif text-lg text-[var(--text)]">V</span>
                  </div>
                  <span className="text-sm font-medium text-[var(--text)]">{testimonial.author}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- FINAL CTA --- */}
      <section className="py-24 md:py-32 px-6 md:px-12 z-10 relative border-t border-[var(--border)] transition-colors duration-500 text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-serif text-4xl md:text-5xl leading-tight mb-6">
            Insurance rates in Texas are changing.
          </h2>
          <p className="text-lg font-light text-[var(--text-muted)] mb-10 leading-relaxed">
            Because we manually review every client to make sure the details are right, we take our time with each quote. If your renewal is coming up, or if you just want to know if you are paying too much, reach out to us today.
          </p>
          <div className="flex justify-center">
            <MagneticButton className="px-10 py-5 rounded-full bg-[var(--accent)] text-white text-sm font-medium tracking-widest uppercase hover:scale-105 transition-transform shadow-[0_0_30px_rgba(46,91,255,0.3)] hover:shadow-[0_0_50px_rgba(46,91,255,0.5)]">
              Shop My Rates
            </MagneticButton>
          </div>
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="py-16 px-6 border-t border-[var(--border)] bg-[var(--bg)] relative z-10 transition-colors duration-500">
        <div className="max-w-[1400px] mx-auto grid md:grid-cols-3 gap-12">
          <div>
            <div className="font-serif text-2xl font-medium tracking-tight mb-4 text-[var(--text)]">Grace Affordable Insurance Agency, Inc.</div>
            <p className="text-[var(--text-muted)] text-sm leading-relaxed font-light">
              6246 Broadway Blvd, Suite 100<br/>
              Garland, TX 75043
            </p>
          </div>
          <div className="text-[var(--text-muted)] text-sm leading-relaxed font-light">
            <p className="font-medium text-[var(--text)] mb-2">Contact</p>
            <p>Phone: (972) 460-4144 or (972) 360-6034</p>
            <p>Email: quote@graceinsuranceusa.com</p>
            <p className="mt-4">Serving Dallas Fort Worth and 191+ Cities Across Texas.</p>
          </div>
          <div className="text-[var(--text-muted)] text-sm leading-relaxed font-light">
            <p className="font-medium text-[var(--text)] mb-2">Coverage</p>
            <p>Auto, Home, Commercial, Life, Health</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
