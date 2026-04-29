import { MessageCircle } from "lucide-react";

export default function WhatsAppButton() {
  const phoneNumber = "21696021021";
  const message = encodeURIComponent("Bonjour, je souhaite avoir plus de renseignements sur vos bijoux et services.");
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-lg shadow-black/20 hover:scale-110 hover:shadow-xl transition-all duration-300 flex items-center justify-center group"
      aria-label="Contactez-nous sur WhatsApp"
    >
      <MessageCircle size={28} />
      <span className="absolute right-full mr-4 bg-white text-charcoal px-3 py-1.5 rounded shadow-sm text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
        Discutons
      </span>
    </a>
  );
}
