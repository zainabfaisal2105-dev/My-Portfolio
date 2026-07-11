import { motion } from 'framer-motion';

export function Exploring() {
  const topics = [
    "Agentic AI",
    "LLM Applications",
    "Reinforcement Learning",
    "Cybersecurity Foundations",
    "Cloud Computing"
  ];

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 border border-border rounded-full bg-card mb-8">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Living Section</span>
          </div>

          <h2 className="text-3xl md:text-5xl font-display font-bold mb-12">
            What I'm <span className="text-secondary">Exploring</span>
          </h2>

          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {topics.map((topic, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="px-6 py-3 theme-card rounded-full border border-border hover:border-secondary hover:text-secondary cursor-default transition-colors font-mono text-sm"
              >
                {topic}
              </motion.div>
            ))}
          </div>

          <div className="bg-primary/5 border border-primary/20 p-6 rounded-2xl inline-block max-w-xl text-center">
            <span className="font-mono text-xs text-primary mb-2 block">CURRENT FOCUS</span>
            <p className="font-sans text-lg text-foreground font-medium">
              Panaversity Agentic AI Architect Program
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
