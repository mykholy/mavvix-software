import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Mavvix Software | مافكس للبرمجيات",
    short_name: "Mavvix",
    description: "Web systems, websites, e-commerce stores, and business automation for growing companies.",
    start_url: "/ar",
    display: "standalone",
    background_color: "#070b12",
    theme_color: "#070b12",
    lang: "ar",
    dir: "rtl",
    icons: [
      {
        src: "/brand-mark.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
    ],
  };
}
