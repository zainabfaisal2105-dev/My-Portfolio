export function Footer() {
  return (
    <footer className="py-8 border-t border-border bg-background relative z-10">
      <div className="container mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="font-mono text-xs text-muted-foreground">
          Designed and Developed by Zainab Faisal
        </p>
        <p className="font-mono text-xs text-primary flex items-center gap-2">
          Built with curiosity, AI, and code. <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
        </p>
      </div>
    </footer>
  );
}
