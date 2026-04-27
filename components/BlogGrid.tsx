"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { posts } from "@/lib/siteData";
import { cn } from "@/lib/utils/cn";

const categories = ["All", "Hair Tips", "Nail Trends", "Skincare", "Bridal Beauty", "Style Guides", "Behind the Chair"];

/**
 * Filterable blog post grid with masonry-style cards.
 */
export function BlogGrid() {
  const [category, setCategory] = useState("All");
  const visible = useMemo(
    () => (category === "All" ? posts : posts.filter((post) => post.category === category)),
    [category]
  );

  return (
    <section className="mx-auto max-w-7xl px-5 py-20 md:px-8">
      <div className="mb-10 flex gap-5 overflow-x-auto border-b border-rose-gold/15">
        {categories.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setCategory(item)}
            className={cn(
              "relative shrink-0 pb-4 text-xs font-bold uppercase tracking-[0.22em]",
              category === item
                ? "text-matte-black after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-full after:bg-rose-gold"
                : "text-warm-gray"
            )}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {visible.map((post) => (
          <Link key={post.slug} href={`/blog/${post.slug}`} className="group bg-white shadow-sm">
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image
                src={post.image}
                alt={post.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 768px) 90vw, 33vw"
              />
            </div>
            <div className="relative p-6">
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-rose-gold">
                {post.category}
              </span>
              <h3 className="mt-4 font-heading text-3xl font-light leading-tight">{post.title}</h3>
              <p className="mt-4 text-sm leading-7 text-warm-gray">{post.excerpt}</p>
              <div className="mt-6 flex items-center justify-between text-xs uppercase tracking-[0.16em] text-warm-gray">
                <span>{post.author}</span>
                <span>{post.readTime}</span>
              </div>
              <span className="absolute bottom-0 left-0 h-1 w-0 bg-rose-gold transition-all group-hover:w-full" />
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
