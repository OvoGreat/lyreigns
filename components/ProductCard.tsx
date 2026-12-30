import Link from "next/link";
import { formatPrice } from "@/lib/format";

type Product = {
  id: string;
  name: string;
  slug: string;
  price: number;
  stock: number;
  images: string[] | null;
};

export default function ProductCard({ p }: { p: Product }) {
  const img = p.images?.[0];
  return (
    <Link href={`/product/${p.slug}`} className="group block">
      <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-gradient-to-br from-[#f7c5d3] to-[#f2dcae] shadow-[0_8px_24px_rgba(217,112,143,0.15)]">
        {img ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={img}
            alt={p.name}
            className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center font-serif text-3xl text-white/80">
            LR
          </div>
        )}
        {p.stock === 0 && (
          <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-[10px] uppercase tracking-widest">
            Sold out
          </span>
        )}
      </div>
      <h3 className="mt-3 font-serif text-lg">{p.name}</h3>
      <p className="mt-0.5 text-sm text-gold">{formatPrice(p.price)}</p>
    </Link>
  );
}