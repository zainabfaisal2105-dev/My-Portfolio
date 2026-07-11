import { motion } from 'framer-motion';
import { Cpu, Server, Network, BrainCircuit, ShieldAlert, Award, Star, Terminal } from 'lucide-react';

export function About() {
  const cards = [
    { icon: <Cpu className="w-6 h-6 text-primary" />, title: 'BS Computer Science @ UMT' },
    { icon: <BrainCircuit className="w-6 h-6 text-secondary" />, title: 'AI Systems Explorer' },
    { icon: <Server className="w-6 h-6 text-primary" />, title: 'Software Developer' },
    { icon: <Network className="w-6 h-6 text-secondary" />, title: 'Systems Thinker' },
  ];

  const highlights = [
    {
      icon: <BrainCircuit className="w-5 h-5 text-primary shrink-0" />,
      title: "Neural Architecture & LLM Orchestration",
      description: "Deep dive into model behaviors, convolutional neural nets, and prompt injection defense strategies. I build systems that orchestrate smart sub-agent workflows."
    },
    {
      icon: <Terminal className="w-5 h-5 text-secondary shrink-0" />,
      title: "Assembly & Low-Level Instruction Sets",
      description: "Exploring the bedrock of hardware. I write x86 assembly, dissect instruction cycles, and develop custom sub-processor emulators to master machine limits."
    },
    {
      icon: <ShieldAlert className="w-5 h-5 text-primary shrink-0" />,
      title: "Cyber Security & Traffic Analysis",
      description: "Hands-on experience auditing API gateways, examining indirect poisoning vectors, and analyzing network packets to build robust defensive loops."
    }
  ];

  return (
    <section id="about" className="py-24 relative z-10">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="max-w-5xl"
        >
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">
            About <span className="text-primary">Zainab Faisal</span>
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-primary to-secondary mb-12 rounded-full" />
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Biography text */}
            <div className="lg:col-span-7 space-y-6 prose prose-lg dark:prose-invert prose-p:font-sans prose-p:text-muted-foreground prose-p:leading-relaxed max-w-none">
              <p className="text-xl md:text-2xl text-foreground font-medium mb-6">
                Hello, I am Zainab. I am a Computer Science Undergrad at the University of Management and Technology (UMT) with a deep fascination for complex computation.
              </p>
              <p>
                My exploration into computer science is guided by a core philosophy: **never treat the machine as a black box**. Whether I am debugging x86 instruction registers at the lowest hardware tier or building complex orchestrations with LLMs, I aim to understand the underlying mechanics that enable intelligent actions.
              </p>
              <p>
                I thrive on solving difficult problems that bridge hardware logic with high-level cognitive models. I build, audit, and analyze low-level emulators and intelligent systems, always prioritizing safety, speed, and design precision.
              </p>
            </div>

            {/* Structured highlights list */}
            <div className="lg:col-span-5 space-y-5">
              <div className="font-mono text-xs uppercase text-primary font-bold tracking-widest mb-2 flex items-center gap-1.5">
                <Star size={12} className="animate-pulse" /> Core Technical Spheres
              </div>
              {highlights.map((item, idx) => (
                <div 
                  key={idx}
                  className="theme-card p-4 flex gap-3.5 border border-border/60 bg-card/30 backdrop-blur-sm rounded-xl hover:border-primary/40 transition-colors"
                >
                  <div className="p-2 bg-background border border-border/50 rounded-lg h-fit">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="font-mono text-xs font-bold text-foreground mb-1">
                      {item.title}
                    </h4>
                    <p className="text-[10px] text-muted-foreground leading-relaxed font-sans">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Cards section */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-20">
            {cards.map((card, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="theme-card p-6 flex flex-col items-center justify-center text-center gap-4"
              >
                <div className="p-3 rounded-full bg-background border border-border">
                  {card.icon}
                </div>
                <h3 className="font-mono text-xs md:text-sm font-medium tracking-tight text-foreground">
                  {card.title}
                </h3>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
