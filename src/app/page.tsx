import Image from "next/image";
import Link from "next/link";
import { Star, ShieldCheck, Clock, Award, ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[85vh] w-full flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <Image
            src="/hero_jewelry.png"
            alt="Élégants bijoux en or 18 carats sur fond sombre"
            fill
            className="object-cover brightness-50"
            priority
          />
        </div>
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto flex flex-col items-center">
          <div className="flex items-center gap-2 mb-6">
            <span className="h-[1px] w-12 bg-gold"></span>
            <span className="text-gold uppercase tracking-[0.3em] text-sm font-semibold">Bijouterie Sabbagh</span>
            <span className="h-[1px] w-12 bg-gold"></span>
          </div>
          <h1 className="text-5xl md:text-7xl font-serif text-cream mb-6 leading-tight drop-shadow-lg">
            L'Héritage rencontre <br /> l'Élégance Moderne
          </h1>
          <p className="text-lg md:text-xl text-cream/90 mb-10 max-w-2xl font-light">
            Deux générations de savoir-faire de confiance au cœur de la Médina de Sousse. Créations sur mesure haut de gamme, mise à taille rapide en 15 minutes, et collections traditionnelles de mariage.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <Link
              href="/contact"
              className="bg-gold text-charcoal px-8 py-4 uppercase tracking-widest font-semibold hover:bg-cream transition-colors duration-300 text-sm flex items-center justify-center gap-2"
            >
              Visitez-nous dans la Médina
              <ArrowRight size={18} />
            </Link>
            <a
              href="tel:+21696021021"
              className="border border-cream text-cream px-8 py-4 uppercase tracking-widest font-semibold hover:bg-cream hover:text-charcoal transition-colors duration-300 text-sm text-center"
            >
              Appelez Maintenant
            </a>
          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <section className="bg-gold/10 py-8 border-y border-gold/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div className="flex flex-col items-center gap-2">
              <Star className="text-gold" size={32} />
              <span className="font-serif text-xl text-charcoal">Note de 4.9/5</span>
              <span className="text-sm text-charcoal/70">Recommandé par des centaines</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <Clock className="text-gold" size={32} />
              <span className="font-serif text-xl text-charcoal">Mise à Taille en 15 min</span>
              <span className="text-sm text-charcoal/70">Service rapide</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <Award className="text-gold" size={32} />
              <span className="font-serif text-xl text-charcoal">Multi-Génération</span>
              <span className="text-sm text-charcoal/70">Expertise familiale</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <ShieldCheck className="text-gold" size={32} />
              <span className="font-serif text-xl text-charcoal">Or 18 Carats</span>
              <span className="text-sm text-charcoal/70">Qualité garantie</span>
            </div>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif text-charcoal mb-4">Notre Expertise</h2>
            <p className="text-charcoal/70 max-w-2xl mx-auto">Découvrez notre gamme de services, des créations sur mesure à la restauration minutieuse de vos pièces précieuses.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="group cursor-pointer">
              <div className="relative h-80 overflow-hidden mb-6">
                <Image src="/workshop_craft.png" alt="Création sur Mesure" fill className="object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-charcoal/20 group-hover:bg-transparent transition-colors duration-500" />
              </div>
              <h3 className="text-2xl font-serif text-charcoal mb-3">Création sur Mesure</h3>
              <p className="text-charcoal/70 mb-4">Donnez vie à votre vision grâce à notre service de création de bijoux sur mesure. Fabriqué exactement selon vos spécifications.</p>
              <Link href="/services" className="text-gold uppercase tracking-widest text-sm font-semibold flex items-center gap-2 group-hover:gap-4 transition-all">
                En Savoir Plus <ArrowRight size={16} />
              </Link>
            </div>
            
            <div className="group cursor-pointer">
              <div className="relative h-80 overflow-hidden mb-6">
                <Image src="/bridal_jewelry.png" alt="Bijoux de Mariage" fill className="object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-charcoal/20 group-hover:bg-transparent transition-colors duration-500" />
              </div>
              <h3 className="text-2xl font-serif text-charcoal mb-3">Mariage & Héritage</h3>
              <p className="text-charcoal/70 mb-4">Bijoux traditionnels de mariage de Sousse, y compris la Farda et la Lira, alliant héritage et qualité exceptionnelle.</p>
              <Link href="/heritage" className="text-gold uppercase tracking-widest text-sm font-semibold flex items-center gap-2 group-hover:gap-4 transition-all">
                Découvrir la Collection <ArrowRight size={16} />
              </Link>
            </div>

            <div className="group cursor-pointer bg-charcoal p-8 flex flex-col justify-center items-center text-center h-full min-h-[400px]">
              <Clock className="text-gold mb-6" size={48} />
              <h3 className="text-2xl font-serif text-cream mb-4">Réparation Express</h3>
              <p className="text-cream/80 mb-8">Nous offrons une réparation de bijoux rapide et fiable, y compris notre service signature de mise à taille de bague en 15 minutes sur place.</p>
              <Link href="/services" className="border border-gold text-gold px-6 py-3 uppercase tracking-widest text-sm font-semibold hover:bg-gold hover:text-charcoal transition-colors">
                Voir Nos Services
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial Section */}
      <section className="py-24 bg-charcoal text-cream">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <Star className="text-gold mx-auto mb-8" size={48} />
          <h2 className="text-3xl md:text-5xl font-serif mb-12 leading-snug">
            "M. Sabbagh et Mhamed ont fourni un service exceptionnel. Le travail sur ma bague sur mesure était impeccable, et ils ont ajusté une autre pièce en seulement 15 minutes pendant que je me promenais dans la Médina !"
          </h2>
          <p className="uppercase tracking-widest text-gold text-sm font-semibold">
            — Sarah M., Avis Google
          </p>
        </div>
      </section>
    </div>
  );
}
