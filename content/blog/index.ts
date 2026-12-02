import type { ComponentType } from "react";
import type { ProductCategoryId } from "@/content/site";
import EscolherMaquinaDeJateamento, {
  sections,
} from "./como-escolher-maquina-jateamento-industrial";

export const blog = {
  title: "Blog Tecjato",
  description:
    "Guias técnicos sobre jateamento industrial, abrasivos, pintura e preparação de superfícies.",
  archiveUrl: process.env.NEXT_PUBLIC_BLOG_URL || "https://tecjato.blogspot.com/",
};

type BlogPost = {
  slug: string;
  title: string;
  description: string;
  category: string;
  cover: { src: string; alt: string; width: number; height: number };
  date: string;
  originalUrl?: string;
  indexable: boolean;
  relatedProduct: { label: string; href: string; interest: ProductCategoryId };
  sections: { id: string; label: string }[];
  Content: ComponentType;
};

export const blogPosts: BlogPost[] = [
  {
    slug: "como-escolher-maquina-jateamento-industrial",
    title: "Como escolher a máquina de jateamento industrial ideal para sua aplicação?",
    description:
      "Use as características da peça, o volume de produção e o acabamento desejado para definir a tecnologia de jateamento, o abrasivo e o nível de automação.",
    category: "Equipamentos de jateamento",
    cover: {
      src: "/fotos/blog/escolher-maquina-de-jateamento.webp",
      alt: "Máquina de jateamento industrial Tecjato, com estrutura azul e plataforma amarela",
      width: 1600,
      height: 900,
    },
    date: "2026-09-08",
    originalUrl: "https://tecjato.blogspot.com/2026/09/como-escolher-maquina-jateamento-industrial.html",
    indexable: false,
    relatedProduct: {
      label: "Ver equipamentos de jateamento",
      href: "/produtos/equipamentos",
      interest: "equipamentos",
    },
    sections,
    Content: EscolherMaquinaDeJateamento,
  },
];

export function blogPostHref(slug: string) {
  return `/blog/${slug}`;
}
