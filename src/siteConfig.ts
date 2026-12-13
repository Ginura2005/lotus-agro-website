// Public contact details and admin settings, read from Vite env vars at build time.
// Everything here ends up in the browser bundle, so never put secrets in VITE_* vars.
const env = import.meta.env;

export const CONTACT_EMAIL: string = env.VITE_CONTACT_EMAIL || "hello@example.com";
// Human-readable phone number, e.g. "+00 00 000 0000"
export const CONTACT_PHONE_DISPLAY: string = env.VITE_CONTACT_PHONE_DISPLAY || "+00 00 000 0000";
// E.164 digits used for tel: and wa.me links, e.g. "+0000000000"
export const CONTACT_PHONE_E164: string = env.VITE_CONTACT_PHONE_E164 || "+0000000000";
export const WHATSAPP_NUMBER: string = CONTACT_PHONE_E164.replace(/[^0-9]/g, "");

// Comma-separated list of emails that are auto-approved as super-admin on first login.
// This is a convenience only. Real enforcement lives in firestore.rules.
export const SUPER_ADMIN_EMAILS: string[] = (env.VITE_SUPER_ADMIN_EMAILS || "")
  .split(",")
  .map((s: string) => s.trim().toLowerCase())
  .filter(Boolean);

export const GA_MEASUREMENT_ID: string = env.VITE_GA_MEASUREMENT_ID || "";
