import type { MetadataRoute } from "next";
import { paths } from "../components/shell";
import { site } from "../content/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return Object.values(paths).flatMap((p) => {
    const languages = { tr: site.url + p.tr, en: site.url + p.en };
    return Object.values(languages).map((url) => ({ url, alternates: { languages } }));
  });
}
