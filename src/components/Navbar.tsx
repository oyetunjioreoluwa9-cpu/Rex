import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight, Sparkles } from 'lucide-react';

interface NavbarProps {
  activeSection: string;
  onOpenAudit: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeSection, onOpenAudit }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Work', href: '#work' },
    { name: 'Services', href: '#services' },
    { name: 'The Framework', href: '#framework' },
    { name: 'Free Audit', href: '#audit' },
    { name: 'FAQ', href: '#faq' },
    { name: 'About', href: '#about' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleLinkClick = (href: string) => {
    setMobileMenuOpen(false);
    const targetElement = document.querySelector(href);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      id="main-navigation"
      className={`sticky top-0 left-0 right-0 z-40 transition-all duration-200 ${
        isScrolled
          ? 'bg-[#FAF9F5]/95 backdrop-blur-md border-b border-neutral-200 shadow-sm py-3'
          : 'bg-[#FAF9F5] border-b border-neutral-200/60 py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand */}
        <a
          href="#"
          className="group flex items-center space-x-2 text-neutral-950 focus:outline-hidden"
          aria-label="Build with Rex - Home"
        >
          <span className="w-3 h-3 rounded-full bg-amber-400 border border-amber-500 transition-transform duration-200 group-hover:scale-125"></span>
          <span className="font-extrabold text-lg sm:text-xl tracking-tight text-neutral-950">
            BUILD WITH REX
          </span>
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center space-x-7 text-xs sm:text-sm font-bold text-neutral-600">
          {navLinks.map((link) => {
            const sectionId = link.href.replace('#', '');
            const isActive = activeSection === sectionId;
            const isAudit = link.name === 'Free Audit';
            return (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  if (isAudit) {
                    onOpenAudit();
                  } else {
                    handleLinkClick(link.href);
                  }
                }}
                className={`relative transition-colors duration-150 py-1 hover:text-neutral-950 ${
                  isActive ? 'text-neutral-950 font-extrabold' : 'text-neutral-600'
                } ${isAudit ? 'text-amber-700 bg-amber-100/80 px-2.5 py-0.5 rounded-full hover:bg-amber-200' : ''}`}
              >
                {link.name}
                {isActive && !isAudit && (
                  <span className="absolute bottom-0 left-0 w-full h-0.5 bg-amber-400 rounded-full" />
                )}
              </a>
            );
          })}
        </nav>

        {/* Desktop Primary CTA */}
        <div className="hidden lg:flex items-center space-x-3">
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('#contact');
            }}
            id="nav-cta-button"
            className="inline-flex items-center space-x-1.5 bg-neutral-950 hover:bg-neutral-800 text-white text-xs sm:text-sm font-extrabold px-5 py-2.5 rounded-xl transition-all duration-200 shadow-sm"
          >
            <span>Book a Redesign</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-amber-400" />
          </a>
        </div>

        {/* Mobile Action Controls */}
        <div className="flex items-center space-x-2 lg:hidden">
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('#contact');
            }}
            className="text-xs font-bold bg-neutral-950 text-white px-3 py-1.5 rounded-lg"
          >
            Book Redesign
          </a>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg text-neutral-900 hover:bg-neutral-100 transition cursor-pointer"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#FAF9F5] border-b border-neutral-200 px-4 pt-3 pb-6 space-y-3 shadow-xl">
          <div className="flex flex-col space-y-1.5">
            {navLinks.map((link) => {
              const sectionId = link.href.replace('#', '');
              const isActive = activeSection === sectionId;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.href);
                  }}
                  className={`px-3 py-2 rounded-xl text-sm font-bold transition flex items-center justify-between ${
                    isActive
                      ? 'bg-amber-300 text-neutral-950 font-extrabold'
                      : 'text-neutral-800 hover:bg-neutral-100'
                  }`}
                >
                  <span>{link.name}</span>
                  {link.name === 'Free Audit' && (
                    <span className="text-[10px] bg-neutral-950 text-amber-300 px-2 py-0.5 rounded-full font-extrabold">60 SEC</span>
                  )}
                </a>
              );
            })}
          </div>

          <div className="pt-3 border-t border-neutral-200">
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('#contact');
              }}
              className="w-full flex items-center justify-center space-x-2 bg-neutral-950 text-white font-extrabold py-3.5 rounded-xl text-sm shadow-md"
            >
              <span>Book a Redesign Call</span>
              <ArrowUpRight className="w-4 h-4 text-amber-400" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

