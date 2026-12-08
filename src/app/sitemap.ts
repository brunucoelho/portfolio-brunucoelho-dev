import type { MetadataRoute } from "next";
import { getPlaybooks, getProfile, getProjects } from "@/lib/content";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const { siteUrl } = getProfile();
  return [
    "/",
    "/sobre/",
    "/projetos/",
    "/brag/",
    "/lab/",
    "/lab/skills/",
    "/contato/",
    ...getProjects().map((p) => `/projetos/${p.slug}/`),
    ...getPlaybooks().map((p) => `/lab/skills/${p.slug}/`),
  ].map((route) => ({ url: siteUrl + route }));
}
