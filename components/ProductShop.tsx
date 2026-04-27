"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { ShoppingBag, SlidersHorizontal, Star, X } from "lucide-react";
import { products } from "@/lib/siteData";
import { cn } from "@/lib/utils/cn";

type Product = (typeof products)[number];

/**
 * Headless product grid with filters, sorting, quick add, cart and detail drawer.
 */
export function ProductShop() {
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("Best Selling");
  const [cart, setCart] = useState<Product[]>([]);
  const [detail, setDetail] = useState<Product | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const categories = ["All", ...Array.from(new Set(products.map((product) => product.category)))];

  const visible = useMemo(() => {
    const filtered =
      category === "All" ? products : products.filter((product) => product.category === category);
    const sorted = [...filtered];

    if (sort === "Price Low-High") {
      sorted.sort((a, b) => a.price - b.price);
    }
    if (sort === "New Arrivals") {
      sorted.reverse();
    }

    return sorted;
  }, [category, sort]);

  const total = cart.reduce((sum, product) => sum + product.price, 0);

  return (
    <section className="mx-auto grid max-w-7xl gap-8 px-5 py-20 md:px-8 lg:grid-cols-[260px_1fr]">
      <aside className="h-fit border border-rose-gold/10 bg-white p-6 lg:sticky lg:top-28">
        <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.24em] text-rose-gold">
          <SlidersHorizontal size={15} aria-hidden="true" />
          Filter
        </p>
        <div className="mt-7 space-y-3">
          {categories.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setCategory(item)}
              className={cn(
                "block w-full border px-4 py-3 text-left text-sm transition-colors",
                category === item
                  ? "border-rose-gold bg-cream text-matte-black"
                  : "border-rose-gold/10 text-warm-gray hover:border-rose-gold"
              )}
            >
              {item}
            </button>
          ))}
        </div>

        <label className="mt-8 block text-xs font-bold uppercase tracking-[0.22em] text-warm-gray">
          Sort
          <select
            value={sort}
            onChange={(event) => setSort(event.target.value)}
            className="mt-3 w-full border border-rose-gold/15 bg-cream px-4 py-3 text-sm normal-case tracking-normal"
          >
            {["Best Selling", "Price Low-High", "New Arrivals"].map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </label>
      </aside>

      <div>
        <div className="mb-6 flex items-center justify-between gap-4">
          <p className="text-sm text-warm-gray">{visible.length} products</p>
          <button
            type="button"
            onClick={() => {
              setDetail(null);
              setCartOpen(true);
            }}
            className="flex items-center gap-2 border border-rose-gold/15 px-4 py-3 text-xs font-bold uppercase tracking-[0.2em] text-matte-black"
          >
            <ShoppingBag size={15} aria-hidden="true" />
            Cart {cart.length}
          </button>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((product) => (
            <article key={product.id} className="group overflow-hidden bg-white shadow-sm">
              <button type="button" onClick={() => setDetail(product)} className="block w-full text-left">
                <div className="relative aspect-[4/5] overflow-hidden bg-off-white">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 50vw, 25vw"
                  />
                  <span className="absolute bottom-0 left-0 right-0 translate-y-full bg-matte-black px-5 py-3 text-center text-xs font-bold uppercase tracking-[0.2em] text-cream transition-transform group-hover:translate-y-0">
                    View Details
                  </span>
                </div>
              </button>
              <div className="p-5">
                <p className="text-xs uppercase tracking-[0.2em] text-rose-gold">{product.brand}</p>
                <h3 className="mt-2 font-heading text-2xl">{product.name}</h3>
                <div className="mt-3 flex items-center justify-between">
                  <div className="flex text-gold">
                    {Array.from({ length: product.rating }).map((_, index) => (
                      <Star key={`${product.id}-star-${index}`} size={14} fill="currentColor" aria-hidden="true" />
                    ))}
                  </div>
                  <p className="font-bold">${product.price}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setCart((current) => [...current, product])}
                  className="mt-5 w-full bg-rose-gold px-4 py-3 text-xs font-bold uppercase tracking-[0.2em] text-cream"
                >
                  Add to Cart
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      <aside
        className={cn(
          "fixed right-0 top-0 z-[80] h-screen w-full max-w-md bg-cream p-7 shadow-2xl transition-transform",
          detail || cartOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        <button
          type="button"
          aria-label="Close drawer"
          onClick={() => {
            setDetail(null);
            setCartOpen(false);
          }}
          className="ml-auto flex h-10 w-10 items-center justify-center border border-rose-gold/20"
        >
          <X size={18} aria-hidden="true" />
        </button>

        {detail ? (
          <div className="mt-6">
            <div className="relative aspect-square overflow-hidden">
              <Image src={detail.image} alt={detail.name} fill className="object-cover" sizes="380px" />
            </div>
            <p className="mt-6 text-xs uppercase tracking-[0.22em] text-rose-gold">{detail.brand}</p>
            <h3 className="mt-2 font-heading text-4xl">{detail.name}</h3>
            <p className="mt-4 text-sm leading-7 text-warm-gray">
              A professional-grade formula selected by Lumière artists for polished at-home care.
            </p>
            <p className="mt-5 text-sm text-warm-gray">Ingredients: botanical oils, peptides and salon-safe actives.</p>
            <p className="mt-3 text-sm text-warm-gray">How to use: apply sparingly after cleansing or styling.</p>
            <button
              type="button"
              onClick={() => setCart((current) => [...current, detail])}
              className="mt-7 w-full bg-rose-gold px-4 py-3 text-xs font-bold uppercase tracking-[0.2em] text-cream"
            >
              Add ${detail.price}
            </button>
          </div>
        ) : (
          <div className="mt-6">
            <h3 className="font-heading text-4xl">Cart</h3>
            <div className="mt-6 space-y-4">
              {cart.map((item, index) => (
                <div key={`${item.id}-${index}`} className="flex justify-between border-b border-rose-gold/10 pb-3">
                  <span>{item.name}</span>
                  <span>${item.price}</span>
                </div>
              ))}
            </div>
            <div className="mt-8 flex justify-between text-lg font-bold">
              <span>Total</span>
              <span>${total}</span>
            </div>
          </div>
        )}
      </aside>
    </section>
  );
}
