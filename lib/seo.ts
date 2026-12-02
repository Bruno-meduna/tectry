import type { Metadata } from "next";
import { company } from "@/content/site";

export const siteUrl = new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://www.tecjato.com.br");
export const absoluteUrl = (path: string) => new URL(path, siteUrl).href;
export const organizationId = absoluteUrl("/#organizacao");

type PageInfo = {
  path: string;
  title: string;
  description: string;
  image?: string;
  published?: string;
  indexable?: boolean;
};

export function pageMetadata({ path, title, description, image = "/logo/compartilhar.png", published, indexable = true }: PageInfo): Metadata {
  const fullTitle = `${title} | ${company.name}`;
  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: absoluteUrl(path) },
    robots: { index: indexable, follow: true },
    openGraph: {
      ...(published ? { type: "article", publishedTime: published } : { type: "website" }),
      locale: "pt_BR", siteName: company.name, url: absoluteUrl(path),
      title: fullTitle, description, images: [absoluteUrl(image)],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [absoluteUrl(image)] },
  };
}
