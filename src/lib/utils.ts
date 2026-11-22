import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Format a phone number for wa.me deep links (digits only in international format). */
export function waPhone(raw: string) {
  return raw.replace(/\D/g, "");
}

/** Build a WhatsApp deep-link with a pre-filled message. */
export function waLink(message: string) {
  return `https://wa.me/${waPhone(BUSINESS_PHONE)}?text=${encodeURIComponent(message)}`;
}

/* ------------------------------------------------------------------ */
/*  Studio business constants                                          */
/* ------------------------------------------------------------------ */

export const BUSINESS_NAME = "Lines & Designs";
export const BUSINESS_PHONE = "+91 90362 30549";
export const BUSINESS_PHONE_RAW = "+919036230549";
export const BUSINESS_PHONE_SECONDARY = "+91 95356 14462";
export const BUSINESS_PHONE_SECONDARY_RAW = "+919535614462";
export const BUSINESS_EMAIL = "studio@linesanddesigns.in";
export const BUSINESS_ADDRESS_LINES = [
  "Ground Floor, Site No. 57, 4th Cross",
  "Kothanur, Katha No. 1115/240/5/57",
  "Nakshathra Layout, Bengaluru Urban",
  "Karnataka, India — PIN: 560077",
] as const;

export const BUSINESS_ADDRESS_LINE1 = "Ground Floor, Site No. 57, 4th Cross, Nakshathra Layout";
export const BUSINESS_ADDRESS_LINE2 = "Kothanur, Katha No. 1115/240/5/57, Bengaluru Urban, Karnataka, PIN: 560077";
export const BUSINESS_ADDRESS_FULL =
  "Ground Floor, Site No. 57, 4th Cross, Nakshathra Layout, Kothanur, Katha No. 1115/240/5/57, Bengaluru Urban, Karnataka, India, PIN: 560077";
export const BUSINESS_HOURS = "Mon – Sat · 10:00 AM – 7:00 PM";
export const WHATSAPP_GREETING =
  "Hello Lines & Designs, I'm interested in your design and construction services.";
export const FORM_ENDPOINT = "https://api.web3forms.com/submit";
export const FORM_ACCESS_KEY = "YOUR_WEB3FORMS_ACCESS_KEY";
export const GOOGLE_MAPS_EMBED_URL =
  "https://www.google.com/maps?q=Nakshathra+Layout+Kothanur+Bengaluru+560077&output=embed";