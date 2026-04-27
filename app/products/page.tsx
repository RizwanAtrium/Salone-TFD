import type { Metadata } from "next";
import Image from "next/image";
import { ProductShop } from "@/components/ProductShop";
import { images } from "@/lib/siteData";

export const metadata: Metadata = {
  title: "Products",
  description: "Shop Lumière professional salon products for hair, skin and nails."
};

export default function ProductsPage() {
  return (
    <>
      <section className="relative flex min-h-[62vh] items-end overflow-hidden bg-matte-black px-5 pb-16 pt-32 text-cream md:px-8">
        <Image src={images.products} alt="Salon products" fill priority className="object-cover opacity-65" sizes="100vw" />
        <div className="absolute inset-0 bg-gradient-to-r from-matte-black/70 to-transparent" />
        <div className="relative z-10 mx-auto w-full max-w-7xl">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-rose-gold-light">Products</p>
          <h1 className="mt-5 font-heading text-7xl font-light md:text-9xl">Shop Our Edit</h1>
          <p className="mt-5 max-w-xl text-sm leading-7 text-cream/75">
            Professional products, now available for home use.
          </p>
        </div>
      </section>
      <ProductShop />
    </>
  );
}
