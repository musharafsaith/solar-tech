import { MessageSquare } from 'lucide-react';

export default function WhatsAppButton() {
  const whatsappUrl = `https://wa.me/1234567890?text=${encodeURIComponent("Hello! I'm interested in learning more about solar energy solutions.")}`;

  return (
    <a 
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-[60] bg-[#25D366] text-white w-14 h-14 rounded-full flex items-center justify-center shadow-2xl hover:scale-110 active:scale-95 transition-all animate-bounce-slow"
      aria-label="Contact on WhatsApp"
    >
      <MessageSquare fill="white" size={28} />
    </a>
  );
}
