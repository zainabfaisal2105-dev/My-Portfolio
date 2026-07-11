import { motion } from 'framer-motion';
import { Cpu, Server, Network, BrainCircuit } from 'lucide-react';

export function About() {
  const cards = [
    { icon: <Cpu className="w-6 h-6 text-primary" />, title: 'BS Computer Science @ UMT' },
    { icon: <BrainCircuit className="w-6 h-6 text-secondary" />, title: 'AI Systems Explorer' },
    { icon: <Server className="w-6 h-6 text-primary" />, title: 'Software Developer' },
    { icon: <Network className="w-6 h-6 text-secondary" />, title: 'Systems Thinker' },
  ];

  return (
    <section id="about" className="py-24 relative z-10">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl"
        >
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-12">
            How I Think About <span className="text-primary">Technology</span>
          </h2>
          
          <div className="prose prose-lg dark:prose-invert prose-p:font-sans prose-p:text-muted-foreground prose-p:leading-relaxed max-w-none">
            <p className="text-xl md:text-2xl text-foreground font-medium mb-8">
              My interest in computer science started from understanding what happens beneath the surface.
            </p>
            <p>
              From memory, instructions, and architecture to networks and artificial intelligence. I enjoy moving between layers: low-level systems, software engineering, and intelligent applications.
            </p>
            <p>
              Currently exploring AI systems, LLM applications, and agentic AI. The goal isn't just to use models, but to understand the infrastructure that makes intelligence possible.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16">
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
                <h3 className="font-mono text-xs md:text-sm font-medium tracking-tight">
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
