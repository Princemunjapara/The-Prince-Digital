export const SITE = {
  name: "The Prince Digital",
  tagline: "Where Creativity Meets Technology.",
  description:
    "We build powerful brands, captivating visuals, and intelligent digital experiences.",
  location: "Surat, Gujarat, India",
  email: "hello@theprincedigital.com",
  phoneDisplay: "+91 XXXXX XXXXX",
  /** Set NEXT_PUBLIC_WHATSAPP_NUMBER in env (country code + number, digits only). */
  whatsappNumber:
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/\D/g, "") || "",
  social: {
    instagram: "https://instagram.com/",
    linkedin: "https://linkedin.com/",
  },
} as const;

export function getWhatsAppUrl(message?: string): string | null {
  if (!SITE.whatsappNumber) return null;
  const base = `https://wa.me/${SITE.whatsappNumber}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}
