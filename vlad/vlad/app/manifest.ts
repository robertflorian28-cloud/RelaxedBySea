import type { MetadataRoute } from "next";
import { defaultSeoDescription, siteName } from "@/data/seo";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${siteName} — Cazare Costinești`,
    short_name: siteName,
    description: defaultSeoDescription,
    start_url: "/",
    display: "standalone",
    background_color: "#f4f5f1",
    theme_color: "#10151c",
    lang: "ro",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
