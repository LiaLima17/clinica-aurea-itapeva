import { clinic } from "../lib/data";

export default function WhatsAppFloat() {
  return (
    <a
      className="whatsapp-float"
      href={clinic.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar com a ÁUREA no WhatsApp"
    >
      <span className="dot" aria-hidden="true" />
      <span>WhatsApp</span>
    </a>
  );
}
