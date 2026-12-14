import { SITE } from "@/data/site";

// Image path -> full URL
export const asset = (p) => (p.startsWith("http") ? p : `${process.env.NEXT_PUBLIC_ASSET_BASE ?? ""}${p}`);
export const abs = (path) => `${SITE.url}${path}`;
export const fmtDate = (iso) =>
  new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Kolkata" });

// Har page ke SEO tags yahin se banenge
export function meta({ title, description, path, image, type = "website", extra = {} }) {
  const img = image ? asset(image).replace(/^\//, SITE.url + "/") : undefined;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: abs(path) },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
    openGraph: { title, description, url: abs(path), siteName: SITE.name, locale: "en_GB", type, images: img ? [img] : undefined },
    twitter: { card: "summary_large_image", site: "@EnyoWebservices", title, description },
    ...extra,
  };
}