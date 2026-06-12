function Footer() {
  return (
    <footer className="border-t border-border py-6">
      <div className="container mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
        <p className="text-xs text-muted-foreground">
          © 2026 Haryo Haryono
        </p>
        <p className="text-xs text-muted-foreground">
          Next.js · shadcn/ui · Framer Motion
        </p>
      </div>
    </footer>
  );
}

export { Footer };
