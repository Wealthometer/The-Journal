import { Link } from 'react-router-dom';
import { PenSquare } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function Header() {
  return (
    <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link to="/" className="group">
          <h1 className="text-2xl font-serif font-semibold text-foreground group-hover:text-primary transition-colors">
            The Journal
          </h1>
        </Link>
        
        <nav className="flex items-center gap-6">
          <Link 
            to="/" 
            className="text-muted-foreground hover:text-foreground transition-colors font-medium"
          >
            Home
          </Link>
          <Link 
            to="/admin" 
            className="text-muted-foreground hover:text-foreground transition-colors font-medium flex items-center gap-2"
          >
            <PenSquare className="w-4 h-4" />
            Admin
          </Link>
        </nav>
      </div>
    </header>
  );
}