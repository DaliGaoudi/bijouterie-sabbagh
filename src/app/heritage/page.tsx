import Image from "next/image";
import Link from "next/link";

export const metadata = {
  title: "Collection Mariage & Héritage | Bijouterie Sabbagh",
  description: "Découvrez la riche signification culturelle des bijoux de mariage de Sousse, mettant en vedette les designs traditionnels de Farda et de Lira façonnés avec une élégance moderne.",
};

export default function HeritagePage() {
  return (
    <div className="pt-20 bg-cream min-h-screen">
      {/* Header */}
      <div className="relative py-32 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/bridal_jewelry.png"
            alt="Bijoux traditionnels de mariage de Sousse"
            fill
            className="object-cover brightness-50"
            priority
          />
        </div>
        <div className="relative z-10 text-center px-4">
          <h1 className="text-4xl md:text-6xl font-serif text-cream mb-6 drop-shadow-md">
            Collection Mariage & Héritage
          </h1>
          <p className="text-lg text-cream/90 max-w-2xl mx-auto font-light drop-shadow">
            Préserver les traditions dorées de la côte tunisienne.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-24">
        <div className="prose prose-lg mx-auto text-charcoal/80">
          <h2 className="text-3xl font-serif text-charcoal text-center mb-10">L'Héritage des Bijoux de Mariage de Sousse</h2>
          <p className="text-center text-xl font-serif italic text-gold mb-12">
            "Les bijoux d'une mariée ne sont pas de simples ornements ; c'est une tapisserie de l'histoire de sa famille, un symbole de bénédiction et un témoignage d'un savoir-faire impérissable."
          </p>

          <p className="mb-8 leading-relaxed">
            Au cœur de la Médina de Sousse, les bijoux traditionnels revêtent une profonde signification culturelle. Depuis des générations, l'échange et le port de pièces d'or spécifiques lors des mariages sont au centre de notre héritage. À la Bijouterie Sabbagh, nous sommes extrêmement fiers de préserver ces traditions tout en y insufflant la qualité raffinée attendue aujourd'hui.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 my-16">
            <div className="bg-white p-8 shadow-sm border border-gold/20">
              <h3 className="text-2xl font-serif text-charcoal mb-4 border-b border-gold pb-4">La Farda</h3>
              <p className="text-sm leading-relaxed">
                Pièce maîtresse de la parure traditionnelle tunisienne, la Farda représente la prospérité et la grâce. Présentant souvent des filigranes complexes et des motifs géométriques audacieux, la création d'une véritable Farda requiert la main d'un maître. Nos artisans veillent à ce que chaque détail reflète la grandeur de l'authentique artisanat de Sousse.
              </p>
            </div>
            <div className="bg-white p-8 shadow-sm border border-gold/20">
              <h3 className="text-2xl font-serif text-charcoal mb-4 border-b border-gold pb-4">La Lira</h3>
              <p className="text-sm leading-relaxed">
                Les bijoux en pièces de monnaie, en particulier la Lira, sont profondément enracinés dans les coutumes nuptiales nord-africaines. Portés en collier ou intégrés dans des coiffes, ils symbolisent la richesse et la sécurité. Nous sélectionnons et sertissons ces pièces avec un soin exceptionnel, créant des héritages qui pourront être transmis de génération en génération.
              </p>
            </div>
          </div>

          <h3 className="text-2xl font-serif text-charcoal mb-6">Mêler Tradition et Artisanat Moderne</h3>
          <p className="mb-8 leading-relaxed">
            Bien que les designs soient historiques, nos techniques assurent longévité et confort. Nous utilisons de l'or 18 carats de haute pureté, garantissant le ton chaud et riche caractéristique des pièces d'héritage, mais appliquons des techniques de sertissage modernes pour garantir que chaque pièce est sécurisée et parfaite pour la mariée moderne.
          </p>

          <div className="mt-16 text-center border-t border-gold/30 pt-12">
            <h4 className="text-xl font-serif text-charcoal mb-6">Vous vous préparez pour votre jour spécial ?</h4>
            <Link href="/contact" className="inline-block bg-gold text-charcoal px-8 py-4 uppercase tracking-widest text-sm font-semibold hover:bg-charcoal hover:text-gold transition-colors">
              Prendre Rendez-vous
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
