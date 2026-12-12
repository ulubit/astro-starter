import type { APIRoute } from "astro";
import { siteConfig } from "@/site.config";
import type { SiteTheme } from "@/types";

export const GET: APIRoute = () => {
  const { brand, description, lang } = siteConfig;
  const theme = siteConfig.theme as SiteTheme
  const colors = theme.light ?? theme.dark

  const manifest = {
    id: "/",
    name: brand.name,
    short_name: brand.shortName,
    description,
    lang,
    start_url: "/",
    scope: "/",
    display: "browser",
    theme_color: colors.themeColor,
    background_color: colors.backgroundColor,
    icons: [192, 512].map((size) => ({
      src: `/web-app-manifest-${size}x${size}.png`,
      sizes: `${size}x${size}`,
      type: "image/png",
      purpose: "any maskable",
    })),
  };

  return new Response(JSON.stringify(manifest, null, 2), {
    headers: {
      "Content-Type": "application/manifest+json",
    },
  });
};