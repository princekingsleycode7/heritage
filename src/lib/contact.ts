/**
 * CONTACT & ORDERS — the house takes every order personally.
 *
 * There is no online checkout: no prices on the site, no bag, no payment.
 * When a client sees the piece they need, they contact the owner directly
 * on WhatsApp to enquire about the piece or to commission a new one.
 *
 * ⚠️ PLACEHOLDER — replace the number below with the business owner's
 * WhatsApp number in international format (country code, no "+", no
 * spaces), e.g. Nigeria: 2348012345678.
 */

export const WHATSAPP_NUMBER = "2348000000000";

/** Build a wa.me deep link with a pre-filled message. */
export function waLink(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

/** General enquiry — no specific piece. */
export const waGeneral = waLink(
  "Hello Imperial Treasures — I would like to enquire about a crown or a bespoke commission."
);

/** Enquiry about one specific piece (crown or accessory). */
export function waProductInquiry(name: string, line?: string): string {
  const detail = line ? ` (${line})` : "";
  return waLink(
    `Hello Imperial Treasures — I saw "${name}"${detail} on your website and I would like to enquire about it.`
  );
}

/** Commission enquiry from a Royal History story page. */
export const waCommission = waLink(
  "Hello Imperial Treasures — I have seen your Royal History and I would like to commission a crown."
);
