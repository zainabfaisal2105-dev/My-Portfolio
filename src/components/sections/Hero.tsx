import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import profileImg from '@/assets/zainab-profile.png';
import { useTheme } from '@/lib/use-theme';
import { 
  Download, 
  ArrowRight, 
  Monitor, 
  User, 
  GraduationCap, 
  Cpu, 
  Sparkles, 
  Eye, 
  EyeOff, 
  Terminal, 
  Award,
  Activity,
  Code,
  ShieldCheck,
  Brain
} from 'lucide-react';

const badges = [
  { label: 'Python', y: -230, x: -190, delay: 0 },
  { label: 'AI', y: -180, x: 210, delay: 0.2 },
  { label: 'Machine Learning', y: 40, x: -230, delay: 0.4 },
  { label: 'LLMs', y: -260, x: 30, delay: 0.6 },
  { label: 'RAG', y: 60, x: 220, delay: 0.8 },
  { label: 'Prompt Engineering', y: 260, x: -140, delay: 1 },
  { label: 'Assembly', y: 280, x: 100, delay: 1.2 },
  { label: 'Networks', y: 300, x: 260, delay: 1.4 },
];

export function Hero() {
  const { theme } = useTheme();
  const [activeTab, setActiveTab] = useState<'profile' | 'specialties' | 'philosophy'>('profile');
  const [showPhoto, setShowPhoto] = useState<boolean>(true); // default to true so they see the gorgeous profile photo immediately!

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const } }
  };

  return (
    <section id="home" className="min-h-[100dvh] pt-24 md:pt-0 flex items-center relative overflow-hidden">
      <div className="bg-neural-grid" />
      <div className="absolute inset-0 bg-gradient-to-b from-background/0 via-background/50 to-background pointer-events-none" />
      
      <div className="container mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center z-10">
        
        {/* Left Content */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-start gap-8 max-w-2xl"
        >
          <motion.div variants={itemVariants} className="inline-flex items-center gap-3 px-4 py-2 border border-primary/20 rounded-full bg-primary/5 text-primary text-sm font-mono tracking-wider shadow-[0_0_15px_rgba(0,240,255,0.1)]">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse shadow-[0_0_8px_rgba(0,240,255,0.8)]" />
            Computer Science @ UMT
          </motion.div>
          
          <motion.h1 variants={itemVariants} className="text-6xl sm:text-7xl md:text-8xl lg:text-[7rem] font-hero font-normal italic leading-[0.98] tracking-tight text-transparent bg-clip-text bg-gradient-to-b from-foreground via-foreground to-foreground/40 drop-shadow-sm">
            Zainab<br />Faisal
          </motion.h1>

          <motion.div variants={itemVariants} className="text-lg md:text-xl font-mono text-primary flex flex-wrap items-center gap-4">
            <span>AI Systems</span> 
            <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground/50" /> 
            <span>Machine Learning</span> 
            <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground/50" /> 
            <span>Low-Level Architecture</span>
          </motion.div>

          <motion.p variants={itemVariants} className="text-2xl md:text-3xl font-medium font-sans text-foreground/90 leading-tight">
            "I study how machines think,<br/>communicate, and learn."
          </motion.p>

          <motion.p variants={itemVariants} className="text-base md:text-lg text-muted-foreground font-sans max-w-xl leading-relaxed">
            Exploring technology from deep low-level computer architecture and networks up to highly intelligent AI systems.
          </motion.p>

          <motion.div variants={itemVariants} className="flex flex-wrap gap-4 mt-4">
            <a href="#projects" className="theme-button group relative overflow-hidden">
              <span className="relative z-10 flex items-center">
                Explore My Work
                <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
              </span>
            </a>
            <a href="#cyberos" className="theme-button bg-transparent border-border text-foreground hover:bg-muted group flex items-center">
              <Monitor size={18} className="mr-2 group-hover:animate-bounce" />
              Launch Zainab.OS
            </a>
            <button 
              className="px-6 py-3 border border-border rounded-lg text-sm font-sans flex items-center text-muted-foreground hover:text-foreground transition-colors cursor-not-allowed opacity-50"
              title="Resume coming soon"
            >
              <Download size={16} className="mr-2" />
              Resume
            </button>
          </motion.div>
        </motion.div>

        {/* Right Content - Interactive Zainab Dossier Card */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-md mx-auto lg:mr-0 flex flex-col z-10"
        >
          {/* Neural glow ring background */}
          <div className="absolute -inset-2 bg-gradient-to-tr from-primary via-secondary to-transparent rounded-[2rem] blur-xl opacity-20 transition duration-1000 theme-neural-only pointer-events-none"></div>

          {/* Dossier Card Panel */}
          <div className={`w-full min-h-[380px] border-2 flex flex-col overflow-hidden font-mono text-xs transition-all ${
            theme === 'y2k'
              ? 'bg-[#ffe8cc] border-[#1c0d02] shadow-[6px_6px_0_#1c0d02]'
              : theme === 'clean'
              ? 'bg-card border-border shadow-xl rounded-2xl'
              : 'bg-[#0c0f17]/90 border-primary/40 rounded-2xl shadow-[0_0_30px_rgba(0,240,255,0.15)] backdrop-blur-xl'
          }`}>
            
            {/* Window Top Bar / Tabs */}
            <div className={`px-3 py-2 flex flex-wrap gap-1.5 border-b-2 items-center justify-between ${
              theme === 'y2k'
                ? 'bg-[#eb96eb] border-[#1c0d02]'
                : theme === 'clean'
                ? 'bg-muted/50 border-border'
                : 'bg-primary/10 border-primary/30'
            }`}>
              <div className="flex items-center gap-1.5">
                <Terminal size={14} className="text-primary animate-pulse" />
                <span className="font-bold text-[10px]">Zainab.sys [Dossier]</span>
              </div>
              
              <div className="flex gap-1">
                <button 
                  onClick={() => setActiveTab('profile')}
                  className={`px-2 py-0.5 text-[9px] border font-bold transition-all cursor-pointer ${
                    activeTab === 'profile'
                      ? 'bg-primary text-white border-primary'
                      : 'border-transparent text-muted-foreground hover:bg-foreground/5'
                  } ${theme === 'y2k' ? '' : 'rounded'}`}
                >
                  Dossier
                </button>
                <button 
                  onClick={() => setActiveTab('specialties')}
                  className={`px-2 py-0.5 text-[9px] border font-bold transition-all cursor-pointer ${
                    activeTab === 'specialties'
                      ? 'bg-primary text-white border-primary'
                      : 'border-transparent text-muted-foreground hover:bg-foreground/5'
                  } ${theme === 'y2k' ? '' : 'rounded'}`}
                >
                  Specialties
                </button>
                <button 
                  onClick={() => setActiveTab('philosophy')}
                  className={`px-2 py-0.5 text-[9px] border font-bold transition-all cursor-pointer ${
                    activeTab === 'philosophy'
                      ? 'bg-primary text-white border-primary'
                      : 'border-transparent text-muted-foreground hover:bg-foreground/5'
                  } ${theme === 'y2k' ? '' : 'rounded'}`}
                >
                  Philosophy
                </button>
              </div>
            </div>

            {/* Card Content Area */}
            <div className="flex-1 p-4 flex flex-col justify-between min-h-[300px]">
              <AnimatePresence mode="wait">
                {activeTab === 'profile' && (
                  <motion.div
                    key="profile"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className="flex flex-col gap-4 text-left"
                  >
                    <div className="flex items-start gap-4">
                      {/* Interactive Profile Pic / Avatar Container */}
                      <div className="relative w-20 h-20 rounded-xl overflow-hidden border border-border bg-muted/30 shrink-0 shadow-inner group">
                        {showPhoto ? (
                          <img 
                            src={profileImg} 
                            alt="Zainab profile" 
                            className="w-full h-full object-cover object-center animate-fade-in"
                            referrerPolicy="no-referrer"
                          />
                        ) : (
                          <div className="w-full h-full flex flex-col items-center justify-center bg-primary/10 text-primary font-bold font-display text-lg">
                            <span>ZF</span>
                            <span className="text-[6px] text-muted-foreground/80 tracking-widest mt-0.5 uppercase">Core</span>
                          </div>
                        )}
                        <button 
                          onClick={() => setShowPhoto(prev => !prev)}
                          className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white cursor-pointer"
                          title="Switch View"
                        >
                          {showPhoto ? <EyeOff size={14} /> : <Eye size={14} />}
                        </button>
                      </div>

                      {/* Profile details */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1">
                          <h4 className="text-base font-bold text-foreground">Zainab Faisal</h4>
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                        </div>
                        <p className="text-[10px] text-primary font-bold flex items-center gap-1 mt-0.5">
                          <GraduationCap size={12} />
                          BS Computer Science @ UMT
                        </p>
                        <p className="text-[10px] text-muted-foreground mt-1 leading-relaxed font-sans">
                          A builder working at the intersection of neural networks, memory models, and systems.
                        </p>
                      </div>
                    </div>

                    <div className="space-y-1.5 border-t border-dashed border-border/60 pt-3">
                      <div className="flex justify-between py-1 border-b border-border/20">
                        <span className="text-muted-foreground flex items-center gap-1">
                          <User size={10} /> Focus:
                        </span>
                        <span className="text-foreground font-bold">Artificial Intelligence</span>
                      </div>
                      <div className="flex justify-between py-1 border-b border-border/20">
                        <span className="text-muted-foreground flex items-center gap-1">
                          <Cpu size={10} /> low-level:
                        </span>
                        <span className="text-foreground font-bold">Assembly, C++</span>
                      </div>
                      <div className="flex justify-between py-1 border-b border-border/20">
                        <span className="text-muted-foreground flex items-center gap-1">
                          <Sparkles size={10} /> ML Frameworks:
                        </span>
                        <span className="text-foreground font-bold">CNNs, ResNet50, RAG</span>
                      </div>
                    </div>

                    {/* Quick action info toggle */}
                    <button 
                      onClick={() => setShowPhoto(prev => !prev)}
                      className="text-[9px] text-primary/70 hover:text-primary transition-colors mt-1 font-bold flex items-center gap-1 text-left w-fit cursor-pointer border border-primary/20 px-2 py-1 rounded bg-primary/5 hover:bg-primary/10"
                    >
                      {showPhoto ? <Sparkles size={10} className="animate-pulse" /> : <Eye size={10} />}
                      {showPhoto ? "Switch to Cyberspace Avatar Mode" : "Reveal Deployed Profile Photo"}
                    </button>
                  </motion.div>
                )}

                {activeTab === 'specialties' && (
                  <motion.div
                    key="specialties"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className="flex flex-col gap-3 text-left w-full"
                  >
                    <div className="text-[10px] text-secondary font-bold flex items-center gap-1 mb-1">
                      <Activity size={12} className="animate-pulse" />
                      SYSTEM CAPABILITY METRICS
                    </div>
                    
                    <div className="space-y-3">
                      <div>
                        <div className="flex justify-between text-[10px] font-bold mb-1">
                          <span className="flex items-center gap-1">▸ AI Systems & Orchestration</span>
                          <span className="text-primary">92%</span>
                        </div>
                        <div className="h-2 bg-muted border border-border rounded-full overflow-hidden p-0.5">
                          <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: "92%" }}
                            transition={{ duration: 0.8 }}
                            className="h-full bg-primary rounded-full"
                          />
                        </div>
                      </div>

                      <div>
                        <div className="flex justify-between text-[10px] font-bold mb-1">
                          <span className="flex items-center gap-1">▸ Deep Learning / ResNet50</span>
                          <span className="text-primary">85%</span>
                        </div>
                        <div className="h-2 bg-muted border border-border rounded-full overflow-hidden p-0.5">
                          <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: "85%" }}
                            transition={{ duration: 0.8 }}
                            className="h-full bg-primary rounded-full"
                          />
                        </div>
                      </div>

                      <div>
                        <div className="flex justify-between text-[10px] font-bold mb-1">
                          <span className="flex items-center gap-1">▸ Systems Engineering (C++, Assembly)</span>
                          <span className="text-primary">80%</span>
                        </div>
                        <div className="h-2 bg-muted border border-border rounded-full overflow-hidden p-0.5">
                          <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: "80%" }}
                            transition={{ duration: 0.8 }}
                            className="h-full bg-primary rounded-full"
                          />
                        </div>
                      </div>

                      <div>
                        <div className="flex justify-between text-[10px] font-bold mb-1">
                          <span className="flex items-center gap-1">▸ Network Traffic Audit & Scapy</span>
                          <span className="text-primary">78%</span>
                        </div>
                        <div className="h-2 bg-muted border border-border rounded-full overflow-hidden p-0.5">
                          <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: "78%" }}
                            transition={{ duration: 0.8 }}
                            className="h-full bg-primary rounded-full"
                          />
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {activeTab === 'philosophy' && (
                  <motion.div
                    key="philosophy"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className="flex flex-col gap-3 text-left"
                  >
                    <div className="text-[10px] text-secondary font-bold flex items-center gap-1 mb-1">
                      <Award size={12} />
                      ENGINEERING VALUES & VISION
                    </div>

                    <div className="space-y-3 font-mono text-[10px] leading-relaxed text-muted-foreground">
                      <div className="border-l-2 border-primary pl-2.5">
                        <span className="text-foreground font-bold block mb-0.5">Abstraction Bridging</span>
                        "True capability is moving seamlessly between logic gates, registers, high-level algorithms, and neural nets."
                      </div>
                      
                      <div className="border-l-2 border-primary pl-2.5">
                        <span className="text-foreground font-bold block mb-0.5">Rigorous System Ethics</span>
                        "With powerful intelligence comes the absolute necessity to secure, audit, and safeguard our cognitive pipelines."
                      </div>

                      <div className="border-l-2 border-primary pl-2.5">
                        <span className="text-foreground font-bold block mb-0.5">Continuous Exploration</span>
                        "The architecture changes daily; the ultimate skill is the speed and clarity of learning the new state."
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Card Footer Info */}
              <div className={`mt-4 pt-2 border-t border-dashed border-border/40 text-[9px] flex justify-between text-muted-foreground`}>
                <span>SECURE CLIENT HANDSHAKE</span>
                <span className="font-mono text-primary flex items-center gap-1">
                  <span className="w-1 h-1 rounded-full bg-primary animate-ping" />
                  STANDBY
                </span>
              </div>
            </div>

          </div>

          {/* Floating Badges */}
          <div className="absolute inset-0 pointer-events-none hidden md:block">
            {badges.map((badge, index) => (
              <motion.div
                key={badge.label}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ 
                  opacity: 0.85, 
                  scale: 1,
                  y: [badge.y, badge.y - 12, badge.y],
                  x: badge.x
                }}
                transition={{
                  opacity: { duration: 0.8, delay: 1 + badge.delay },
                  scale: { duration: 0.8, delay: 1 + badge.delay, type: "spring" },
                  y: { duration: 4.5 + (index % 2), repeat: Infinity, repeatType: "reverse", ease: "easeInOut", delay: badge.delay }
                }}
                className="absolute top-[180px] left-1/2 -translate-x-1/2 -translate-y-1/2 px-2.5 py-1 bg-card/70 backdrop-blur-md border border-border/40 rounded-full text-[10px] font-mono text-foreground whitespace-nowrap shadow-md z-20"
              >
                {badge.label}
              </motion.div>
            ))}
          </div>
          
          {/* Ambient Glows */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[140%] bg-primary/5 rounded-full blur-[100px] -z-10 pointer-events-none mix-blend-screen" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[100%] h-[100%] bg-secondary/5 rounded-full blur-[80px] -z-10 pointer-events-none mix-blend-screen translate-x-10 translate-y-10" />
        </motion.div>

      </div>
    </section>
  );
}
