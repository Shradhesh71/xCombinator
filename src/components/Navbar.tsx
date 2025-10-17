'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-white/10">
      <div className="w-full px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <span className="text-3xl font-medium text-white">
              <span className="font-normal">x</span>Combinator
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-8">
            <Link 
              href="/ambassadors" 
              className="text-sm text-gray-400 hover:text-white transition-colors"
            >
              Ambassadors
            </Link>
            <Link 
              href="/products" 
              className="text-sm text-gray-400 hover:text-white transition-colors"
            >
              our products
            </Link>
            <Link 
              href="/sx" 
              className="text-sm text-gray-400 hover:text-white transition-colors"
            >
              $X
            </Link>
            <Link 
              href="/contact" 
              className="text-sm text-white border border-white/20 px-4 py-2 rounded-lg hover:bg-white/10 transition-colors"
            >
              contact us
            </Link>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-white p-2 hover:bg-white/10 rounded-lg transition-colors"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden mt-4 py-4 border-t border-white/10">
            <div className="flex flex-col gap-4">
              <Link 
                href="/ambassadors" 
                onClick={() => setIsOpen(false)}
                className="text-sm text-gray-400 hover:text-white transition-colors py-2"
              >
                Ambassadors
              </Link>
              <Link 
                href="/products" 
                onClick={() => setIsOpen(false)}
                className="text-sm text-gray-400 hover:text-white transition-colors py-2"
              >
                our products
              </Link>
              <Link 
                href="/sx" 
                onClick={() => setIsOpen(false)}
                className="text-sm text-gray-400 hover:text-white transition-colors py-2"
              >
                $X
              </Link>
              <Link 
                href="/contact" 
                onClick={() => setIsOpen(false)}
                className="text-sm text-white border border-white/20 px-4 py-2 rounded-lg hover:bg-white/10 transition-colors text-center"
              >
                contact us
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
