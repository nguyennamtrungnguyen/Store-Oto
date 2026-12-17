import { Navigation, MessageSquareText, Phone } from "lucide-react";
import type { ContactKey } from "@/lib/contact";
import { FacebookIcon, ZaloIcon } from "@/components/icons/BrandIcons";

export function ContactIcon({ name, size = 22, className }: { name: ContactKey; size?: number; className?: string }) {
  switch (name) {
    case "call":
      return <Phone size={size} className={className} aria-hidden="true" />;
    case "sms":
      return <MessageSquareText size={size} className={className} aria-hidden="true" />;
    case "zalo":
      return <ZaloIcon size={size} className={className} />;
    case "facebook":
      return <FacebookIcon size={size} className={className} />;
    case "directions":
      return <Navigation size={size} className={className} aria-hidden="true" />;
  }
}
