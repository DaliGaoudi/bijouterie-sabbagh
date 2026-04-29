"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, Phone } from "lucide-react";
import { usePathname } from "next/navigation";
import Image from "next/image";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const links = [
    { href: "/", label: "Accueil" },
    { href: "/services", label: "Services" },
    { href: "/heritage", label: "Héritage" },
    { href: "/gallery", label: "Galerie" },
    { href: "/about", label: "Notre Histoire" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full bg-cream/95 backdrop-blur-sm border-b border-gold/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex-shrink-0 flex items-center">
            <Link href="/" className="flex items-center gap-3">
              <Image src="/logo.png" alt="Bijouterie Sabbagh Logo" width={48} height={48} className="rounded-full" />
              <span className="font-serif text-2xl font-bold text-charcoal tracking-wider hidden sm:block">SABBAGH</span>
            </Link>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`${
                  pathname === link.href ? "text-gold font-semibold" : "text-charcoal hover:text-gold"
                } transition-colors duration-200 text-sm uppercase tracking-widest`}
              >
                {link.label}
              </Link>
            ))}
            <a
              href="tel:+21696021021"
              className="flex items-center gap-2 bg-charcoal text-cream px-5 py-2.5 hover:bg-gold transition-colors duration-300 text-sm uppercase tracking-widest"
            >
              <Phone size={16} />
              <span>Appeler</span>
            </a>
          </div>

          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-charcoal hover:text-gold focus:outline-none p-2"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-cream border-t border-gold/10 absolute w-full left-0">
          <div className="px-4 pt-2 pb-6 space-y-1 shadow-xl">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`${
                  pathname === link.href ? "text-gold font-semibold bg-gold/5" : "text-charcoal hover:text-gold hover:bg-gold/5"
                } block px-3 py-4 text-base font-medium uppercase tracking-widest border-b border-gold/10`}
              >
                {link.label}
              </Link>
            ))}
            <a
              href="tel:+21696021021"
              className="flex items-center justify-center gap-2 mt-6 bg-charcoal text-cream px-4 py-3 hover:bg-gold transition-colors duration-300 w-full uppercase tracking-widest font-semibold"
            >
              <Phone size={18} />
              <span>Appeler +216 96 021 021</span>
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
