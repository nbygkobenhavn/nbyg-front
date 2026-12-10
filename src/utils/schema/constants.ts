/**
 * Єдине джерело ідентифікаторів schema.org для всього сайту.
 * Усі схеми посилаються на компанію лише через @id, щоб Google бачив
 * одну сутність, а не кілька різних "Nbyg".
 */
export const SCHEMA_BASE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://xn--nbygkbenhavn-zjb.dk"
).replace(/\/+$/, "");

export const ORGANIZATION_ID = "https://xn--nbygkbenhavn-zjb.dk/#organization";
export const WEBSITE_ID = "https://xn--nbygkbenhavn-zjb.dk/#website";
