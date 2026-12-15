import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Dede Fernanda — Portfolio",
    short_name: "ddfrnnd",
    description:
      "Official portfolio of Dede Fernanda (ddfrnnd) — UI/UX Designer · Web & Android Developer.",
    start_url: "/",
    display: "standalone",
    background_color: "#0F131C",
    theme_color: "#0F131C",
    icons: [
      {
        src: "/icon-48.png",
        sizes: "48x48",
        type: "image/png",
      },
      {
        src: "/icon-96.png",
        sizes: "96x96",
        type: "image/png",
      },
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
    ],
  };
}
