// Keep preview deployments and local builds pointed at the public origin.
export const siteUrl = "https://adamrafano.vercel.app";

export function canonicalUrl(path: string) {
  return new URL(path, siteUrl).href;
}

export function serializeJsonLd(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function googleVerificationToken(value?: string) {
  const token = value?.trim();
  return token && /^[A-Za-z0-9_-]+$/.test(token) ? token : undefined;
}
