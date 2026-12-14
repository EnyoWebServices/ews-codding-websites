import { NAV, SITE } from "@/data/site";

export const dynamic = "force-static";

export default function sitemap() {
  return NAV.map(({ href }) => ({
    url: new URL(href, SITE.url).toString(),
  }));
}