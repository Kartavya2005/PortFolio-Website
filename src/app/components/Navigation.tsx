"use client";
import { useState } from "react";
import Link from "next/link";

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  return (
    <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-sm">
      <div className="container flex items-center justify-between py-4">
        <Link href="/" className="text-2xl font-bold">
          Kartavya X Web
        </Link>
        
        {/* Mobile menu button */}
        <button 
          className="md:hidden"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="h-6 w-6">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
          </svg>
        </button>
        
        {/* Desktop Navigation */}
        <nav className="hidden md:block">
          <ul className="flex space-x-8">
            <li><Link href="#about" className="hover:text-primary">About</Link></li>
            <li><Link href="#skills" className="hover:text-primary">Skills</Link></li>
            <li><Link href="#projects" className="hover:text-primary">Projects</Link></li>
            <li><Link href="#contact" className="hover:text-primary">Contact</Link></li>
            
          </ul>
        </nav>
        
        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="absolute top-full left-0 w-full bg-background md:hidden">
            <nav className="container py-4">
              <ul className="flex flex-col space-y-4">
                <li><Link href="#about" onClick={() => setIsMenuOpen(false)}>About</Link></li>
                <li><Link href="#skills" onClick={() => setIsMenuOpen(false)}>Skills</Link></li>
                <li><Link href="#projects" onClick={() => setIsMenuOpen(false)}>Projects</Link></li>
                <li><Link href="#contact" onClick={() => setIsMenuOpen(false)}>Contact</Link></li>
              </ul>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
