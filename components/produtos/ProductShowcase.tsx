"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { ProductCategory, ProductCategoryId } from "@/content/site";
import ArrowIcon from "@/components/ui/ArrowIcon";
import styles from "./ProductShowcase.module.css";

type ShowcaseCategory = Pick<ProductCategory, "id" | "label" | "tagline">;

const showcaseImages: Record<ProductCategoryId, string> = {
  equipamentos: "/fotos/maquinadejato_2.jpg",
  pintura: "/fotos/pintura/estufa-eletrica-de-passagem.webp",
  abrasivos: "/fotos/vitrine-abrasivos.webp",
  reposicao: "/fotos/reposicao/pecas-reposicao.webp",
  assistencia: "/fotos/assistencia-tecnica.jpg",
};

export default function ProductShowcase({
  title,
  subtitle,
  categories,
}: {
  title: string;
  subtitle: string;
  categories: ShowcaseCategory[];
}) {
  const trackRef = useRef<HTMLUListElement>(null);
  const [edges, setEdges] = useState({ start: true, end: true });

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const updateEdges = () => {
      const { scrollLeft, scrollWidth, clientWidth } = track;
      setEdges({
        start: scrollLeft <= 1,
        end: scrollLeft >= scrollWidth - clientWidth - 1,
      });
    };

    const observer = new ResizeObserver(updateEdges);
    observer.observe(track);
    track.addEventListener("scroll", updateEdges, { passive: true });
    updateEdges();

    return () => {
      observer.disconnect();
      track.removeEventListener("scroll", updateEdges);
    };
  }, []);

  function move(direction: -1 | 1) {
    const track = trackRef.current;
    const first = track?.children[0] as HTMLElement | undefined;
    const second = track?.children[1] as HTMLElement | undefined;
    if (!track || !first || !second) return;

    const step = second.offsetLeft - first.offsetLeft;
    const position = Math.round(track.scrollLeft / step);
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "instant"
      : "smooth";
    track.scrollTo({ left: (position + direction) * step, behavior });
  }

  return (
    <section
      className="bg-[#f4f6f8] py-[clamp(3.75rem,7vw,6.25rem)]"
      aria-labelledby="o-que-a-tecjato-fabrica"
    >
      <div className={styles.inner}>
        <div className="px-(--inset)">
          <h2 id="o-que-a-tecjato-fabrica" className="scroll-mt-26 text-balance text-[clamp(2rem,4.1vw,3.375rem)] font-[650] leading-[1.1] tracking-[-.045em] text-azul-inst">{title}</h2>
          <p className="mt-3.5 max-w-3xl text-[clamp(.875rem,1.5vw,1rem)] leading-relaxed text-[#4e5d6e]">{subtitle}</p>
        </div>

        <ul id="product-showcase-track" ref={trackRef} className={styles.track} role="list">
          {categories.map((category) => {
            const usesPreparedImage = category.id === "abrasivos" || category.id === "reposicao";
            return (
              <li key={category.id} className={styles.item} data-category={category.id}>
                <Link href={`/produtos/${category.id}`} className={styles.card}>
                  <div className="p-[clamp(1.25rem,2.2vw,1.875rem)]">
                    <h3 className="max-w-[14ch] text-balance text-[clamp(1.4rem,2.35vw,1.875rem)] font-[650] leading-[1.12] tracking-[-.04em]">{category.label}</h3>
                    <p className="mt-2.5 max-w-[29ch] text-sm font-medium leading-normal text-[#34485b]">{category.tagline}</p>
                  </div>
                  <div className={styles.media}>
                    <Image
                      src={showcaseImages[category.id]}
                      alt=""
                      fill
                      unoptimized={usesPreparedImage}
                      loading={usesPreparedImage ? "eager" : "lazy"}
                      sizes="(max-width: 639px) 86vw, (max-width: 1023px) 50vw, 400px"
                    />
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="mt-2 flex justify-end gap-2.5 px-(--inset)">
          {([-1, 1] as const).map((direction) => (
            <button key={direction} type="button" aria-label={direction < 0 ? "Categoria anterior" : "Próxima categoria"}
              aria-controls="product-showcase-track" disabled={direction < 0 ? edges.start : edges.end}
              onClick={() => move(direction)} className="grid size-11 place-items-center rounded-full bg-[#e1e7ed] text-azul-inst enabled:hover:bg-[#ccd9e5] disabled:opacity-40">
              <ArrowIcon className={`size-[1.125rem] ${direction < 0 ? "rotate-180" : ""}`} />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
