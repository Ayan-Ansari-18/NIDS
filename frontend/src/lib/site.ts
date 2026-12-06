// shortcut: defaults to localhost until NEXT_PUBLIC_SITE_URL is set to the permanent domain
const rawUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim() || "http://localhost:3000";
export const SITE_URL = (/^https?:\/\//i.test(rawUrl)
  ? rawUrl
  : `https://${rawUrl}`
).replace(/\/+$/, "");
