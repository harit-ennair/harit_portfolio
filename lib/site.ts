/** Public address of the deployed site. Set NEXT_PUBLIC_SITE_URL when moving to a custom domain. */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://harit-ennair.github.io/harit_portfolio"
).replace(/\/+$/, "");

/** Codes from Google Search Console and Bing Webmaster Tools (the "HTML tag" method). Paste only the content value. */
export const googleVerification = "";
export const bingVerification = "";
