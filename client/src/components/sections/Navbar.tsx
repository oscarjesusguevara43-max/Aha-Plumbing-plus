import { useState, useEffect } from "react";
import { Link } from "wouter";
import { Menu, X, Phone, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "Gallery", href: "#gallery" },
    { name: "Reviews", href: "#testimonials" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav
      className={cn(
        "fixed w-full z-50 transition-all duration-300",
        scrolled ? "bg-white/95 backdrop-blur-md shadow-md py-4" : "bg-transparent py-6"
      )}
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between">
          <Link href="/">
            <a className="flex items-center gap-2">
              <div className="bg-primary p-2 rounded-sm">
                <span className="text-white font-heading font-bold text-xl leading-none">Aha</span>
              </div>
              <span className={cn("font-heading font-bold text-xl", scrolled ? "text-primary" : "text-white")}>
                Plumbing & Heating
              </span>
            </a>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => {
                  if (link.href.startsWith('#')) {
                    e.preventDefault();
                    document.querySelector(link.href)?.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                className={cn(
                  "font-medium text-sm hover:text-destructive transition-colors uppercase tracking-wide",
                  scrolled ? "text-primary" : "text-white/90"
                )}
              >
                {link.name}
              </a>
            ))}
            <Button 
              className="bg-destructive hover:bg-destructive/90 text-white font-bold"
              size="sm"
              onClick={() => window.location.href = 'tel:+16045557890'}
            >
              <Phone className="w-4 h-4 mr-2" />
              (604) 555-7890
            </Button>
          </div>

          {/* Mobile Toggle */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? (
              <X className={cn("w-6 h-6", scrolled ? "text-primary" : "text-white")} />
            ) : (
              <Menu className={cn("w-6 h-6", scrolled ? "text-primary" : "text-white")} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white border-t animate-in slide-in-from-top-5 fade-in duration-200">
          <div className="container mx-auto px-4 py-6 flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-primary font-medium text-lg py-2 border-b border-gray-100"
                onClick={(e) => {
                  setIsOpen(false);
                  if (link.href.startsWith('#')) {
                    e.preventDefault();
                    document.querySelector(link.href)?.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
              >
                {link.name}
              </a>
            ))}
            <Button 
              className="w-full bg-destructive text-white mt-4" 
              size="lg"
              onClick={() => {
                setIsOpen(false);
                window.location.href = 'tel:+16045557890';
              }}
            >
              <Phone className="w-4 h-4 mr-2" />
              Emergency Call
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
}
