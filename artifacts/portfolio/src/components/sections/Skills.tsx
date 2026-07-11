import { motion } from 'framer-motion';

const layers = [
  {
    id: "LAYER 5",
    name: "DEVELOPMENT",
    items: "React, Flask, APIs, Databases, Cloud fundamentals",
    color: "border-primary"
  },
  {
    id: "LAYER 4",
    name: "NETWORKS & SECURITY",
    items: "Computer Networks, Packet Analysis, Scapy, Security Fundamentals",
    color: "border-secondary"
  },
  {
    id: "LAYER 3",
    name: "INTELLIGENCE",
    items: "Machine Learning, Deep Learning, Scikit-learn, TensorFlow, Pandas, NumPy, LLMs, RAG, Prompt Engineering",
    color: "border-primary"
  },
  {
    id: "LAYER 2",
    name: "SOFTWARE ENGINEERING",
    items: "C++, Python, JavaScript, SQL, Git",
    color: "border-secondary"
  },
  {
    id: "LAYER 1",
    name: "SYSTEMS FOUNDATION",
    items: "Assembly, Computer Architecture, Operating Systems, Low-level concepts",
    color: "border-primary"
  }
];

export function Skills() {
  return (
    <section id="skills" className="py-24 relative">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row gap-16 items-start">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="md:w-1/3 sticky top-32"
          >
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">
              Technology <span className="text-primary">Layers</span>
            </h2>
            <p className="font-sans text-muted-foreground text-lg leading-relaxed">
              I view technology not as isolated tools, but as a stack of interconnected layers. From bare metal instructions up to generative intelligence.
            </p>
          </motion.div>

          <div className="md:w-2/3 flex flex-col gap-6 w-full">
            {layers.map((layer, index) => (
              <motion.div
                key={layer.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`theme-card p-6 md:p-8 border-l-4 ${layer.color} relative overflow-hidden group`}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                
                <div className="flex items-center gap-4 mb-3 relative z-10">
                  <span className="font-mono text-xs font-bold px-2 py-1 bg-background rounded text-muted-foreground border border-border">
                    {layer.id}
                  </span>
                  <h3 className="font-display text-xl font-bold tracking-tight">
                    {layer.name}
                  </h3>
                </div>
                
                <p className="font-mono text-sm leading-relaxed text-foreground/80 relative z-10">
                  {layer.items}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
