import { motion } from 'framer-motion';
import profileImg from '@/assets/zainab-profile.png';
import { Download, ArrowRight, Bot } from 'lucide-react';
import { useChat } from '@/lib/use-chat';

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
  const { open } = useChat();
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
            <button onClick={open} className="theme-button bg-transparent border-border text-foreground hover:bg-muted group">
              <Bot size={18} className="mr-2 group-hover:animate-bounce" />
              Talk to Nova
            </button>
            <button 
              className="px-6 py-3 border border-border rounded-lg text-sm font-sans flex items-center text-muted-foreground hover:text-foreground transition-colors cursor-not-allowed opacity-50"
              title="Resume coming soon"
            >
              <Download size={16} className="mr-2" />
              Resume
            </button>
          </motion.div>
        </motion.div>

        {/* Right Content - Image & Badges */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 0.4 }}
          className="relative h-[360px] md:h-[420px] w-full flex items-start justify-center pt-0 mt-8 lg:mt-2"
        >
          {/* Central Image */}
          <motion.div 
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6, ease: [0.16, 1, 0.3, 1] as const }}
            className="relative z-10 group mt-2"
          >
            {/* Neural glow ring */}
            <div className="absolute -inset-2 bg-gradient-to-tr from-primary via-secondary to-transparent rounded-[2rem] blur-xl opacity-20 group-hover:opacity-40 transition duration-1000 theme-neural-only"></div>
            
            <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-[1.5rem] overflow-hidden theme-image-frame p-2 bg-card/40 backdrop-blur-xl border border-border/50 shadow-2xl">
              <div className="w-full h-full rounded-xl overflow-hidden relative bg-muted/20">
                <img 
                  src={profileImg} 
                  alt="Zainab Faisal" 
                  className="w-full h-full object-cover object-center transform scale-100 group-hover:scale-105 transition-transform duration-700 ease-out"
                />
              </div>
            </div>
            
            {/* Retro Window frame details for Y2K */}
            <div className="y2k-window-header absolute top-0 left-0 right-0 -mt-6 z-20 shadow-[2px_2px_0_#000]">
              <span>ZAINAB.JPG</span>
              <div className="flex gap-1"><span className="w-3 h-3 bg-[#c0c0c0] border border-black"/></div>
            </div>
            
            {/* Corner decorative brackets for Neural */}
            <div className="absolute -top-4 -left-4 w-8 h-8 border-t-2 border-l-2 border-primary/50 rounded-tl-lg theme-neural-only transition-all duration-500 group-hover:border-primary group-hover:-translate-x-1 group-hover:-translate-y-1"></div>
            <div className="absolute -top-4 -right-4 w-8 h-8 border-t-2 border-r-2 border-primary/50 rounded-tr-lg theme-neural-only transition-all duration-500 group-hover:border-primary group-hover:translate-x-1 group-hover:-translate-y-1"></div>
            <div className="absolute -bottom-4 -left-4 w-8 h-8 border-b-2 border-l-2 border-primary/50 rounded-bl-lg theme-neural-only transition-all duration-500 group-hover:border-primary group-hover:-translate-x-1 group-hover:translate-y-1"></div>
            <div className="absolute -bottom-4 -right-4 w-8 h-8 border-b-2 border-r-2 border-primary/50 rounded-br-lg theme-neural-only transition-all duration-500 group-hover:border-primary group-hover:translate-x-1 group-hover:translate-y-1"></div>
          </motion.div>

          {/* Floating Badges */}
          <div className="absolute inset-0 pointer-events-none">
            {badges.map((badge, index) => (
              <motion.div
                key={badge.label}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ 
                  opacity: 1, 
                  scale: 1,
                  y: [badge.y, badge.y - 15, badge.y],
                  x: badge.x
                }}
                transition={{
                  opacity: { duration: 0.8, delay: 1 + badge.delay },
                  scale: { duration: 0.8, delay: 1 + badge.delay, type: "spring" },
                  y: { duration: 4 + (index % 2), repeat: Infinity, repeatType: "reverse", ease: "easeInOut", delay: badge.delay }
                }}
                className="absolute top-[180px] md:top-[210px] left-1/2 -translate-x-1/2 -translate-y-1/2 px-3 py-1.5 bg-card/60 backdrop-blur-md border border-border/50 rounded-full text-xs font-mono text-foreground whitespace-nowrap shadow-lg z-20"
              >
                {badge.label}
              </motion.div>
            ))}
          </div>
          
          {/* Ambient Glow */}
          <div className="absolute top-[180px] md:top-[210px] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] h-[150%] bg-primary/5 rounded-full blur-[120px] -z-10 pointer-events-none mix-blend-screen" />
          <div className="absolute top-[180px] md:top-[210px] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[100%] h-[100%] bg-secondary/5 rounded-full blur-[100px] -z-10 pointer-events-none mix-blend-screen translate-x-20 translate-y-20" />
        </motion.div>

      </div>
    </section>
  );
}
