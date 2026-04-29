import Image from "next/image";
import Link from "next/link";
import { PenTool, Clock, Diamond, ArrowRight } from "lucide-react";

export const metadata = {
  title: "Nos Services | Création sur Mesure & Réparation Rapide | Bijouterie Sabbagh",
  description: "Découvrez nos services experts de bijouterie, comprenant la création sur mesure, la mise à taille rapide en 15 minutes, et notre collection de pièces raffinées en or 18 carats et en argent.",
};

export default function ServicesPage() {
  return (
    <div className="pt-20 bg-cream min-h-screen">
      {/* Header */}
      <div className="bg-charcoal text-cream py-24 text-center px-4">
        <h1 className="text-4xl md:text-6xl font-serif mb-6">Nos Services</h1>
        <p className="text-lg text-cream/80 max-w-2xl mx-auto font-light">
          De la concrétisation de vos créations de rêve à la restauration minutieuse d'héritages familiaux, nos maîtres joailliers vous offrent un savoir-faire inégalé.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        {/* Custom Design */}
        <div className="flex flex-col md:flex-row items-center gap-12 mb-24">
          <div className="w-full md:w-1/2">
            <div className="relative h-[500px] w-full">
              <Image src="/workshop_craft.png" alt="Processus de Création" fill className="object-cover" />
            </div>
          </div>
          <div className="w-full md:w-1/2">
            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 bg-gold/10 text-gold rounded-full">
                <PenTool size={28} />
              </div>
              <h2 className="text-3xl font-serif text-charcoal">Création sur Mesure</h2>
            </div>
            <p className="text-charcoal/70 text-lg mb-6 leading-relaxed">
              Vous avez un modèle précis en tête ? Notre service sur mesure vous permet de travailler directement avec M. Sabbagh et Mhamed pour créer une pièce qui vous est propre.
            </p>
            <div className="space-y-4 mb-8">
              <div className="flex items-start gap-4 border-l-2 border-gold pl-4">
                <span className="font-serif text-2xl text-gold leading-none">1</span>
                <div>
                  <h4 className="font-semibold text-charcoal">Consultation</h4>
                  <p className="text-sm text-charcoal/70">Discutez de votre vision, des matériaux et de votre budget.</p>
                </div>
              </div>
              <div className="flex items-start gap-4 border-l-2 border-gold pl-4">
                <span className="font-serif text-2xl text-gold leading-none">2</span>
                <div>
                  <h4 className="font-semibold text-charcoal">Croquis & Conception</h4>
                  <p className="text-sm text-charcoal/70">Nous esquissons le design parfait pour votre validation.</p>
                </div>
              </div>
              <div className="flex items-start gap-4 border-l-2 border-gold pl-4">
                <span className="font-serif text-2xl text-gold leading-none">3</span>
                <div>
                  <h4 className="font-semibold text-charcoal">Fabrication</h4>
                  <p className="text-sm text-charcoal/70">Fabriqué à la main dans notre atelier de Sousse avec de l'or 18 carats ou de l'argent de la plus haute qualité.</p>
                </div>
              </div>
            </div>
            <Link href="/contact" className="inline-block bg-charcoal text-cream px-8 py-3 uppercase tracking-widest text-sm hover:bg-gold transition-colors">
              Commencer Votre Création
            </Link>
          </div>
        </div>

        {/* Express Repair */}
        <div className="flex flex-col md:flex-row-reverse items-center gap-12 mb-24">
          <div className="w-full md:w-1/2">
            <div className="relative h-[400px] w-full bg-charcoal flex items-center justify-center p-12 text-center">
              <div>
                <Clock className="text-gold mx-auto mb-6" size={64} />
                <h3 className="text-4xl font-serif text-cream mb-4">Mise à Taille en 15 Min</h3>
                <p className="text-cream/80 text-lg">
                  Profitez d'un café dans la Médina pendant que nous ajustons parfaitement votre bague. Rapide, fiable et sans défaut.
                </p>
              </div>
            </div>
          </div>
          <div className="w-full md:w-1/2">
            <h2 className="text-3xl font-serif text-charcoal mb-6">Réparations & Restauration</h2>
            <p className="text-charcoal/70 text-lg mb-6 leading-relaxed">
              Les bijoux sont faits pour être portés et chéris. Qu'il s'agisse d'un fermoir cassé, d'une pierre dessertie ou de la restauration complète d'une pièce vintage, notre expertise multigénérationnelle garantit que vos bijoux sont entre de bonnes mains.
            </p>
            <ul className="space-y-3 text-charcoal/80 mb-8">
              <li className="flex items-center gap-3"><ArrowRight className="text-gold" size={16} /> Mise à taille de bagues (Souvent en 15 minutes)</li>
              <li className="flex items-center gap-3"><ArrowRight className="text-gold" size={16} /> Réparation de chaînes et de fermoirs</li>
              <li className="flex items-center gap-3"><ArrowRight className="text-gold" size={16} /> Sertissage et resserrage de pierres</li>
              <li className="flex items-center gap-3"><ArrowRight className="text-gold" size={16} /> Nettoyage professionnel et polissage</li>
            </ul>
          </div>
        </div>

        {/* Sales */}
        <div className="bg-gold/10 p-12 md:p-24 text-center">
          <Diamond className="text-gold mx-auto mb-6" size={48} />
          <h2 className="text-3xl font-serif text-charcoal mb-6">Collection de Haute Joaillerie</h2>
          <p className="text-charcoal/70 text-lg max-w-2xl mx-auto mb-8">
            Visitez notre boutique pour parcourir notre sélection minutieuse de pièces en or 18 carats et en argent de haute qualité. Des pièces minimalistes pour tous les jours aux modèles raffinés de grande occasion.
          </p>
          <Link href="/gallery" className="inline-block border-2 border-charcoal text-charcoal px-8 py-3 uppercase tracking-widest text-sm hover:bg-charcoal hover:text-cream transition-colors font-semibold">
            Voir la Galerie
          </Link>
        </div>
      </div>
    </div>
  );
}
