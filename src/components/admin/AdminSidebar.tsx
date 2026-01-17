import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, FileText, Image, ExternalLink } from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
  { href: '/admin', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/admin/posts', label: 'Posts', icon: FileText },
  { href: '/admin/images', label: 'Images', icon: Image },
];

export function AdminSidebar() {
  const location = useLocation();

  return (
    <aside className="w-64 bg-sidebar border-r border-sidebar-border min-h-screen">
      <div className="p-6">
        <Link to="/admin" className="block">
          <h1 className="text-xl font-serif font-semibold text-sidebar-foreground">
            Admin Panel
          </h1>
        </Link>
      </div>

      <nav className="px-4 space-y-1">
        {navItems.map(item => {
          const isActive = location.pathname === item.href;
          return (
            <Link
              key={item.href}
              to={item.href}
              className={cn(
                "flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors",
                isActive
                  ? "bg-sidebar-primary text-sidebar-primary-foreground"
                  : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
              )}
            >
              <item.icon className="w-4 h-4" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="absolute bottom-6 left-4 right-4">
        <Link
          to="/"
          className="flex items-center gap-2 px-4 py-2.5 text-sm text-sidebar-foreground hover:text-sidebar-accent-foreground transition-colors"
        >
          <ExternalLink className="w-4 h-4" />
          View Blog
        </Link>
      </div>
    </aside>
  );
}