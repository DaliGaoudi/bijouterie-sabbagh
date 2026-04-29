import Link from "next/link";
import { MapPin, Phone, Clock, Star } from "lucide-react";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-charcoal text-cream pt-16 pb-8 border-t-4 border-gold">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          
          <div>
            <div className="flex items-center gap-3 mb-6">
              <Image src="/logo.png" alt="Bijouterie Sabbagh Logo" width={56} height={56} className="rounded-full" />
              <h3 className="font-serif text-2xl text-gold tracking-wider">SABBAGH</h3>
            </div>
            <p className="text-cream/80 mb-6 leading-relaxed max-w-sm">
              L'héritage rencontre l'élégance moderne au cœur de Sousse. Deux générations de savoir-faire de confiance et de créations joaillières exceptionnelles.
            </p>
            <div className="flex items-center gap-1 text-gold mb-2">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={18} fill={i < 4 ? "currentColor" : "transparent"} className={i === 4 ? "opacity-50 fill-current" : ""} />
              ))}
              <span className="ml-2 text-cream font-semibold">Note de 4.9/5</span>
            </div>
            <p className="text-sm text-cream/60">Basé sur les avis Google</p>
          </div>

          <div>
            <h4 className="font-serif text-xl mb-6 text-cream tracking-wide">Nous Rendre Visite</h4>
            <ul className="space-y-4 text-cream/80">
              <li className="flex items-start gap-3">
                <MapPin className="text-gold shrink-0 mt-1" size={20} />
                <span>
                  Bijouterie El Firdaoues Sabbagh<br />
                  Près du Souk el Cald<br />
                  Médina de Sousse, Tunisie
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="text-gold shrink-0" size={20} />
                <a href="tel:+21696021021" className="hover:text-gold transition-colors">
                  +216 96 021 021
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="text-gold shrink-0 mt-1" size={20} />
                <span>
                  Lun - Sam : 9h00 - 18h00<br />
                  Dimanche : Fermé
                </span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-xl mb-6 text-cream tracking-wide">Liens Rapides</h4>
            <ul className="space-y-3">
              {[
                { href: "/services", label: "Nos Services" },
                { href: "/heritage", label: "Mariage & Héritage" },
                { href: "/gallery", label: "Galerie" },
                { href: "/about", label: "Notre Histoire" },
                { href: "/contact", label: "Contactez-nous" },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-cream/80 hover:text-gold transition-colors block py-1">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

        </div>

        <div className="pt-8 border-t border-cream/10 text-center text-cream/50 text-sm">
          <p>&copy; {new Date().getFullYear()} Bijouterie Sabbagh. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
}
