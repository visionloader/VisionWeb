import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Menu, X, ShieldCheck } from "lucide-react";
import { useState } from "react";

export function Navbar() {
  const [location] = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Pricing", path: "/pricing" },
    { name: "Dashboard", path: "/dashboard" },
    { name: "Settings", path: "/settings" },
  ];

  return (
    <nav className="fixed top-0 w-full z-50 bg-black/50 backdrop-blur-lg border-b border-white/5">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/">
          <a className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
              <ShieldCheck className="w-5 h-5 text-white group-hover:scale-110 transition-transform" />
            </div>
            <span className="font-sans font-bold text-xl tracking-tight text-white group-hover:text-primary transition-colors">
              Digital<span className="text-primary">Keys</span>
            </span>
          </a>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <Link key={item.path} href={item.path}>
              <a
                className={cn(
                  "text-sm font-medium transition-colors hover:text-primary",
                  location === item.path ? "text-primary" : "text-muted-foreground"
                )}
              >
                {item.name}
              </a>
            </Link>
          ))}
          <div className="flex items-center gap-4 ml-4">
            <Link href="/auth">
              <Button variant="ghost" className="text-muted-foreground hover:text-white hover:bg-white/5">
                Login
              </Button>
            </Link>
            <Link href="/auth?tab=register">
              <Button className="bg-primary hover:bg-primary/90 text-white shadow-[0_0_15px_rgba(147,51,234,0.3)]">
                Get Started
              </Button>
            </Link>
          </div>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-white"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden bg-black/95 backdrop-blur-xl border-b border-white/5 p-4 space-y-4 animate-in slide-in-from-top-5">
          {navItems.map((item) => (
            <Link key={item.path} href={item.path}>
              <a
                className="block text-lg font-medium text-white/80 hover:text-primary py-2"
                onClick={() => setIsOpen(false)}
              >
                {item.name}
              </a>
            </Link>
          ))}
          <div className="pt-4 border-t border-white/5 flex flex-col gap-3">
            <Link href="/auth">
              <Button variant="outline" className="w-full justify-center border-white/10 hover:bg-white/5 text-white">
                Login
              </Button>
            </Link>
            <Link href="/auth?tab=register">
              <Button className="w-full justify-center bg-primary hover:bg-primary/90">
                Get Started
              </Button>
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
