import { useState, useEffect } from 'react';
import { Menu, X, Zap, Phone, Mail, Home, Wrench, Users, Camera, Star, MessageCircle } from 'lucide-react';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home', icon: Home },
    { name: 'Services', href: '#services', icon: Wrench },
    { name: 'About', href: '#about', icon: Users },
    { name: 'Gallery', href: '#gallery', icon: Camera },
    { name: 'Why Us', href: '#why-us', icon: Star },
    { name: 'Contact', href: '#contact', icon: MessageCircle },
  ];

  return (
    <>
      {/* Quick Links Bar - Always visible at very top */}
      <div className="fixed top-0 left-0 right-0 z-[60] bg-gradient-to-r from-yellow-500 via-yellow-400 to-yellow-500">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-center gap-1 md:gap-2 py-2 overflow-x-auto scrollbar-hide">
            {navLinks.map((link) => {
              const IconComponent = link.icon;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  className="flex items-center gap-1.5 px-3 md:px-4 py-1.5 bg-slate-900/10 hover:bg-slate-900 hover:text-yellow-400 text-slate-900 text-xs md:text-sm font-semibold rounded-full transition-all duration-300 whitespace-nowrap"
                >
                  <IconComponent className="w-3.5 h-3.5" />
                  <span>{link.name}</span>
                </a>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav
        className={`fixed top-[44px] left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-slate-900/95 backdrop-blur-lg shadow-2xl shadow-blue-900/20'
            : 'bg-transparent'
        }`}
      >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-3 group">
            <div className="relative">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-700 rounded-xl flex items-center justify-center transform group-hover:scale-110 transition-transform duration-300">
                <Zap className="w-7 h-7 text-yellow-400" />
              </div>
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-yellow-400 rounded-full animate-pulse" />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold text-white tracking-tight">DENNISON</span>
              <span className="text-xs text-blue-400 font-medium tracking-widest">ELECTRICAL SERVICES</span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-gray-300 hover:text-white font-medium transition-colors duration-300 relative group"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-500 to-yellow-400 group-hover:w-full transition-all duration-300" />
              </a>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden lg:flex items-center gap-6">
            <a
              href="tel:+447340556353"
              className="flex items-center gap-2 text-yellow-400 font-semibold hover:text-yellow-300 transition-colors"
            >
              <Phone className="w-5 h-5" />
              <span>+44 7340 556353</span>
            </a>
            <a
              href="#contact"
              className="px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 text-white font-semibold rounded-full shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50 transform hover:scale-105 transition-all duration-300"
            >
              Get Free Quote
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 rounded-lg bg-slate-800 text-white hover:bg-slate-700 transition-colors"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden absolute top-full left-0 right-0 bg-slate-900/98 backdrop-blur-lg border-t border-slate-800 transition-all duration-300 ${
          isOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 py-6 space-y-4">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="block text-gray-300 hover:text-white font-medium py-2 transition-colors"
            >
              {link.name}
            </a>
          ))}
          <div className="pt-4 border-t border-slate-800 space-y-3">
            <a
              href="tel:+447340556353"
              className="flex items-center gap-2 text-yellow-400 font-semibold"
            >
              <Phone className="w-5 h-5" />
              <span>+44 7340 556353</span>
            </a>
            <a
              href="mailto:dennison.electrics@gmail.com"
              className="flex items-center gap-2 text-blue-400"
            >
              <Mail className="w-5 h-5" />
              <span>dennison.electrics@gmail.com</span>
            </a>
          </div>
          <a
            href="#contact"
            onClick={() => setIsOpen(false)}
            className="block w-full text-center px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold rounded-full mt-4"
          >
            Get Free Quote
          </a>
        </div>
        </div>
      </nav>
    </>
  );
}
