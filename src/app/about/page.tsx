import Image from "next/image";
import Link from "next/link";

export const metadata = {
  title: "Notre Histoire | Bijouterie Sabbagh",
  description: "Découvrez l'héritage de la Bijouterie Sabbagh, une entreprise de joaillerie haut de gamme multigénérationnelle dans la Médina de Sousse.",
};

export default function AboutPage() {
  return (
    <div className="pt-20 bg-cream min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="w-full lg:w-1/2">
            <div className="relative h-[600px] w-full">
              <Image 
                src="/workshop_craft.png" 
                alt="M. Sabbagh et Mhamed au travail" 
                fill 
                className="object-cover rounded-sm grayscale hover:grayscale-0 transition-all duration-700"
              />
              <div className="absolute -bottom-8 -right-8 bg-gold p-8 hidden md:block">
                <span className="block font-serif text-4xl text-charcoal mb-2">2+</span>
                <span className="block text-sm text-charcoal uppercase tracking-widest font-semibold">Générations<br/>de Confiance</span>
              </div>
            </div>
          </div>
          
          <div className="w-full lg:w-1/2">
            <div className="flex items-center gap-2 mb-6">
              <span className="h-[1px] w-12 bg-gold"></span>
              <span className="text-gold uppercase tracking-[0.3em] text-sm font-semibold">Notre Histoire</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-serif text-charcoal mb-8 leading-tight">
              Un Héritage Forgé dans l'Or
            </h1>
            <div className="space-y-6 text-charcoal/80 text-lg font-light leading-relaxed">
              <p>
                Nichée près du célèbre Souk el Cald dans la Médina de Sousse, la Bijouterie El Firdaoues Sabbagh est plus qu'une simple bijouterie ; c'est une institution de savoir-faire et de confiance.
              </p>
              <p>
                Fondé par M. Sabbagh, notre atelier a été bâti sur les principes d'intégrité absolue et de compétence inégalée. Depuis des décennies, les familles nous confient leurs moments les plus précieux—du choix de la bague de fiançailles parfaite à la création de parures de mariage complexes qui honorent le patrimoine tunisien.
              </p>
              <p>
                Aujourd'hui, Mhamed perpétue ce fier héritage aux côtés de M. Sabbagh. En mêlant techniques traditionnelles et sensibilités esthétiques modernes, ils s'assurent que chaque pièce quittant l'atelier est un chef-d'œuvre d'art et de durabilité.
              </p>
              <blockquote className="border-l-4 border-gold pl-6 py-2 my-8 font-serif text-2xl text-charcoal italic">
                "Nous ne vendons pas simplement des bijoux. Nous bâtissons des relations qui traversent les générations, fondées sur la confiance et la perfection."
              </blockquote>
              <p>
                Que vous entriez pour une mise à taille rapide en 15 minutes ou pour commander une création sur mesure, vous êtes traités comme de la famille. Nous vous invitons à visiter notre boutique et à découvrir l'héritage de la Bijouterie Sabbagh.
              </p>
            </div>
            
            <div className="mt-12 flex gap-4">
              <Link href="/contact" className="bg-charcoal text-cream px-8 py-3 uppercase tracking-widest text-sm hover:bg-gold transition-colors">
                Visiter la Boutique
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
