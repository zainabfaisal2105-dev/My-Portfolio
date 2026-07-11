import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export function Philosophy() {
  const steps = [
    { label: "Prompt", desc: "Engineering context and constraint" },
    { label: "Context", desc: "Grounding the model in reality" },
    { label: "Model", desc: "The probabilistic reasoning engine" },
    { label: "Evaluation", desc: "Measuring reliability and truth" }
  ];

  return (
    <section id="philosophy" className="py-24 bg-card/20 border-t border-border/50 relative">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:w-1/2"
          >
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">
              How I Build <span className="text-primary">AI Systems</span>
            </h2>
            <div className="prose prose-lg dark:prose-invert font-sans text-muted-foreground">
              <p>
                AI is not only about using models. It is about:
              </p>
              <ul className="list-disc font-mono text-sm my-6 ml-4 text-foreground/80 space-y-2">
                <li>Designing behavior</li>
                <li>Creating constraints</li>
                <li>Engineering prompts</li>
                <li>Controlling outputs</li>
                <li>Evaluating reliability</li>
              </ul>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:w-1/2 w-full"
          >
            <div className="theme-card p-8 font-mono relative">
              <div className="y2k-window-header absolute top-0 left-0 right-0">
                <span>PIPELINE.SYS</span>
              </div>
              
              <div className="flex flex-col gap-6 mt-4">
                {steps.map((step, i) => (
                  <div key={i} className="flex items-center gap-4 relative">
                    <div className="w-12 h-12 rounded-full border border-primary flex items-center justify-center bg-background text-primary font-bold z-10">
                      0{i + 1}
                    </div>
                    <div className="flex-1 bg-muted/50 p-4 border border-border/50 rounded flex flex-col justify-center">
                      <span className="text-sm font-bold text-foreground">{step.label}</span>
                      <span className="text-xs text-muted-foreground">{step.desc}</span>
                    </div>
                    {i < steps.length - 1 && (
                      <div className="absolute left-6 top-12 bottom-[-24px] w-px bg-primary/30 z-0" />
                    )}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
