import React, { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, X, Phone, Zap } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { ROUTE_PATHS } from '@/lib/routes';
import { COMPANY_INFO } from '@/data/services';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const navLinks = [
  { name: 'Hem', path: ROUTE_PATHS.HOME },
  { name: 'Tjänster', path: ROUTE_PATHS.SERVICES },
  { name: 'Eljour', path: ROUTE_PATHS.ELJOUR },
  { name: 'Om oss', path: ROUTE_PATHS.ABOUT },
  { name: 'Kontakt', path: ROUTE_PATHS.CONTACT },
];

export const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        isScrolled ? 'bg-white shadow-md py-3' : 'bg-transparent py-5'
      )}
    >
      <div className="container-custom flex items-center justify-between">
        {/* Logo */}
        <Link to={ROUTE_PATHS.HOME} className="flex items-center gap-3 group">
          <div className="relative">
            <div className="bg-gradient-to-br from-accent to-yellow-500 p-2 rounded-xl shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-105">
              <div className="relative">
                <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center">
                  <div className="w-4 h-4 bg-accent rounded-sm transform rotate-45"></div>
                </div>
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-white rounded-full flex items-center justify-center">
                  <Zap className="w-2 h-2 text-primary" fill="currentColor" />
                </div>
              </div>
            </div>
          </div>
          <div className="flex flex-col">
            <span className={cn("font-bold text-xl leading-none tracking-tight", isScrolled ? "text-primary" : "text-white")}>
              ElektroTech
            </span>
            <span className={cn("text-[10px] tracking-widest font-semibold uppercase", isScrolled ? "text-muted-foreground" : "text-white/80")}>
              Stockholm AB
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                cn(
                  'text-sm font-semibold transition-colors hover:text-accent',
                  isActive ? 'text-accent' : isScrolled ? 'text-primary' : 'text-white'
                )
              }
            >
              {link.name}
            </NavLink>
          ))}
        </nav>

        {/* CTA Buttons */}
        <div className="hidden md:flex items-center gap-4">
          <a 
            href={`tel:${COMPANY_INFO.emergencyPhone.replace(/\s/g, '')}`}
            className="eljour-glow group bg-destructive text-white px-4 py-2 rounded-md flex items-center gap-2 font-bold text-sm"
          >
            <Phone className="w-4 h-4 animate-pulse" />
            ELJOUR 24/7
          </a>
          <Button 
            variant={isScrolled ? "default" : "secondary"}
            asChild
          >
            <Link to={ROUTE_PATHS.CONTACT}>Boka elektriker</Link>
          </Button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="lg:hidden p-2 text-primary"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? (
            <X className={cn("w-8 h-8", isScrolled ? "text-primary" : "text-white")} />
          ) : (
            <Menu className={cn("w-8 h-8", isScrolled ? "text-primary" : "text-white")} />
          )}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-b overflow-hidden"
          >
            <div className="container-custom py-8 flex flex-col gap-4">
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    cn(
                      'text-lg font-bold py-2 border-b border-muted transition-colors',
                      isActive ? 'text-accent' : 'text-primary'
                    )
                  }
                >
                  {link.name}
                </NavLink>
              ))}
              <div className="flex flex-col gap-4 mt-4">
                <a 
                  href={`tel:${COMPANY_INFO.emergencyPhone.replace(/\s/g, '')}`}
                  className="bg-destructive text-white p-4 rounded-lg flex items-center justify-center gap-3 font-bold"
                >
                  <Phone className="w-5 h-5" />
                  RING ELJOUR: {COMPANY_INFO.emergencyPhone}
                </a>
                <Button size="lg" asChild onClick={() => setMobileMenuOpen(false)}>
                  <Link to={ROUTE_PATHS.CONTACT}>Få kostnadsfritt prisförslag</Link>
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};