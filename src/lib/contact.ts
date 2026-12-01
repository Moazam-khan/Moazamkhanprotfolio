import { profile } from "@/data/profile";
import type { Locale } from "@/lib/locales";

/** Opening line pre-filled in WhatsApp, so every enquiry arrives with context. */
export const whatsappGreeting: Record<Locale, string> = {
  en: "Hi Moazam, I found your portfolio and would like to discuss a project.",
  ar: "مرحبًا معظم، اطلعت على أعمالك وأرغب في مناقشة مشروع.",
};

/** wa.me expects the number as digits only, without "+" or spaces. */
const whatsappNumber = profile.phone.replace(/\D/g, "");

/** Click-to-chat link for the given locale. */
export function whatsappHref(locale: Locale): string {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    whatsappGreeting[locale],
  )}`;
}
