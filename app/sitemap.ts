import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: "https://data-portfolio-blush.vercel.app/" },
    { url: "https://data-portfolio-blush.vercel.app/projects/fleetiq" },
    { url: "https://data-portfolio-blush.vercel.app/projects/ghost-warehouse" },
  ];
}
