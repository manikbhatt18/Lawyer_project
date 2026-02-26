import React, { useState } from 'react';
import { Menu, X, Phone, Mail, Clock, ChevronDown, Scale } from 'lucide-react';



const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobilePracticeOpen, setIsMobilePracticeOpen] = useState(false);

  const practiceAreas = [
    { name: 'Criminal Law', href: '#criminal-law' },
    { name: 'Divorce Law', href: '#divorce-law' },
    { name: 'Property Disputes', href: '#property-disputes' },
    { name: 'Bail Matters', href: '#bail-matters' },
    { name: 'Civil Litigation', href: '#civil-litigation' },
  ];

  return (
    <header className="fixed w-full top-0 z-50 shadow-md flex flex-col">
      {/* Top Bar - Contact Info (From Page 7 Footer Data) */}
      <div className="bg-slate-900 text-slate-200 text-xs md:text-sm py-2 px-4 md:px-8 hidden md:flex justify-between items-center border-b border-slate-700">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <Phone size={14} className="text-amber-500" />
            <span>+91 73848 18188</span>
          </div>
          <div className="flex items-center gap-2">
            <Mail size={14} className="text-amber-500" />
            <span>info@ranchilegal.com</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Clock size={14} className="text-amber-500" />
          <span>Mon-Sat | 10:00 AM – 7:00 PM</span>
        </div>
      </div>

      {/* Main Navbar */}
      <nav className="bg-white px-4 md:px-8 py-4 flex justify-between items-center transition-all duration-300">
        
        {/* Logo Section */}
        <div className="flex items-center gap-2 cursor-pointer">
          <div className="bg-slate-900 p-2 rounded-md flex items-center justify-center">
            <Scale size={24} className="text-amber-500" />
          </div>
          <div>
            <h2 className="text-xl md:text-2xl font-bold text-slate-900 leading-none">Advocate Name</h2>
            <p className="text-xs text-slate-500 tracking-wider uppercase font-semibold mt-1">Ranchi Legal Associates</p>
          </div>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-8">
          <a href="#home" className="text-slate-700 hover:text-amber-600 font-medium transition-colors">Home</a>
          <a href="#about" className="text-slate-700 hover:text-amber-600 font-medium transition-colors">About Advocate</a>
          
          {/* Practice Areas Dropdown */}
          <div className="relative group">
            <button className="flex items-center gap-1 text-slate-700 hover:text-amber-600 font-medium transition-colors py-2">
              Practice Areas <ChevronDown size={16} className="group-hover:rotate-180 transition-transform duration-200" />
            </button>
            
            {/* Dropdown Menu */}
            <div className="absolute top-full left-0 w-56 bg-white shadow-xl rounded-md overflow-hidden border border-slate-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform translate-y-2 group-hover:translate-y-0">
              {practiceAreas.map((area, index) => (
                <a 
                  key={index} 
                  href={area.href} 
                  className="block px-4 py-3 text-sm text-slate-600 hover:bg-slate-50 hover:text-amber-600 border-b border-slate-50 last:border-0 transition-colors"
                >
                  {area.name}
                </a>
              ))}
            </div>
          </div>
          
          <a href="#contact" className="text-slate-700 hover:text-amber-600 font-medium transition-colors">Contact</a>
        </div>

        {/* Desktop CTA */}
        <div className="hidden lg:block">
          <a href="https://wa.me/917384818188" target="_blank" rel="noreferrer" className="bg-amber-600 hover:bg-amber-700 text-white px-6 py-2.5 rounded-md font-semibold transition-colors shadow-sm flex items-center gap-2">
            <Phone size={18} />
            Consult Now
          </a>
        </div>

        {/* Mobile Menu Toggle Button */}
        <button 
          className="lg:hidden text-slate-900 p-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </nav>

      {/* Mobile Navigation Drawer */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-slate-100 absolute top-full left-0 w-full shadow-lg max-h-screen overflow-y-auto pb-6">
          <div className="flex flex-col px-4 pt-2 pb-6 gap-2">
            <a href="#home" className="p-3 text-slate-800 font-medium border-b border-slate-100" onClick={() => setIsMobileMenuOpen(false)}>Home</a>
            <a href="#about" className="p-3 text-slate-800 font-medium border-b border-slate-100" onClick={() => setIsMobileMenuOpen(false)}>About Advocate</a>
            
            {/* Mobile Practice Areas Accordion */}
            <div className="border-b border-slate-100">
              <button 
                className="w-full flex justify-between items-center p-3 text-slate-800 font-medium"
                onClick={() => setIsMobilePracticeOpen(!isMobilePracticeOpen)}
              >
                Practice Areas
                <ChevronDown size={18} className={`transition-transform duration-200 ${isMobilePracticeOpen ? 'rotate-180' : ''}`} />
              </button>
              
              {isMobilePracticeOpen && (
                <div className="bg-slate-50 flex flex-col pl-6 pr-4 py-2 gap-1 rounded-b-md">
                  {practiceAreas.map((area, index) => (
                    <a 
                      key={index} 
                      href={area.href} 
                      className="py-2.5 text-slate-600 text-sm"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {area.name}
                    </a>
                  ))}
                </div>
              )}
            </div>
            
            <a href="#contact" className="p-3 text-slate-800 font-medium border-b border-slate-100" onClick={() => setIsMobileMenuOpen(false)}>Contact</a>
            
            <div className="mt-4 flex flex-col gap-3">
              <a href="tel:+917384818188" className="bg-slate-900 text-white text-center py-3 rounded-md font-medium flex items-center justify-center gap-2">
                <Phone size={18} className="text-amber-500" /> Call +91 73848 18188
              </a>
              <button className="bg-amber-600 text-white py-3 rounded-md font-medium text-center shadow-md">
                Book Consultation
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;