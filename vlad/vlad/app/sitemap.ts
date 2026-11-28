import type { MetadataRoute } from "next";
import { rooms } from "@/data/site";
import { absoluteUrl } from "@/data/seo";

const lastModified = new Date("2026-09-14T00:00:00+03:00");

const staticRoutes = [
  {
    path: "/",
    priority: 1,
    changeFrequency: "weekly" as const,
    images: [
      "/images/hero-black-sea-blue-hour.jpg",
      "/images/villa-featured.jpg",
      "/images/camping-featured.jpg",
      "/images/gratar.jpg",
    ],
  },
  {
    path: "/cazare-vila-costinesti/",
    priority: .9,
    changeFrequency: "monthly" as const,
    images: rooms.flatMap((room) => room.images),
  },
  {
    path: "/cazare-camping-costinesti/",
    priority: .9,
    changeFrequency: "monthly" as const,
    images: ["/images/gratar.jpg", "/images/camping-featured.jpg", "/images/hero-gazebo-yard.jpg"],
  },
  {
    path: "/pret-cazare-costinesti/",
    priority: .8,
    changeFrequency: "monthly" as const,
    images: ["/images/epava-costinesti.jpg"],
  },
  {
    path: "/despre-cazare-litoral-romanesc/",
    priority: .7,
    changeFrequency: "monthly" as const,
    images: ["/images/hero-gazebo-yard.jpg", "/images/gratar.jpg", "/images/room-1/10.jpg"],
  },
  {
    path: "/contact/",
    priority: .7,
    changeFrequency: "monthly" as const,
    images: ["/images/room-1/10.jpg"],
  },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...staticRoutes.map((route) => ({
      url: absoluteUrl(route.path),
      lastModified,
      changeFrequency: route.changeFrequency,
      priority: route.priority,
      images: route.images.map(absoluteUrl),
    })),
    ...rooms.map((room) => ({
      url: absoluteUrl(`/cazare/${room.slug}/`),
      lastModified,
      changeFrequency: "monthly" as const,
      priority: .85,
      images: room.images.map(absoluteUrl),
    })),
  ];
}
