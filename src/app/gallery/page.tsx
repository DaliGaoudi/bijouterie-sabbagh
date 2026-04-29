import Image from "next/image";
import Link from "next/link";

export const metadata = {
  title: "Galerie | Bijouterie Sabbagh",
  description: "Découvrez notre exquise collection de bijoux sur mesure, nos pièces en or 18 carats et nos parures de mariage traditionnelles.",
};

export default function GalleryPage() {
  const galleryItems = [
    { src: "/hero_jewelry.png", title: "Collier & Bague Or 18c", colSpan: "md:col-span-2", rowSpan: "md:row-span-2" },
    { src: "/bridal_jewelry.png", title: "Pièce de Mariage Traditionnelle", colSpan: "md:col-span-1", rowSpan: "md:row-span-1" },
    { src: "/workshop_craft.png", title: "Savoir-faire", colSpan: "md:col-span-1", rowSpan: "md:row-span-1" },
    { src: "/bridal_jewelry.png", title: "Détails en Filigrane", colSpan: "md:col-span-1", rowSpan: "md:row-span-2" },
    { src: "/hero_jewelry.png", title: "Élégance Moderne", colSpan: "md:col-span-1", rowSpan: "md:row-span-1" },
    { src: "/workshop_craft.png", title: "Processus de Mise à Taille", colSpan: "md:col-span-2", rowSpan: "md:row-span-1" },
  ];

  return (
    <div className="pt-20 bg-cream min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-serif text-charcoal mb-6">Galerie</h1>
          <p className="text-charcoal/70 max-w-2xl mx-auto text-lg">
            Un aperçu de nos vitrines et de notre atelier. Chaque pièce raconte une histoire d'élégance et de dévouement.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 auto-rows-[300px] gap-4">
          {galleryItems.map((item, index) => (
            <div key={index} className={`relative group overflow-hidden ${item.colSpan} ${item.rowSpan}`}>
              <Image 
                src={item.src} 
                alt={item.title} 
                fill 
                className="object-cover transition-transform duration-700 group-hover:scale-110" 
              />
              <div className="absolute inset-0 bg-charcoal/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                <span className="text-cream font-serif text-xl translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  {item.title}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 text-center">
          <p className="text-charcoal/70 mb-8">Un coup de cœur ? Visitez notre boutique dans la Médina pour voir notre collection complète.</p>
          <Link href="/contact" className="inline-block bg-charcoal text-cream px-8 py-4 uppercase tracking-widest text-sm font-semibold hover:bg-gold transition-colors">
            Itinéraire
          </Link>
        </div>
      </div>
    </div>
  );
}
