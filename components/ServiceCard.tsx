import Link from "next/link";
import type { LucideIcon } from "lucide-react";

type ServiceCardProps = {
  icon: LucideIcon;
  name: string;
  desc: string;
  href: string;
  delay?: number;
};

/**
 * Animated signature service card used on the home page.
 */
export function ServiceCard({ icon: Icon, name, desc, href, delay = 0 }: ServiceCardProps) {
  return (
    <Link
      href={href}
      data-reveal
      style={{ transitionDelay: `${delay}ms` }}
      className="group relative overflow-hidden border border-rose-gold/10 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
    >
      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-rose-gold/10 text-rose-gold">
        <Icon size={25} aria-hidden="true" />
      </span>
      <h3 className="mt-8 font-heading text-4xl font-light">{name}</h3>
      <p className="mt-3 text-sm leading-7 text-warm-gray">{desc}</p>
      <span className="absolute bottom-0 left-0 h-1 w-0 bg-rose-gold transition-all duration-300 group-hover:w-full" />
    </Link>
  );
}
