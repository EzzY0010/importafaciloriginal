import { MessageCircle } from "lucide-react";

const WHATSAPP_URL = "https://wa.me/5511958690389?text=Ol%C3%A1!%20Vim%20pelo%20site%20ImportaF%C3%A1cil%20e%20quero%20saber%20mais%20sobre%20os%20planos.";

const WhatsAppFloatingButton = () => (
  <a
    href={WHATSAPP_URL}
    target="_blank"
    rel="noreferrer"
    aria-label="Falar no WhatsApp"
    className="fixed bottom-[calc(1.25rem+env(safe-area-inset-bottom))] right-[calc(1.25rem+env(safe-area-inset-right))] z-50 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500 text-white shadow-2xl shadow-emerald-950/40 transition-transform hover:scale-105 hover:bg-emerald-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-200 focus-visible:ring-offset-2 focus-visible:ring-offset-hero sm:bottom-[calc(1.5rem+env(safe-area-inset-bottom))] sm:right-[calc(1.5rem+env(safe-area-inset-right))]"
  >
    <MessageCircle className="h-6 w-6" />
  </a>
);

export default WhatsAppFloatingButton;
