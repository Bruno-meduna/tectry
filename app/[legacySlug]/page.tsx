import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import QuoteButton from "@/components/quote/QuoteButton";
import PageHero from "@/components/ui/PageHero";
import { getLegacyPage, legacyDocumentDirectory, legacySlugs } from "@/content/legacy";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ legacySlug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return legacySlugs.map((legacySlug) => ({ legacySlug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { legacySlug } = await params;
  const page = getLegacyPage(legacySlug);
  if (!page) notFound();

  return pageMetadata({
    path: `/${legacySlug}`,
    title: page.title,
    description: page.description,
  });
}

const linkClass = "font-semibold text-azul-digital underline underline-offset-4 hover:text-azul-inst";

export default async function LegacyPage({ params }: Props) {
  const { legacySlug } = await params;
  const page = getLegacyPage(legacySlug);
  if (!page) notFound();

  const sheet = page.sheet ? `${legacyDocumentDirectory}/${legacySlug}.webp` : undefined;

  return (
    <>
      <PageHero title={page.title} intro={page.description} />

      <section className="mx-auto max-w-5xl space-y-8 px-4 py-12 sm:px-6 lg:px-8">
        {page.sections?.map(({ title, text }) => (
          <section key={title}>
            <h2 className="font-display text-2xl font-bold text-azul-inst">{title}</h2>
            <p className="mt-2 leading-relaxed">{text}</p>
          </section>
        ))}

        {page.photo && (
          <div className="relative aspect-[16/9] max-w-xl overflow-hidden rounded-xl">
            <Image
              src={`${legacyDocumentDirectory}/${page.photo.file}`}
              alt={page.photo.alt}
              fill
              sizes="(max-width: 640px) 100vw, 576px"
              className="object-cover"
            />
          </div>
        )}

        {sheet && (
          <figure className="mx-auto max-w-3xl">
            {/* A ficha preserva a resolução necessária para ler tabelas e especificações. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={sheet} alt={page.title} className="w-full rounded-lg border border-cinza-borda" loading="lazy" />
            <figcaption className="mt-4">
              <a href={sheet} className={linkClass}>Abrir ficha em tamanho original</a>
            </figcaption>
          </figure>
        )}

        {page.downloads && (
          <ul className="space-y-3">
            {page.downloads.map(({ label, href }) => (
              <li key={href}><a className={linkClass} href={href}>{label}</a></li>
            ))}
          </ul>
        )}

        {page.links && (
          <ul className="space-y-3">
            {page.links.map(({ label, href }) => (
              <li key={href}><Link className={linkClass} href={href}>{label}</Link></li>
            ))}
          </ul>
        )}

        <QuoteButton>Solicitar cotação</QuoteButton>
      </section>
    </>
  );
}
