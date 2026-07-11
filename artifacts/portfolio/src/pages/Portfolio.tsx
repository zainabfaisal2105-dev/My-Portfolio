import { useState } from 'react';
import { LoadingScreen } from '@/components/ui/LoadingScreen';
import { Navbar } from '@/components/layout/Navbar';
import { Hero } from '@/components/sections/Hero';
import { About } from '@/components/sections/About';
import { Journey } from '@/components/sections/Journey';
import { Skills } from '@/components/sections/Skills';
import { Security } from '@/components/sections/Security';
import { Projects } from '@/components/sections/Projects';
import { Philosophy } from '@/components/sections/Philosophy';
import { Exploring } from '@/components/sections/Exploring';
import { Certifications } from '@/components/sections/Certifications';
import { Contact } from '@/components/sections/Contact';
import { Footer } from '@/components/sections/Footer';
import { NovaChatbot } from '@/components/ui/NovaChatbot';
import { ChatProvider } from '@/lib/use-chat';
import { CustomCursor } from '@/components/ui/CustomCursor';
import { NeuralBackground } from '@/components/ui/NeuralBackground';

export default function Portfolio() {
  const [loading, setLoading] = useState(true);

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden selection:bg-primary/20 selection:text-primary">
      {loading ? (
        <LoadingScreen onComplete={() => setLoading(false)} />
      ) : (
        <ChatProvider>
          <CustomCursor />
          <NeuralBackground />
          <Navbar />
          <main>
            <Hero />
            <About />
            <Journey />
            <Skills />
            <Security />
            <Projects />
            <Philosophy />
            <Exploring />
            <Certifications />
            <Contact />
          </main>
          <Footer />
          <NovaChatbot />
        </ChatProvider>
      )}
    </div>
  );
}
