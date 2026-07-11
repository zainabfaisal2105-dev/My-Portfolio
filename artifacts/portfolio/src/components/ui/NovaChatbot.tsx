import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, X, Terminal } from 'lucide-react';
import { useTheme } from '@/lib/use-theme';
import { useChat } from '@/lib/use-chat';

const KNOWLEDGE_BASE: Record<string, string> = {
  "Who is Zainab?": "Zainab Faisal is a BS Computer Science student at UMT. She's an AI Systems Explorer and Software Developer interested in understanding machines from the inside out.",
  "Tell me about TriCore AI": "TriCore AI is her multi-engine LLM system designed around specialized AI behavior. It features Spark for creativity, Lens for RAG, and Core for deep research.",
  "What technologies does she use?": "She works with Python, C++, React, TensorFlow, LLMs, RAG, Assembly, and various low-level systems & networking tools.",
  "What projects has she built?": "Her key projects include TriCore AI, a Deepfake Detection System (84.76% accuracy), a real-time Packet Sniffer, and various ML classifiers.",
  "How can I contact her?": "You can reach her at xanab2105@gmail.com or connect with her on LinkedIn!"
};

const SUGGESTIONS = Object.keys(KNOWLEDGE_BASE);

type Message = {
  sender: 'nova' | 'user';
  text: string;
};

export function NovaChatbot() {
  const { isOpen, close, toggle } = useChat();
  const [messages, setMessages] = useState<Message[]>([
    { sender: 'nova', text: "Nova.exe activated. Hi, I'm Nova. I know Zainab's projects, skills, and journey. Want a quick tour?" }
  ]);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { theme } = useTheme();

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  const handleAsk = (question: string) => {
    setMessages(prev => [...prev, { sender: 'user', text: question }]);
    
    setTimeout(() => {
      const answer = KNOWLEDGE_BASE[question] || "I'm still learning about that! Try asking about her projects, skills, or how to contact her.";
      setMessages(prev => [...prev, { sender: 'nova', text: answer }]);
    }, 600);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="mb-4 w-[320px] sm:w-[380px] h-[500px] theme-card flex flex-col overflow-hidden"
          >
            <div className="y2k-window-header">
              <span>Nova.exe</span>
              <button onClick={close} className="hover:bg-white/20 p-1">
                <X size={14} />
              </button>
            </div>
            
            {theme !== 'y2k' && (
              <div className="p-4 border-b border-border flex items-center justify-between bg-card">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                    <Bot size={18} />
                  </div>
                  <div>
                    <h3 className="font-display font-semibold text-sm">NOVA.exe</h3>
                    <p className="text-xs text-muted-foreground flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" /> Online
                    </p>
                  </div>
                </div>
                <button onClick={close} className="text-muted-foreground hover:text-foreground">
                  <X size={18} />
                </button>
              </div>
            )}

            <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3">
              {messages.map((msg, i) => (
                <div key={i} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] p-3 rounded-2xl text-sm ${
                    msg.sender === 'user' 
                      ? 'bg-primary text-primary-foreground rounded-tr-sm' 
                      : 'bg-muted text-foreground rounded-tl-sm font-mono text-xs leading-relaxed'
                  }`}>
                    {msg.text}
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            <div className="p-3 border-t border-border bg-card/50 backdrop-blur">
              <div className="flex flex-wrap gap-2 mb-2">
                {SUGGESTIONS.map((s, i) => (
                  <button
                    key={i}
                    onClick={() => handleAsk(s)}
                    className="text-[10px] md:text-xs px-2 py-1 rounded-full border border-border hover:border-primary text-muted-foreground hover:text-primary transition-colors text-left"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={toggle}
        className="w-14 h-14 rounded-full theme-card border border-primary flex items-center justify-center text-primary shadow-[0_0_20px_rgba(0,240,255,0.3)] hover:shadow-[0_0_30px_rgba(0,240,255,0.5)] transition-shadow z-50 group"
      >
        {isOpen ? <X size={24} /> : <Terminal size={24} className="group-hover:animate-pulse" />}
      </motion.button>
    </div>
  );
}
