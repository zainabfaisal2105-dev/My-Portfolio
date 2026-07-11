import { motion } from 'framer-motion';
import { Award } from 'lucide-react';

const certs = [
  { title: "Building Software with Generative AI", issuer: "ICFCS 2026" },
  { title: "AWS Foundations Workshop", issuer: "ICFCS 2026" },
  { title: "Youth Flagship Program", issuer: "YEF" },
  { title: "AI Ambassador", issuer: "MindHYVE" }
];

export function Certifications() {
  return (
    <section className="py-24 bg-card/20 border-t border-border/50">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 border-b border-border/50 pb-6">
          <motion.h2 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-display font-bold"
          >
            Certifications
          </motion.h2>
          <span className="font-mono text-muted-foreground hidden md:block">/verified</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {certs.map((cert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="theme-card p-6 border border-border hover:border-primary group relative overflow-hidden h-full flex flex-col justify-between"
            >
              <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="absolute -left-4 -bottom-4 opacity-5 group-hover:opacity-10 transition-opacity">
                <Award size={100} />
              </div>

              <div>
                <span className="font-mono text-xs text-primary mb-3 block border border-primary/30 inline-block px-2 py-0.5 rounded">
                  {cert.issuer}
                </span>
                <h3 className="font-sans font-bold text-lg leading-tight relative z-10">
                  {cert.title}
                </h3>
              </div>
              
              <div className="mt-8 flex justify-end relative z-10">
                <Award className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
