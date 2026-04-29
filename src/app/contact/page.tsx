import { MapPin, Phone, Clock, Mail } from "lucide-react";

export const metadata = {
  title: "Contactez-nous | Bijouterie Sabbagh",
  description: "Visitez la Bijouterie Sabbagh dans la Médina de Sousse. Obtenez l'itinéraire, nos coordonnées et nos horaires d'ouverture.",
};

export default function ContactPage() {
  return (
    <div className="pt-20 bg-cream min-h-screen">
      <div className="bg-charcoal text-cream py-24 text-center px-4">
        <h1 className="text-4xl md:text-6xl font-serif mb-6">Nous Rendre Visite</h1>
        <p className="text-lg text-cream/80 max-w-2xl mx-auto font-light">
          Entrez dans notre boutique dans la Médina de Sousse. Nous sommes toujours prêts à vous accueillir avec des conseils d'experts et un service exceptionnel.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Info & Form */}
          <div>
            <h2 className="text-3xl font-serif text-charcoal mb-8">Contactez-nous</h2>
            <div className="space-y-6 mb-12">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-gold/10 text-gold rounded-full shrink-0">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-semibold text-charcoal text-lg mb-1">Adresse</h4>
                  <p className="text-charcoal/70">
                    Bijouterie El Firdaoues Sabbagh<br />
                    Près du Souk el Cald<br />
                    Médina de Sousse, Tunisie
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="p-3 bg-gold/10 text-gold rounded-full shrink-0">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-semibold text-charcoal text-lg mb-1">Téléphone & WhatsApp</h4>
                  <a href="tel:+21696021021" className="text-charcoal/70 hover:text-gold transition-colors block mb-1">
                    +216 96 021 021
                  </a>
                  <p className="text-sm text-charcoal/50">Disponible pendant les heures d'ouverture</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="p-3 bg-gold/10 text-gold rounded-full shrink-0">
                  <Clock size={24} />
                </div>
                <div>
                  <h4 className="font-semibold text-charcoal text-lg mb-1">Horaires d'Ouverture</h4>
                  <p className="text-charcoal/70">
                    Lundi - Samedi : 9h00 - 18h00<br />
                    Dimanche : Fermé
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white p-8 border border-gold/20 shadow-sm">
              <h3 className="text-xl font-serif text-charcoal mb-6 flex items-center gap-2">
                <Mail className="text-gold" size={20} /> Envoyer un Message
              </h3>
              {/* Replace 'YOUR_FORMSPREE_ID' with actual ID in production */}
              <form action="https://formspree.io/f/YOUR_FORMSPREE_ID" method="POST" className="space-y-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-charcoal mb-1">Nom</label>
                  <input type="text" id="name" name="name" required className="w-full border-b border-charcoal/20 bg-transparent py-2 focus:outline-none focus:border-gold transition-colors" />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-charcoal mb-1">Numéro de Téléphone</label>
                  <input type="tel" id="phone" name="phone" required className="w-full border-b border-charcoal/20 bg-transparent py-2 focus:outline-none focus:border-gold transition-colors" />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-charcoal mb-1">Message</label>
                  <textarea id="message" name="message" rows={4} required className="w-full border-b border-charcoal/20 bg-transparent py-2 focus:outline-none focus:border-gold transition-colors resize-none"></textarea>
                </div>
                <button type="submit" className="w-full bg-gold text-charcoal py-3 uppercase tracking-widest text-sm font-semibold hover:bg-charcoal hover:text-gold transition-colors mt-4">
                  Envoyer
                </button>
              </form>
            </div>
          </div>

          {/* Map */}
          <div className="h-full min-h-[500px] relative border border-gold/20">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3234.3317072558564!2d10.634693175806655!3d35.82604087254117!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x13027575dbcc9221%3A0x2dbbe47d34e2ab90!2sMedina%20of%20Sousse!5e0!3m2!1sen!2stn!4v1700000000000!5m2!1sen!2stn"
              width="100%"
              height="100%"
              style={{ border: 0, position: "absolute", inset: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Emplacement dans la Médina de Sousse"
            ></iframe>
          </div>
        </div>
      </div>
    </div>
  );
}
