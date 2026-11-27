import { MessageCircle } from "lucide-react";

const message = "Hello Sudharshana Vastu Jhotishyalayam, I would like to know about your Vastu consultation services.";

export default function WhatsAppButton() {
  return (
    <a
      className="whatsapp-float"
      href={`https://wa.me/919505370470?text=${encodeURIComponent(message)}`}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with Sudharshana Vastu Jhotishyalayam on WhatsApp"
    >
      <MessageCircle size={24} fill="currentColor" aria-hidden="true" />
      <span>Chat with us</span>
    </a>
  );
}
