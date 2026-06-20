import { MessageCircle, Phone, CalendarCheck } from "lucide-react";
import { WHATSAPP_LINK, TEL_LINK } from "@/lib/data";

// Botón flotante de WhatsApp (oculto en móvil para no chocar con la barra inferior).
export function WhatsAppFloat() {
  return (
    <a
      href={WHATSAPP_LINK}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escríbenos por WhatsApp"
      className="group fixed bottom-6 right-6 z-40 hidden h-14 w-14 items-center justify-center rounded-full bg-barber-500 text-parchment-50 shadow-soft transition-transform duration-300 hover:scale-110 active:scale-95 md:flex"
    >
      <MessageCircle className="h-6 w-6" strokeWidth={2} />
    </a>
  );
}

// Barra inferior fija solo en móvil: Llamar / Agendar.
export function MobileBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-px border-t border-walnut-800/10 bg-parchment-50/95 backdrop-blur md:hidden">
      <a
        href={TEL_LINK}
        className="flex items-center justify-center gap-2 py-4 text-sm font-bold uppercase tracking-wide text-walnut-800 active:bg-parchment-200"
      >
        <Phone className="h-4 w-4 text-barber-500" strokeWidth={2} />
        Llamar
      </a>
      <a
        href="#reservar"
        className="flex items-center justify-center gap-2 bg-barber-500 py-4 text-sm font-bold uppercase tracking-wide text-parchment-50 active:bg-barber-600"
      >
        <CalendarCheck className="h-4 w-4" strokeWidth={2} />
        Agendar
      </a>
    </div>
  );
}
