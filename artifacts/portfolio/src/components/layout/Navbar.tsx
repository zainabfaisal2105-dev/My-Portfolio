import { useState, useEffect } from 'react';
import { useTheme } from '@/lib/use-theme';
import { Moon, Sun, TerminalSquare, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const links = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Journey', href: '#journey' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'AI Lab', href: '#philosophy' },
    { label: 'Contact', href: '#contact' },
  ];

  const themes = [
    { id: 'neural', label: 'Neural', icon: <Moon size={14} /> },
    { id: 'clean', label: 'Clean', icon: <Sun size={14} /> },
    { id: 'y2k', label: 'Y2K', icon: <TerminalSquare size={14} /> },
  ] as const;

  return (
    <nav className={`fixed top-0 w-full z-40 transition-all duration-300 ${scrolled ? 'py-4 backdrop-blur-xl bg-background/80 border-b border-border/50' : 'py-6 bg-transparent'}`}>
      <div className="container mx-auto px-6 md:px-12 flex items-center justify-between">
        
        <a href="#home" className="text-xl md:text-2xl font-display font-bold tracking-tighter">
          ZF<span className="text-primary">.</span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <ul className="flex items-center gap-6">
            {links.map((link) => (
              <li key={link.label}>
                <a href={link.href} className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors font-sans">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          
          {/* 3-Way Theme Switcher */}
          <div className="flex items-center p-1 rounded-full border border-border bg-background/50 backdrop-blur">
            {themes.map(t => (
              <button
                key={t.id}
                onClick={() => setTheme(t.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-mono transition-all ${
                  theme === t.id 
                    ? 'bg-primary text-primary-foreground shadow-sm' 
                    : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
                }`}
                aria-label={`Switch to ${t.label} theme`}
              >
                {t.icon}
                <span className="hidden lg:inline">{t.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden p-2 text-foreground"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-background border-b border-border overflow-hidden"
          >
            <div className="px-6 py-4 flex flex-col gap-4">
              {links.map((link) => (
                <a 
                  key={link.label}
                  href={link.href} 
                  onClick={() => setMobileOpen(false)}
                  className="text-lg font-medium text-muted-foreground hover:text-foreground transition-colors font-sans block"
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-4 border-t border-border flex flex-col gap-3">
                <span className="text-sm font-mono text-muted-foreground">Select Theme:</span>
                <div className="flex items-center gap-2">
                  {themes.map(t => (
                    <button
                      key={t.id}
                      onClick={() => {
                        setTheme(t.id);
                        setMobileOpen(false);
                      }}
                      className={`flex-1 flex justify-center items-center gap-2 px-4 py-2 rounded-md text-sm font-mono transition-all border ${
                        theme === t.id 
                          ? 'bg-primary text-primary-foreground border-primary' 
                          : 'bg-card text-muted-foreground border-border hover:bg-muted'
                      }`}
                    >
                      {t.icon}
                      {t.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
