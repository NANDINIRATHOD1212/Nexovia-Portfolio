import { site } from "@/content/site";

export const whatsappLink = (message = "Hi Nexovia, I’d like to talk about a project.") =>
  `https://wa.me/${site.phone.whatsapp}?text=${encodeURIComponent(message)}`;
