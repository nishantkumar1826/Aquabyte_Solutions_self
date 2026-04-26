import { Link, NavLink, useLocation } from "react-router-dom";
import { Droplets, LayoutDashboard, Settings, LogIn, Cpu, BarChart3 } from "lucide-react";

export const Navbar = () => {
  const { pathname } = useLocation();
  const onAuth = pathname === "/login";

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `px-3 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2 ${
      isActive
        ? "bg-accent-soft text-accent"
        : "text-muted-foreground hover:text-foreground hover:bg-secondary"
    }`;

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-background/80 backdrop-blur-md">
      <div className="container flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="h-9 w-9 rounded-xl gradient-primary flex items-center justify-center shadow-[var(--shadow-glow)] group-hover:scale-105 transition-transform">
            <Droplets className="h-5 w-5 text-primary-foreground" />
          </div>
          <div className="leading-tight">
            <div className="font-semibold tracking-tight">AquaByte</div>
            <div className="text-[10px] uppercase tracking-widest text-muted-foreground">Engineering Solutions</div>
          </div>
        </Link>

        {!onAuth && (
          <nav className="hidden md:flex items-center gap-1">
            <NavLink to="/" end className={linkClass}>
              <LayoutDashboard className="h-4 w-4" /> Dashboard
            </NavLink>
            <NavLink to="/devices" className={linkClass}>
              <Cpu className="h-4 w-4" /> Devices
            </NavLink>
            <NavLink to="/analytics" className={linkClass}>
              <BarChart3 className="h-4 w-4" /> Analytics
            </NavLink>
            <NavLink to="/admin" className={linkClass}>
              <Settings className="h-4 w-4" /> Admin
            </NavLink>
          </nav>
        )}

        <div className="flex items-center gap-3">
          {onAuth ? (
            <Link to="/" className="text-sm text-muted-foreground hover:text-foreground">
              Back to dashboard
            </Link>
          ) : (
            <>
              <Link
                to="/login"
                className="hidden sm:inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                <LogIn className="h-4 w-4" /> Sign in
              </Link>
              <div className="flex items-center gap-2.5 pl-3 border-l border-border">
                <div className="text-right hidden sm:block">
                  <div className="text-sm font-medium leading-tight">Lina Chen</div>
                  <div className="text-xs text-muted-foreground">Operations</div>
                </div>
                <div className="h-9 w-9 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-primary-foreground text-sm font-semibold">
                  LC
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  );
};
