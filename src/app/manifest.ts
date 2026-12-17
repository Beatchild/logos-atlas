import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Logos Atlas — 3,500-Year Interactive Atlas",
    short_name: "Logos Atlas",
    description:
      "Bilingual (KA + EN) interactive visual atlas of Scripture, Greek Antiquity, Church Fathers, Georgian Gelati Academy, and Philosophy.",
    start_url: "/",
    display: "standalone",
    background_color: "#F4F1EA",
    theme_color: "#F4F1EA",
  };
}
