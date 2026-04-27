import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Link2, Mail, Share2 } from "lucide-react";
import { ReadingProgress } from "@/components/ReadingProgress";
import { posts } from "@/lib/siteData";

const shareActions = [
  { Icon: Share2, label: "Share article" },
  { Icon: Mail, label: "Email article" },
  { Icon: Link2, label: "Copy article link" }
];

type PageProps = {
  params: { slug: string };
};

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export function generateMetadata({ params }: PageProps): Metadata {
  const post = posts.find((item) => item.slug === params.slug);

  if (!post) {
    return {};
  }

  return {
    title: post.title,
    description: post.excerpt
  };
}

export default function BlogPostPage({ params }: PageProps) {
  const post = posts.find((item) => item.slug === params.slug);

  if (!post) {
    notFound();
  }

  const related = posts.filter((item) => item.slug !== post.slug).slice(0, 3);

  return (
    <>
      <ReadingProgress />
      <article className="bg-cream">
        <section className="relative flex min-h-[70vh] items-end overflow-hidden bg-matte-black px-5 pb-12 pt-32 text-cream md:px-8">
          <Image src={post.image} alt={post.title} fill priority className="object-cover opacity-65" sizes="100vw" />
          <div className="absolute inset-0 bg-gradient-to-t from-matte-black/80 to-transparent" />
          <div className="relative z-10 mx-auto w-full max-w-7xl">
            <p className="text-xs font-bold uppercase tracking-[0.28em] text-rose-gold-light">{post.category}</p>
            <h1 className="mt-5 max-w-4xl font-heading text-6xl font-light leading-none md:text-8xl">{post.title}</h1>
            <p className="mt-6 text-xs uppercase tracking-[0.2em] text-cream/70">
              {post.author} · {post.date} · {post.readTime}
            </p>
          </div>
        </section>

        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 md:px-8 lg:grid-cols-[minmax(0,0.7fr)_minmax(260px,0.3fr)]">
          <div className="max-w-none space-y-7 text-lg leading-9 text-warm-gray">
            <p>
              Beauty works best when it feels considered. At Lumière, each appointment begins with lifestyle, maintenance and finish, because a beautiful result should fit the way you actually live.
            </p>
            <h2 id="consultation" className="pt-4 font-heading text-5xl font-light text-matte-black">Consultation first</h2>
            <p>
              Bring references, but expect your artist to translate them through face shape, undertone and daily routine. The most luxurious work often comes from subtle adjustments rather than dramatic reinvention.
            </p>
            <h2 id="maintenance" className="pt-4 font-heading text-5xl font-light text-matte-black">Maintenance rhythm</h2>
            <p>
              A polished plan includes aftercare, follow-up timing and product choices. Hair color may need gloss appointments, skin may need barrier support and nails benefit from structured removal.
            </p>
            <h2 id="finish" className="pt-4 font-heading text-5xl font-light text-matte-black">The final finish</h2>
            <p>
              Editorial beauty is not about excess. It is about control, texture and restraint. A soft shine, a clean edge and balanced tone can make the whole look feel elevated.
            </p>
          </div>

          <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
            <div className="bg-white p-6">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-rose-gold">Contents</p>
              <div className="mt-5 flex flex-col gap-3 text-sm">
                <a href="#consultation">Consultation first</a>
                <a href="#maintenance">Maintenance rhythm</a>
                <a href="#finish">The final finish</a>
              </div>
            </div>
            <div className="bg-white p-6">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-rose-gold">Share</p>
              <div className="mt-5 flex gap-3">
                {shareActions.map(({ Icon, label }) => (
                  <button key={label} type="button" aria-label={label} className="flex h-10 w-10 items-center justify-center border border-rose-gold/15">
                    <Icon size={16} aria-hidden="true" />
                  </button>
                ))}
              </div>
            </div>
            <div className="bg-matte-black p-6 text-cream">
              <p className="font-heading text-3xl">Ready for your consultation?</p>
              <Link href="/booking" className="mt-6 inline-block bg-rose-gold px-5 py-3 text-xs font-bold uppercase tracking-[0.2em]">
                Book Now
              </Link>
            </div>
            <div className="bg-white p-6">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-rose-gold">Related</p>
              <div className="mt-5 space-y-4">
                {related.map((item) => (
                  <Link key={item.slug} href={`/blog/${item.slug}`} className="block text-sm hover:text-rose-gold">
                    {item.title}
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </article>
    </>
  );
}
