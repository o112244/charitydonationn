import { Heart, Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm shadow-sm z-50">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-2">
            <Heart className="w-8 h-8 text-rose-600" fill="currentColor" />
            <span className="text-xl font-bold text-gray-900">Helping Hand Foundation</span>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <button onClick={() => scrollToSection('causes')} className="text-gray-700 hover:text-rose-600 transition-colors">
              Our Causes
            </button>
            <button onClick={() => scrollToSection('impact')} className="text-gray-700 hover:text-rose-600 transition-colors">
              Our Impact
            </button>
            <button onClick={() => scrollToSection('donate')} className="bg-rose-600 text-white px-6 py-2 rounded-full hover:bg-rose-700 transition-all transform hover:scale-105">
              Donate Now
            </button>
          </div>

          <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden py-4 space-y-4">
            <button onClick={() => scrollToSection('causes')} className="block w-full text-left text-gray-700 hover:text-rose-600 transition-colors">
              Our Causes
            </button>
            <button onClick={() => scrollToSection('impact')} className="block w-full text-left text-gray-700 hover:text-rose-600 transition-colors">
              Our Impact
            </button>
            <button onClick={() => scrollToSection('donate')} className="block w-full bg-rose-600 text-white px-6 py-2 rounded-full hover:bg-rose-700 transition-colors">
              Donate Now
            </button>
          </div>
        )}
      </nav>
    </header>
  );
}
