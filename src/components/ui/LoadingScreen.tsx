import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [lines, setLines] = useState<string[]>([]);
  const [isBooting, setIsBooting] = useState(true);

  const bootSequence = [
    "booting zainab.system...",
    "loading intelligence modules...",
    "loading projects...",
    "initializing AI assistant...",
    "access granted."
  ];

  useEffect(() => {
    let currentLine = 0;
    const interval = setInterval(() => {
      if (currentLine < bootSequence.length) {
        setLines(prev => [...prev, bootSequence[currentLine]]);
        currentLine++;
      } else {
        clearInterval(interval);
        setTimeout(() => {
          setIsBooting(false);
          setTimeout(onComplete, 800); // Wait for exit animation
        }, 600);
      }
    }, 400);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {isBooting && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.1, filter: "blur(10px)" }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="fixed inset-0 z-[100] flex flex-col justify-center items-start bg-[#030305] text-[#00f0ff] font-mono p-8 md:p-24"
        >
          <div className="max-w-2xl w-full">
            {lines.map((line, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="text-lg md:text-2xl mb-2"
              >
                &gt; {line}
              </motion.div>
            ))}
            <div className="text-lg md:text-2xl mt-2 flex items-center">
              &gt; <span className="w-3 h-5 bg-[#00f0ff] ml-2 animate-blink inline-block" />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
