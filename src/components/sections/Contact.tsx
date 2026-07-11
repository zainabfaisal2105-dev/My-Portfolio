import { motion } from 'framer-motion';
import { Linkedin, Mail } from 'lucide-react';

export function Contact() {
  return (
    <section id="contact" className="py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-primary/5 pointer-events-none" />
      
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto text-center theme-card p-8 md:p-16 border border-border relative overflow-hidden"
        >
          <div className="y2k-window-header absolute top-0 left-0 right-0">
            <span>CONTACT.EXE</span>
          </div>

          <h2 className="text-3xl md:text-5xl lg:text-6xl font-display font-bold mb-6 mt-4">
            Let's Build Something <span className="text-primary block md:inline">Intelligent.</span>
          </h2>
          
          <p className="text-lg md:text-xl font-sans text-muted-foreground mb-12 max-w-2xl mx-auto">
            Whether it's discussing low-level architecture, multi-engine LLM systems, or new opportunities in AI — my inbox is open.
          </p>

          <div className="flex flex-col sm:flex-row justify-center items-center gap-6">
            <a 
              href="mailto:xanab2105@gmail.com"
              style={{ textTransform: 'none' }}
              className="theme-button w-full sm:w-auto bg-primary text-primary-foreground hover:scale-105 transition-transform font-mono font-bold flex items-center justify-center group normal-case"
            >
              <Mail className="w-5 h-5 mr-3" />
              xanab2105@gmail.com
            </a>
            
            <div className="flex gap-4">
              <a 
                href="https://www.linkedin.com/in/zainab-faisal-001320406/" 
                target="_blank" 
                rel="noreferrer"
                className="w-12 h-12 rounded-full border border-border flex items-center justify-center hover:bg-card hover:border-primary hover:text-primary transition-all hover:scale-110 bg-background"
                title="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
