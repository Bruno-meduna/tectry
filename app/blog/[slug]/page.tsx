import { absoluteUrl, organizationId, pageMetadata } from "@/lib/seo";
import JsonLd from "@/components/ui/JsonLd";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import QuoteButton from "@/components/quote/QuoteButton";
import { blogPostHref, blogPosts } from "@/content/blog";
import { company } from "@/content/site";
import styles from "./Article.module.css";

type ArticleProps = { params: Promise<{ slug: string }> };

const dateFormat = new Intl.DateTimeFormat("pt-BR", {
  dateStyle: "long",
  timeZone: "UTC",
});

export function generateStaticParams() {
  return blogPosts.map(({ slug }) => ({ slug }));
}

async function getPost({ params }: ArticleProps) {
  const { slug } = await params;
  return blogPosts.find((post) => post.slug === slug) ?? notFound();
}

export async function generateMetadata(props: ArticleProps) {
  const post = await getPost(props);
  return pageMetadata({ ...post, path: blogPostHref(post.slug), image: post.cover.src, published: post.date });
}

export default async function BlogArticle(props: ArticleProps) {
  const post = await getPost(props);
  const { Content } = post;
  return (
    <article className="mx-auto max-w-7xl px-4 pb-16 pt-8 sm:px-6 sm:pt-12 lg:px-8">
      <JsonLd data={{
        "@type": "BlogPosting", headline: post.title, description: post.description,
        mainEntityOfPage: absoluteUrl(blogPostHref(post.slug)), inLanguage: "pt-BR",
        image: absoluteUrl(post.cover.src), datePublished: post.date, articleSection: post.category,
        author: { "@id": organizationId }, publisher: { "@id": organizationId },
        isBasedOn: post.originalUrl,
      }} />
      <header className="mx-auto max-w-4xl">
        <nav aria-label="Trilha" className="mb-6 text-sm font-semibold text-azul-digital">
          <Link href="/blog" className="hover:underline">← Voltar ao blog</Link>
        </nav>
        <p className="mb-3 font-semibold text-azul-inst">{post.category}</p>
        <h1 className="text-3xl font-extrabold leading-tight text-azul-inst sm:text-5xl">
          {post.title}
        </h1>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-700 sm:text-lg">
          {post.description}
        </p>
        <p className="my-6 text-sm text-slate-600">
          {company.name} <span aria-hidden="true">·</span>{" "}
          {post.originalUrl ? "Publicado originalmente em" : "Publicado em"}{" "}
          <time dateTime={post.date}>{dateFormat.format(new Date(post.date))}</time>
        </p>
        <Image
          src={post.cover.src}
          alt={post.cover.alt}
          width={post.cover.width}
          height={post.cover.height}
          sizes="(max-width: 960px) 96vw, 896px"
          priority
          className="h-auto w-full rounded-xl border border-cinza-borda"
        />
      </header>

      <div className="mx-auto mt-10 grid max-w-6xl items-start gap-8 lg:grid-cols-[14rem_minmax(0,48rem)] lg:gap-12">
        <nav aria-label="Seções do artigo" className="rounded-xl border border-cinza-borda bg-cinza-claro p-4 lg:sticky lg:top-24 lg:max-h-[calc(100dvh-7rem)] lg:overflow-y-auto">
          <p className="mb-3 font-display font-bold text-azul-inst">Neste artigo</p>
          <ul className="space-y-2 text-sm">
            {post.sections.map(({ id, label }) => (
              <li key={id}>
                <a href={`#${id}`} className="leading-snug text-slate-700 underline-offset-2 hover:text-azul-digital hover:underline">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="min-w-0">
          <div className={styles.prose}><Content /></div>
          <section className="mt-10 rounded-2xl bg-azul-inst p-6 text-white sm:p-8">
            <h2 className="text-2xl font-bold">Precisa de ajuda para encontrar a solução ideal?</h2>
            <p className="mt-3 leading-relaxed text-blue-100">
              Fale com nossa equipe técnica sobre a sua aplicação e os requisitos do seu processo.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-4">
              <QuoteButton interest={post.relatedProduct.interest} variant="light">Solicitar cotação</QuoteButton>
              <a href={company.whatsapp} className="font-semibold text-white underline underline-offset-4">Falar pelo WhatsApp</a>
              <a href={`mailto:${company.email}`} className="font-semibold text-white underline underline-offset-4">Enviar e-mail</a>
            </div>
          </section>
          <div className="mt-7 flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold text-azul-digital">
            <Link href={post.relatedProduct.href} className="hover:underline">{post.relatedProduct.label}</Link>
            {post.originalUrl && (
              <a href={post.originalUrl} className="hover:underline">Ver publicação original no Blogger</a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
