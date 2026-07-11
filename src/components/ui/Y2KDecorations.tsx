import { useTheme } from '@/lib/use-theme';
import { motion } from 'framer-motion';

export function Y2KDecorations() {
  const { theme } = useTheme();

  if (theme !== 'y2k') return null;

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0 select-none opacity-90">
      
      {/* SVG Definitions for Grids and Gradient Patterns */}
      <svg className="absolute w-0 h-0">
        <defs>
          <pattern id="cloudGrid" width="10" height="10" patternUnits="userSpaceOnUse">
            <path d="M 10 0 L 0 0 0 10" fill="none" stroke="#eb96eb" strokeWidth="1" strokeOpacity="0.4" />
          </pattern>
          <pattern id="cloudGridYellow" width="10" height="10" patternUnits="userSpaceOnUse">
            <path d="M 10 0 L 0 0 0 10" fill="none" stroke="#ffe8cc" strokeWidth="1" strokeOpacity="0.4" />
          </pattern>
        </defs>
      </svg>

      {/* Sparkles / Stars at various positions (exactly matching the inspiration image) */}
      <div className="absolute top-[12%] left-[15%] text-white animate-pulse">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5Z" />
        </svg>
      </div>
      <div className="absolute top-[35%] right-[12%] text-[#ffe8cc] animate-pulse delay-75">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5Z" />
        </svg>
      </div>
      <div className="absolute bottom-[25%] left-[8%] text-[#eb96eb] animate-pulse delay-150">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5Z" />
        </svg>
      </div>
      <div className="absolute bottom-[10%] left-[45%] text-[#ffe8cc] animate-pulse delay-300">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5Z" />
        </svg>
      </div>

      {/* Crescent Moon (bottom right / center of the inspiration image) */}
      <motion.div 
        animate={{ y: [0, -4, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-[20%] right-[15%] hidden lg:block"
      >
        <svg width="50" height="50" viewBox="0 0 50 50" fill="none" className="drop-shadow-[2px_2px_0px_#1c0d02]">
          <path d="M38 12 A16 16 0 1 0 38 38 A12 12 0 1 1 38 12 Z" fill="#ffe8cc" stroke="#1c0d02" strokeWidth="2.5" />
        </svg>
      </motion.div>

      {/* Floating Grid-Patterned Cloud (Top Right in image) */}
      <motion.div 
        animate={{ x: [0, 10, 0], y: [0, 4, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[8%] right-[5%] hidden md:block"
      >
        <svg width="160" height="90" viewBox="0 0 160 90" className="drop-shadow-[3px_3px_0px_#1c0d02]">
          {/* Cloud Outline Filled with Lilac Grid Pattern */}
          <path 
            d="M 30 60 A 20 20 0 0 1 50 25 A 30 30 0 0 1 110 25 A 25 25 0 0 1 140 50 A 20 20 0 0 1 130 80 L 30 80 Z" 
            fill="url(#cloudGrid)" 
            stroke="#1c0d02" 
            strokeWidth="3" 
          />
          {/* Internal white padding for clean contrast with background */}
          <path 
            d="M 33 78 L 127 78 A 17 17 0 0 0 125 50 A 22 22 0 0 0 108 28 A 27 27 0 0 0 52 28 A 17 17 0 0 0 33 60 Z" 
            fill="#ffe8cc" 
            fillOpacity="0.3" 
          />
        </svg>
      </motion.div>

      {/* Floating Grid-Patterned Cloud (Middle Left in image) */}
      <motion.div 
        animate={{ x: [0, -8, 0], y: [0, 5, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute top-[38%] left-[2%] hidden xl:block"
      >
        <svg width="140" height="80" viewBox="0 0 140 80" className="drop-shadow-[3px_3px_0px_#1c0d02]">
          <path 
            d="M 25 50 A 15 15 0 0 1 40 20 A 25 25 0 0 1 95 20 A 20 20 0 0 1 120 40 A 15 15 0 0 1 110 70 L 25 70 Z" 
            fill="url(#cloudGrid)" 
            stroke="#1c0d02" 
            strokeWidth="3" 
          />
        </svg>
      </motion.div>

      {/* Floating Grid-Patterned Cloud (Bottom Right in image) */}
      <motion.div 
        animate={{ x: [0, 6, 0], y: [0, -4, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        className="absolute bottom-[8%] right-[10%] hidden lg:block"
      >
        <svg width="150" height="85" viewBox="0 0 150 85" className="drop-shadow-[3px_3px_0px_#1c0d02]">
          <path 
            d="M 25 55 A 18 18 0 0 1 42 22 A 28 28 0 0 1 100 22 A 22 22 0 0 1 128 45 A 18 18 0 0 1 118 75 L 25 75 Z" 
            fill="url(#cloudGrid)" 
            stroke="#1c0d02" 
            strokeWidth="3" 
          />
        </svg>
      </motion.div>

      {/* Aesthetic Info Popup Window (exactly mimicking the bottom window with 'OK' button and mouse hand clicker) */}
      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, type: "spring", stiffness: 100 }}
        className="absolute bottom-[4%] left-[10%] hidden xl:flex flex-col w-56 bg-[#ffe8cc] border-2.5 border-[#1c0d02] shadow-[3px_3px_0px_#1c0d02] p-1 pointer-events-auto"
      >
        <div className="h-6 flex items-center justify-between bg-gradient-to-r from-[#943bc2] to-[#eb96eb] text-white font-mono text-[9px] px-2 font-bold border-b border-[#1c0d02]">
          <span>Information</span>
          <span className="w-3.5 h-3.5 bg-[#ffe8cc] border border-[#1c0d02] text-[#1c0d02] flex items-center justify-center text-[7px] font-bold">✕</span>
        </div>
        <div className="p-3 bg-[#ffe8cc] flex flex-col items-center gap-3 text-center">
          <span className="font-mono text-[10px] text-[#1c0d02] font-bold tracking-tight">
            Zainab.OS is 100% active. Ready to explore!
          </span>
          {/* OK button with cursor finger clicker */}
          <div className="relative">
            <button className="px-5 py-1 bg-[#eb96eb] border-2 border-[#1c0d02] text-white font-mono text-[9px] font-bold active:translate-y-[1px]">
              OK
            </button>
            {/* Retro clicker hand drawing */}
            <div className="absolute -bottom-4 right-1 pointer-events-none transform rotate-12">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                <path d="M12 24 C10 24, 7 21, 6 18 L4 13 L5.5 12.5 L7 15 L7 3 C7 2, 8 1, 9 1 C10 1, 11 2, 11 3 L11 11 L12 11 C13 11, 14 12, 14 13 L14 18 C14 21, 12.5 24, 12 24 Z" fill="#ffe8cc" stroke="#1c0d02" strokeWidth="2" />
                <circle cx="9" cy="6" r="1" fill="#1c0d02" />
              </svg>
            </div>
          </div>
        </div>
      </motion.div>
      
    </div>
  );
}
