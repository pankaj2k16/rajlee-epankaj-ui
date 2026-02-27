import React, { useState, useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { 
  Send, 
  BrainCircuit, 
  Briefcase, 
  Target, 
  Users, 
  TerminalSquare, 
  FileCheck2,
  ChevronRight
} from 'lucide-react';

// --- UTILITY COMPONENTS ---

// 1. Magnetic Button Micro-interaction
const MagneticButton = ({ children, className, onClick }) => {
  const ref = useRef(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouse = (e) => {
    const { clientX, clientY } = e;
    const { height, width, left, top } = ref.current.getBoundingClientRect();
    const middleX = clientX - (left + width / 2);
    const middleY = clientY - (top + height / 2);
    setPosition({ x: middleX * 0.3, y: middleY * 0.3 }); // 0.3 is the magnetic pull strength
  };

  const reset = () => setPosition({ x: 0, y: 0 });

  return (
    <motion.button
      ref={ref}
      onClick={onClick}
      onMouseMove={handleMouse}
      onMouseLeave={reset}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.1 }}
      className={className}
    >
      {children}
    </motion.button>
  );
};

// 2. Neon Pulse Countdown Timer
const CountdownTimer = () => {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    // Calculate next Sunday
    const d = new Date();
    d.setDate(d.getDate() + ((7 - d.getDay()) % 7 || 7));
    d.setHours(10, 0, 0, 0);

    const timer = setInterval(() => {
      const difference = d - new Date();
      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60)
        });
      }
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center space-y-2 mt-8">
      <p className="text-zinc-400 text-sm tracking-widest uppercase">Bootcamp begins this Sunday</p>
      <motion.div 
        animate={{ textShadow: ["0px 0px 8px #a855f7", "0px 0px 20px #a855f7", "0px 0px 8px #a855f7"] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="flex gap-4 text-3xl font-bold font-mono text-purple-300"
      >
        <div className="flex flex-col items-center"><span className="text-4xl">{String(timeLeft.days).padStart(2, '0')}</span><span className="text-xs text-purple-500/70 font-sans">DAYS</span></div>:
        <div className="flex flex-col items-center"><span className="text-4xl">{String(timeLeft.hours).padStart(2, '0')}</span><span className="text-xs text-purple-500/70 font-sans">HRS</span></div>:
        <div className="flex flex-col items-center"><span className="text-4xl">{String(timeLeft.minutes).padStart(2, '0')}</span><span className="text-xs text-purple-500/70 font-sans">MIN</span></div>:
        <div className="flex flex-col items-center"><span className="text-4xl">{String(timeLeft.seconds).padStart(2, '0')}</span><span className="text-xs text-purple-500/70 font-sans">SEC</span></div>
      </motion.div>
    </div>
  );
};

// --- MAIN PAGE COMPONENT ---

export default function LandingPage() {
  // Mouse tracking for mesh background
  const mouseX = useMotionValue(typeof window !== "undefined" ? window.innerWidth / 2 : 0);
  const mouseY = useMotionValue(typeof window !== "undefined" ? window.innerHeight / 2 : 0);
  const smoothX = useSpring(mouseX, { damping: 50, stiffness: 400 });
  const smoothY = useSpring(mouseY, { damping: 50, stiffness: 400 });

  const handleMouseMove = (e) => {
    mouseX.set(e.clientX);
    mouseY.set(e.clientY);
  };

  // Animation Variants
  const staggerContainer = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const slideUp = {
    hidden: { opacity: 0, y: 40 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
  };

  return (
    <div 
      className="relative min-h-screen bg-[#050505] text-zinc-100 overflow-hidden font-sans selection:bg-purple-500/30"
      onMouseMove={handleMouseMove}
    >
      {/* 1. Futuristic Mesh Gradient Background */}
      <motion.div
        className="pointer-events-none fixed inset-0 z-0 opacity-40 mix-blend-screen"
        style={{
          background: `radial-gradient(circle at center, rgba(168, 85, 247, 0.15) 0%, rgba(6, 182, 212, 0.05) 40%, transparent 70%)`,
          x: useTransform(smoothX, [0, typeof window !== "undefined" ? window.innerWidth : 1000], [-100, 100]),
          y: useTransform(smoothY, [0, typeof window !== "undefined" ? window.innerHeight : 1000], [-100, 100]),
        }}
      />
      <div className="pointer-events-none fixed inset-0 z-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150 mix-blend-overlay"></div>

      {/* Main Content Container */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 py-20">
        
        {/* --- HERO SECTION --- */}
        <motion.section 
          initial="hidden" 
          animate="show" 
          variants={staggerContainer}
          className="text-center min-h-[85vh] flex flex-col items-center justify-center pt-10"
        >
          <motion.div variants={slideUp} className="mb-6 inline-flex items-center gap-2 px-4 py-2 rounded-full border border-purple-500/30 bg-purple-500/10 backdrop-blur-md">
            <span className="flex h-2 w-2 rounded-full bg-purple-400 animate-pulse"></span>
            <span className="text-xs font-medium text-purple-200 tracking-wide uppercase">Launch Your Software Career in 2026</span>
          </motion.div>
          
          <motion.h1 variants={slideUp} className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-br from-white via-zinc-200 to-zinc-600 max-w-4xl">
            From Invisible to In-Demand: <br/>
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-cyan-400">Secure Your First Software Role.</span>
          </motion.h1>
          
          <motion.p variants={slideUp} className="text-lg md:text-xl text-zinc-400 max-w-2xl mb-10 leading-relaxed">
            A one-day intensive bootcamp for software enthusiasts who are tired of 'ghosting' and ready for their first offer.
          </motion.p>
          
          <motion.div variants={slideUp} className="flex flex-col items-center w-full">
            <MagneticButton className="relative group overflow-hidden rounded-full bg-white text-black px-10 py-4 font-semibold text-lg transition-all hover:shadow-[0_0_40px_rgba(168,85,247,0.6)] hover:scale-105 z-10">
              <span className="relative z-10 flex items-center gap-2">
                Claim My Seat <ChevronRight size={18} />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-purple-400 to-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-0"></div>
            </MagneticButton>
            <CountdownTimer />
          </motion.div>
        </motion.section>

        {/* --- PAIN POINT SECTION (Bento Grid) --- */}
        <motion.section 
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="py-24"
        >
          <motion.div variants={slideUp} className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Sound Familiar?</h2>
            <p className="text-zinc-400">The modern tech job hunt is broken. You are not the problem.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-6 gap-6">
            {/* Bento Box 1 */}
            <motion.div variants={slideUp} className="md:col-span-4 p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-xl hover:bg-white/10 transition-colors">
              <div className="h-12 w-12 rounded-full bg-rose-500/20 flex items-center justify-center mb-6 border border-rose-500/30">
                <Send className="text-rose-400" />
              </div>
              <h3 className="text-2xl font-semibold mb-3">The Black Hole of Applications</h3>
              <p className="text-zinc-400 text-lg">Sending out 500+ resumes into the Workday void, only to receive auto-rejections at 2 AM. Your resume isn't being read by a human—it's getting filtered by ruthless ATS bots.</p>
            </motion.div>

            {/* Bento Box 2 */}
            <motion.div variants={slideUp} className="md:col-span-2 p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-xl hover:bg-white/10 transition-colors">
              <div className="h-12 w-12 rounded-full bg-cyan-500/20 flex items-center justify-center mb-6 border border-cyan-500/30">
                <BrainCircuit className="text-cyan-400" />
              </div>
              <h3 className="text-2xl font-semibold mb-3">Technical Interview Anxiety</h3>
              <p className="text-zinc-400 text-lg">Blanking out on LeetCode Mediums while an engineer stares at you over Zoom.</p>
            </motion.div>

            {/* Bento Box 3 */}
            <motion.div variants={slideUp} className="md:col-span-6 p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-xl hover:bg-white/10 transition-colors flex flex-col md:flex-row items-center gap-8">
              <div className="flex-1">
                <div className="h-12 w-12 rounded-full bg-purple-500/20 flex items-center justify-center mb-6 border border-purple-500/30">
                  <Briefcase className="text-purple-400" />
                </div>
                <h3 className="text-2xl font-semibold mb-3">Portfolio Fatigue</h3>
                <p className="text-zinc-400 text-lg">Building another generic To-Do app or Weather Dashboard. Recruiters are exhausted by tutorial clones. We'll show you how to build <i>one</i> high-impact project that stops scrollers in their tracks.</p>
              </div>
            </motion.div>
          </div>
        </motion.section>

        {/* --- INTERACTIVE ROADMAP --- */}
        <motion.section 
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="py-24"
        >
          <motion.div variants={slideUp} className="text-center mb-20">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">The Offer Blueprint</h2>
            <p className="text-zinc-400">Our battle-tested roadmap for Sunday's bootcamp.</p>
          </motion.div>

          <div className="relative max-w-4xl mx-auto">
            {/* Vertical Line */}
            <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-purple-500/50 via-cyan-500/50 to-transparent -translate-x-1/2"></div>

            {/* Timeline Steps */}
            {[
              { title: "Skill Gap Analysis", icon: Target, desc: "Identify exactly what hiring managers want versus what you currently have. No more blind studying." },
              { title: "High-Impact Networking", icon: Users, desc: "Bypass the application portal entirely. Learn the exact DMs and emails that get interviews." },
              { title: "The Interview Hack", icon: TerminalSquare, desc: "Master the behavioral and technical frameworks that make you look like a Senior engineer." },
              { title: "The Signed Offer", icon: FileCheck2, desc: "Negotiation tactics for entry-level devs to maximize compensation and start your career right." }
            ].map((step, index) => (
              <motion.div 
                key={index} 
                variants={slideUp} 
                className={`relative flex items-center mb-16 ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} flex-row`}
              >
                <div className="hidden md:block w-1/2"></div>
                <div className="absolute left-6 md:left-1/2 w-12 h-12 rounded-full bg-[#0a0a0a] border-2 border-purple-500 flex items-center justify-center -translate-x-1/2 z-10 shadow-[0_0_15px_rgba(168,85,247,0.4)]">
                  <step.icon size={20} className="text-purple-400" />
                </div>
                <div className="w-full md:w-1/2 pl-16 md:pl-0 md:px-12 text-left">
                  <div className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md hover:scale-[1.02] transition-transform duration-300">
                    <span className="text-purple-400 font-mono text-sm mb-2 block">Phase 0{index + 1}</span>
                    <h4 className="text-xl font-bold mb-2">{step.title}</h4>
                    <p className="text-zinc-400">{step.desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* --- CTA SECTION --- */}
        <motion.section 
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          variants={staggerContainer}
          className="py-24 text-center relative"
        >
          {/* Glowing Background Blob for CTA */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-lg h-64 bg-purple-600/20 blur-[100px] rounded-full z-0 pointer-events-none"></div>
          
          <div className="relative z-10 border border-white/10 rounded-3xl p-12 md:p-20 bg-white/[0.02] backdrop-blur-2xl">
            <motion.h2 variants={slideUp} className="text-4xl md:text-6xl font-bold mb-6">Stop Waiting. Start Building.</motion.h2>
            <motion.p variants={slideUp} className="text-xl text-zinc-400 mb-10 max-w-2xl mx-auto">
              Seats are strictly limited to ensure personalized resume reviews and 1-on-1 mock interviews. 
            </motion.p>
            <motion.div variants={slideUp}>
              <MagneticButton className="relative group overflow-hidden rounded-full bg-gradient-to-r from-purple-500 to-cyan-500 text-white px-12 py-5 font-bold text-xl transition-all shadow-[0_0_40px_rgba(168,85,247,0.4)] hover:shadow-[0_0_60px_rgba(6,182,212,0.6)]">
                <span className="relative z-10 flex items-center gap-2">
                  Claim My Seat Now <ChevronRight size={24} />
                </span>
                {/* Shine effect inside button */}
                <div className="absolute inset-0 -translate-x-full bg-white/20 skew-x-12 group-hover:animate-[shimmer_1.5s_infinite]"></div>
              </MagneticButton>
              <p className="mt-6 text-sm text-zinc-500 font-mono">100% Money-Back Guarantee if you don't land an interview in 90 days.</p>
            </motion.div>
          </div>
        </motion.section>

      </div>
    </div>
  );
}