import type { MetadataRoute } from "next"
import { SITE_URL as baseUrl } from "@/lib/site"

export default function sitemap(): MetadataRoute.Sitemap {
  const routes: [string, number][] = [
    ["/features", 0.9],
    ["/journey", 0.8],
    ["/pricing", 0.9],
    ["/success-stories", 0.7],
    ["/enterprise", 0.8],
    ["/individual", 0.8],
    ["/about", 0.7],
    ["/faq", 0.7],
    ["/contact", 0.6],
    ["/privacy", 0.3],
    ["/terms", 0.3],
    ["/refund-policy", 0.3],
  ]

  return [
    { url: baseUrl, lastModified: new Date(), changeFrequency: "monthly", priority: 1 },
    ...routes.map(([path, priority]) => ({
      url: `${baseUrl}${path}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority,
    })),
  ]
}
