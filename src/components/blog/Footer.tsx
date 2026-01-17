export function Footer() {
  return (
    <footer className="border-t border-border bg-card/30 mt-auto">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-muted-foreground text-sm">
            © {new Date().getFullYear()} The Journal. All rights reserved.
          </p>
          <p className="text-muted-foreground text-sm font-serif italic">
            Stories worth telling.
          </p>
        </div>
      </div>
    </footer>
  );
}