import { motion } from 'framer-motion';
import tricoreImg from '@/assets/project-tricore.jpg';
import deepfakeImg from '@/assets/project-deepfake.jpg';
import packetImg from '@/assets/project-packetsniffer.jpg';
import classifierImg from '@/assets/project-classifier.jpg';
import deliveryImg from '@/assets/project-delivery.jpg';
import attendanceImg from '@/assets/project-attendance.jpg';

const projects = [
  {
    title: "TriCore AI",
    subtitle: "Designing intelligence through control.",
    desc: "A multi-engine LLM system designed around specialized AI behavior.",
    img: tricoreImg,
    tech: "Prompt engineering, System design, RAG architecture, Temperature control, Token optimization, AI evaluation, Multi-theme UI",
    architecture: [
      { name: "Spark", detail: "Fast creative assistant" },
      { name: "Lens", detail: "RAG document assistant" },
      { name: "Core", detail: "Deep research engine with citations" }
    ],
    quote: "The model is not the product. The system around it is."
  },
  {
    title: "Deepfake Detection System",
    subtitle: "Computer vision system using ResNet50.",
    desc: "Transfer learning approach to identify synthetic media and facial manipulation.",
    img: deepfakeImg,
    tech: "Python, CNN, ResNet50, Transfer Learning",
    metrics: [
      { label: "Accuracy", value: "84.76%" },
      { label: "AUC", value: "0.927" }
    ]
  },
  {
    title: "Packet Sniffer",
    subtitle: "Watching the invisible conversations inside a network.",
    desc: "Real-time network traffic analyzer built with Python and Scapy.",
    img: packetImg,
    tech: "Python, Scapy, Network Protocols",
    features: "TCP capture, UDP monitoring, DNS extraction, IP analysis"
  },
  {
    title: "Movie vs TV Show Classifier",
    subtitle: "Data classification on Netflix dataset.",
    desc: "Machine learning pipeline to cluster and classify entertainment metadata.",
    img: classifierImg,
    tech: "Random Forest, SVM, Logistic Regression",
    metrics: [
      { label: "Accuracy", value: "85%" }
    ]
  },
  {
    title: "Local Delivery Database System",
    subtitle: "Structured data architecture.",
    desc: "Comprehensive database system for delivery logistics management.",
    img: deliveryImg,
    tech: "SQL Server",
    features: "Stored procedures, Triggers, Views, Indexes"
  },
  {
    title: "Attendance Management System",
    subtitle: "Low-level data structure implementation.",
    desc: "Identity and record tracking using foundational computer science concepts.",
    img: attendanceImg,
    tech: "C++",
    features: "Linked Lists, Hash Tables, Authentication"
  }
];

export function Projects() {
  return (
    <section id="projects" className="py-24 md:py-32 relative z-10">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-24 max-w-4xl"
        >
          <h2 className="text-4xl md:text-6xl font-display font-bold mb-6 tracking-tight">
            Systems & <span className="text-primary">Architecture</span>
          </h2>
          <div className="flex items-center gap-4 font-mono text-sm">
            <span className="text-muted-foreground">/case-studies</span>
            <div className="h-px bg-border flex-1 max-w-[200px]" />
          </div>
        </motion.div>

        <div className="flex flex-col gap-32">
          {projects.map((project, index) => {
            const isEven = index % 2 === 0;
            return (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8 }}
                className={`flex flex-col ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-12 lg:gap-24 items-center group/project`}
              >
                
                {/* Image side */}
                <div className="w-full lg:w-1/2 relative">
                  <div className="theme-card p-2 md:p-3 rounded-2xl overflow-hidden relative z-10 shadow-2xl transition-transform duration-700 group-hover/project:-translate-y-2">
                    <div className="y2k-window-header absolute top-0 left-0 right-0 z-20">
                      <span>{project.title.toUpperCase().replace(/\s+/g, '_')}.EXE</span>
                    </div>
                    <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-muted">
                      <img 
                        src={project.img} 
                        alt={project.title}
                        className="w-full h-full object-cover mix-blend-luminosity opacity-60 group-hover/project:mix-blend-normal group-hover/project:opacity-100 transition-all duration-700 group-hover/project:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover/project:opacity-100 transition-opacity duration-500" />
                    </div>
                  </div>
                  
                  {/* Decorative backing for Neural theme */}
                  <div className="absolute top-8 left-8 right-8 bottom-8 bg-primary/20 blur-[60px] -z-10 rounded-full opacity-0 group-hover/project:opacity-100 transition-opacity duration-700 theme-neural-only" />
                </div>

                {/* Content side */}
                <div className="w-full lg:w-1/2 flex flex-col gap-8">
                  <div>
                    <h3 className="text-3xl md:text-5xl font-display font-bold mb-3 tracking-tight group-hover/project:text-primary transition-colors duration-500">{project.title}</h3>
                    <p className="font-mono text-primary/80 text-sm md:text-base">{project.subtitle}</p>
                  </div>
                  
                  <p className="font-sans text-lg md:text-xl text-muted-foreground leading-relaxed">
                    {project.desc}
                  </p>

                  <div className="border-l-2 border-primary/30 pl-6 py-2 group-hover/project:border-primary transition-colors duration-500">
                    <span className="text-xs font-mono text-muted-foreground block mb-2 tracking-widest uppercase">Tech_Stack</span>
                    <p className="font-sans text-sm md:text-base font-medium text-foreground/90">{project.tech}</p>
                  </div>

                  {project.architecture && (
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      {project.architecture.map((arch, i) => (
                        <div key={i} className="theme-card p-4 rounded-xl border border-border/50 shadow-sm hover:border-primary/50 transition-colors">
                          <span className="font-mono text-secondary font-bold text-xs block mb-2">{arch.name}</span>
                          <span className="font-sans text-xs text-muted-foreground leading-tight block">{arch.detail}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {project.metrics && (
                    <div className="flex flex-wrap gap-4">
                      {project.metrics.map((m, i) => (
                        <div key={i} className="theme-card border border-border/50 px-6 py-4 rounded-xl flex flex-col items-start min-w-[120px]">
                          <span className="font-mono text-[10px] text-muted-foreground tracking-widest mb-1">{m.label.toUpperCase()}</span>
                          <span className="font-display font-bold text-foreground text-2xl md:text-3xl">{m.value}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {project.features && (
                    <div className="text-sm font-sans text-foreground/80 bg-muted/20 p-4 rounded-xl border border-border/30 backdrop-blur-sm">
                      <span className="font-mono text-xs text-muted-foreground block mb-2 tracking-widest uppercase">Features</span>
                      <span className="leading-relaxed">{project.features}</span>
                    </div>
                  )}

                  {project.quote && (
                    <blockquote className="border-l-4 border-secondary/50 pl-6 py-2 italic font-sans text-xl text-foreground/80 mt-2 font-medium">
                      "{project.quote}"
                    </blockquote>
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
