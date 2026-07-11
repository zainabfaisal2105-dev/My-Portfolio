import { motion } from 'framer-motion';

const timeline = [
  {
    year: '2023',
    title: 'Started BS Computer Science',
    desc: 'Began the journey of understanding machines from the inside out.',
    points: []
  },
  {
    year: '2025',
    title: 'Machine Learning & Software Systems',
    desc: 'Built machine learning projects and explored core data concepts.',
    points: ['Classification models', 'Data processing', 'Software systems']
  },
  {
    year: '2026',
    title: 'Generative AI & TriCore AI',
    desc: 'Moved into Generative AI and built multi-engine AI architecture.',
    points: ['LLMs & RAG', 'Prompt Engineering', 'Agentic AI', 'Multi-engine architecture']
  },
  {
    year: 'Future',
    title: 'Pushing Boundaries',
    desc: 'Continuing the exploration into advanced and secure systems.',
    points: ['Advanced AI systems', 'Cybersecurity', 'Reinforcement Learning']
  }
];

export function Journey() {
  return (
    <section id="journey" className="py-24 relative border-t border-border/50">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-display font-bold">
            Tech <span className="text-secondary">Journey</span>
          </h2>
        </motion.div>

        <div className="relative wrap overflow-hidden p-4 md:p-10 h-full">
          <div className="border-2-2 absolute border-opacity-20 border-primary h-full border left-[19px] md:left-1/2"></div>
          
          {timeline.map((item, index) => {
            const isLeft = index % 2 === 0;
            return (
              <motion.div 
                key={item.year}
                initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6 }}
                className={`mb-12 flex justify-between items-center w-full ${isLeft ? 'flex-row-reverse md:flex-row' : 'flex-row-reverse'}`}
              >
                <div className="order-1 hidden md:block md:w-5/12"></div>
                
                <div className="z-20 flex items-center order-1 bg-card shadow-xl w-10 h-10 rounded-full border-4 border-primary">
                  <h1 className="mx-auto font-mono text-xs font-bold text-foreground">
                    {index + 1}
                  </h1>
                </div>
                
                <div className="order-1 theme-card w-[calc(100%-3rem)] md:w-5/12 px-6 py-8 relative">
                  <div className="y2k-window-header absolute top-0 left-0 right-0">
                    <span>TIMELINE.DAT</span>
                  </div>
                  
                  <span className="font-mono text-primary text-sm font-bold tracking-widest">{item.year}</span>
                  <h3 className="mb-3 font-display font-bold text-xl md:text-2xl mt-1">{item.title}</h3>
                  <p className="text-sm leading-snug tracking-wide text-muted-foreground text-opacity-100 font-sans mb-4">
                    {item.desc}
                  </p>
                  
                  {item.points.length > 0 && (
                    <ul className="flex flex-col gap-2">
                      {item.points.map((point, i) => (
                        <li key={i} className="text-xs font-mono text-foreground flex items-center gap-2">
                          <span className="w-1 h-1 bg-secondary rounded-full" />
                          {point}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
