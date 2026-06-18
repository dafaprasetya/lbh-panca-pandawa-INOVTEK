import { icons } from "lucide-react";
import { siteConfig } from "@/config/site.config";

export default function FloatingWhatsApp() {
  const { whatsappNumber, contacts } = siteConfig;

  const waContact = contacts.find((c) => c.type === "whatsapp");
  const iconName = waContact?.icon ?? "MessageCircle";
  const Icon = icons[iconName as keyof typeof icons] ?? icons.MessageCircle;

  return (
    <a
      href={`https://wa.me/${whatsappNumber}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={waContact?.label ?? "WhatsApp"}
      className="fixed bottom-6 right-6 z-50 inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 font-semibold text-secondary shadow-lg transition-transform hover:scale-105"
    >
      <Icon size={24} aria-hidden />
      <span>Hubungi Kami</span>
    </a>
  );
}
