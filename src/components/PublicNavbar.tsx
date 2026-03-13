import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/Logo";
import { useState } from "react";
import { cn } from "@/lib/utils";

const links = [
  { to: "/", label: "Home" },
  { to: "/courses", label: "Courses" },
  { to: "/teachers", label: "Teachers" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

const PublicNavbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();

  return (
    <nav className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">

        {/* Left — logo */}
        <Logo size="md" />

        {/* Center — nav links */}
        <div className="hidden items-center gap-1 md:flex">
          {links.map((l) => {
            const active = pathname === l.to;
            return (
              <Link
                key={l.to}
                to={l.to}
                className={cn(
                  "relative px-3 py-1.5 text-sm font-medium transition-colors duration-200",
                  active
                    ? "text-primary"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {l.label}
                {/* Animated underline */}
                <span
                  className={cn(
                    "absolute inset-x-3 bottom-0 h-[2px] rounded-full bg-gradient-to-r from-primary to-accent transition-all duration-300",
                    active ? "opacity-100 scale-x-100" : "opacity-0 scale-x-0",
                  )}
                  aria-hidden="true"
                />
              </Link>
            );
          })}
        </div>

        {/* Right — auth buttons */}
        <div className="hidden items-center gap-2 md:flex">
          <Button variant="ghost" size="sm" className="text-sm font-medium" asChild>
            <Link to="/login">Log in</Link>
          </Button>
          <Button
            size="sm"
            className="gradient-primary text-primary-foreground rounded-lg px-5 font-semibold
                       shadow-sm transition-all duration-200
                       hover:opacity-90 hover:shadow-[0_0_16px_hsl(230,80%,56%,0.4)]
                       hover:scale-[1.03]"
            asChild
          >
            <Link to="/signup">Sign up free</Link>
          </Button>
        </div>

        {/* Mobile hamburger */}
        <button
          className="flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground hover:bg-secondary md:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="border-t border-border bg-card/95 px-4 py-4 backdrop-blur-md md:hidden">
          <div className="flex flex-col gap-1">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                  pathname === l.to
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:bg-secondary hover:text-foreground",
                )}
              >
                {l.label}
              </Link>
            ))}
          </div>
          <div className="mt-4 flex flex-col gap-2 border-t border-border pt-4">
            <Button variant="ghost" size="sm" asChild className="justify-start">
              <Link to="/login" onClick={() => setMobileOpen(false)}>Log in</Link>
            </Button>
            <Button
              size="sm"
              className="gradient-primary text-primary-foreground font-semibold"
              asChild
            >
              <Link to="/signup" onClick={() => setMobileOpen(false)}>Sign up free</Link>
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default PublicNavbar;
