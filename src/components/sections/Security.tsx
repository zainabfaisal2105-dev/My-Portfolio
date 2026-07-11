import { motion } from 'framer-motion';

export function Security() {
  return (
    <section className="py-16 md:py-24 bg-card/30 border-y border-border/50 relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSIjZmZmIiBmaWxsLW9wYWNpdHk9IjAuMDMiIGZpbGwtcnVsZT0iZXZlbm9kZCI+PHBhdGggZD0iTTAgMGg0MHY0MEgwaHoiLz48L2c+PC9zdmc+')] opacity-20 pointer-events-none mix-blend-overlay" />
      
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto text-center"
        >
          <div className="inline-block px-4 py-1 border border-secondary/50 rounded-full text-secondary font-mono text-xs mb-8 tracking-widest uppercase">
            System Analysis
          </div>
          
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-8">
            Security <span className="text-secondary">Curiosity</span>
          </h2>
          
          <p className="text-lg md:text-2xl font-sans text-muted-foreground leading-relaxed max-w-3xl mx-auto mb-12">
            "I am interested in understanding how systems communicate, fail, and can be protected."
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-left">
            {[
              "Network security concepts",
              "Packet analysis",
              "System behavior",
              "Security fundamentals"
            ].map((item, i) => (
              <div key={i} className="theme-card p-4 flex items-start gap-3 border border-border/50">
                <div className="w-1.5 h-1.5 rounded-full bg-secondary mt-2 shrink-0" />
                <span className="font-mono text-sm">{item}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
