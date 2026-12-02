import { pageMetadata } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";
import ArrowIcon from "@/components/ui/ArrowIcon";
import { blog, blogPostHref, blogPosts } from "@/content/blog";

export const metadata = pageMetadata({
  path: "/blog", title: "Blog de jateamento industrial e preparação de superfícies",
  description: blog.description,
});

export default function BlogPage() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-[#001524] text-white">
        <Image
          src="/fotos/blog/fundo-tecjato.webp"
          alt=""
          width={2152}
          height={360}
          sizes="100vw"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-auto w-full opacity-70"
        />
        <div className="relative mx-auto grid max-w-7xl items-center gap-5 px-4 py-10 sm:px-6 md:grid-cols-[1fr_minmax(0,26rem)] md:gap-8 md:py-6 lg:px-8">
          <div>
            <h1 className="text-4xl font-extrabold sm:text-6xl">{blog.title}</h1>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-blue-100 sm:text-lg">
              {blog.description}
            </p>
          </div>
          <Image
            src="/fotos/blog/desenho-mecanico.webp"
            alt=""
            width={960}
            height={720}
            sizes="(max-width: 767px) 240px, 416px"
            className="mx-auto h-auto w-60 max-w-full md:w-full"
          />
        </div>
      </section>

      <section aria-labelledby="blog-artigos" className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <h2 id="blog-artigos" className="mb-6 text-2xl font-bold text-azul-inst">Artigos</h2>
        <ul className="space-y-6">
          {blogPosts.map((post) => (
            <li key={post.slug}>
              <Link
                href={blogPostHref(post.slug)}
                className="group grid items-center gap-5 rounded-2xl border border-cinza-borda bg-white p-3 transition hover:border-azul-digital/40 hover:shadow-sm sm:gap-8 sm:p-5 md:grid-cols-[minmax(0,1.1fr)_1fr]"
              >
                <Image
                  src={post.cover.src}
                  alt=""
                  width={post.cover.width}
                  height={post.cover.height}
                  sizes="(max-width: 767px) 95vw, 620px"
                  className="h-auto w-full rounded-xl"
                />
                <div className="px-2 pb-3 md:py-4 md:pr-6">
                  <p className="text-sm font-semibold text-azul-inst">{post.category}</p>
                  <h3 className="mt-2 text-2xl font-bold leading-tight text-azul-inst sm:text-3xl">
                    {post.title}
                  </h3>
                  <p className="mt-4 leading-relaxed text-slate-700">{post.description}</p>
                  <span className="mt-5 inline-flex items-center gap-2 font-semibold text-azul-digital">
                    Ler artigo <ArrowIcon />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
        <a href={blog.archiveUrl} className="mt-8 inline-flex items-center gap-2 font-semibold text-azul-digital underline-offset-4 hover:underline">
          Acessar o acervo no Blogger <ArrowIcon />
        </a>
      </section>
    </>
  );
}
