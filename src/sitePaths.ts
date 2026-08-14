function normalizeBase(value: string) {
  const trimmed = value.trim();
  if (!trimmed || trimmed === "/") return "/";
  return `/${trimmed.replace(/^\/+|\/+$/g, "")}/`;
}

export const siteBase = normalizeBase(import.meta.env.BASE_URL || "/");

const configuredSiteUrl = (import.meta.env.VITE_SITE_URL || "http://localhost:4175").replace(/\/+$/, "");

export function sitePath(value = "/") {
  if (!value || value === "/") return siteBase;
  if (/^(?:[a-z][a-z\d+.-]*:|\/\/|#)/i.test(value)) return value;
  if (siteBase !== "/" && (value === siteBase.slice(0, -1) || value.startsWith(siteBase))) return value;
  return `${siteBase}${value.replace(/^\/+/, "")}`;
}

export function stripSiteBase(pathname: string) {
  if (siteBase === "/") return pathname;
  const baseWithoutSlash = siteBase.slice(0, -1);
  if (pathname === baseWithoutSlash || pathname === siteBase) return "/";
  return pathname.startsWith(siteBase) ? `/${pathname.slice(siteBase.length)}` : pathname;
}

export function siteUrl(value = "/") {
  const suffix = value.replace(/^\/+/, "");
  return suffix ? `${configuredSiteUrl}/${suffix}` : `${configuredSiteUrl}/`;
}
