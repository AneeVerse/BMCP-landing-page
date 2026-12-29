/** Shared WhatsApp deep-link builder with default pre-filled inquiry text. */
export const WHATSAPP_NUMBER = "917304672801";
export const WHATSAPP_DEFAULT_MESSAGE =
  "Hello! Would you like to know more about BookMyCorporateParty.com";

export function buildWhatsAppUrl(
  message: string = WHATSAPP_DEFAULT_MESSAGE
): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const WA = buildWhatsAppUrl();
