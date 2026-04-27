import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BlogGrid } from "@/components/BlogGrid";
import { posts } from "@/lib/siteData";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Blog",
  description: "Beauty guides from Lumière artists covering hair, skin, nails and bridal planning."
};

export default function BlogPage() {
  const featured = posts[0];

  return (
    <>
      <section className="mx-auto max-w-7xl px-5 pb-8 pt-36 md:px-8">
        <Link href={`/blog/${featured.slug}`} className="group relative block min-h-[560px] overflow-hidden bg-matte-black text-cream">
          <Image src={featured.image} alt={featured.title} fill priority className="object-cover opacity-70 transition-transform duration-500 group-hover:scale-105" sizes="100vw" />
          <div className="absolute inset-0 bg-gradient-to-t from-matte-black/80 to-transparent" />
          <div className="absolute bottom-0 left-0 max-w-3xl p-8 md:p-12">
            <span className="bg-rose-gold px-3 py-2 text-xs font-bold uppercase tracking-[0.2em]">
              {featured.category}
            </span>
            <h1 className="mt-6 font-heading text-6xl font-light leading-none md:text-8xl">{featured.title}</h1>
            <p className="mt-5 max-w-xl text-sm leading-7 text-cream/75">{featured.excerpt}</p>
            <p className="mt-6 text-xs uppercase tracking-[0.2em] text-cream/70">
              {featured.author} · {featured.readTime}
            </p>
          </div>
        </Link>
      </section>
      <BlogGrid />
      <section className="bg-rose-gold px-5 py-16 text-cream md:px-8">
        <form className="mx-auto flex max-w-4xl flex-col gap-5 md:flex-row md:items-center">
          <div className="flex-1">
            <h2 className="font-heading text-5xl font-light">Beauty tips straight to your inbox</h2>
          </div>
          <input
            aria-label="Email address"
            type="email"
            placeholder="Email address"
            className="min-w-0 flex-1 border border-cream/30 bg-transparent px-4 py-4 placeholder:text-cream/60"
          />
          <button
            type="submit"
            className="bg-cream px-6 py-4 text-xs font-bold uppercase tracking-[0.22em] text-matte-black"
          >
            Subscribe
          </button>
        </form>
      </section>
    </>
  );
}
