import { notFound } from "next/navigation";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import { formatPrice } from "@/lib/format";
import Gallery from "@/components/Gallery";
import AddToCart from "@/components/AddToCart";

export const instant = false;

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const { data: p } = await supabase
    .from("products")
    .select("*, categories(name,slug)")
    .eq("slug", slug)
    .eq("active", true)
    .maybeSingle();

  if (!p) notFound();

  const images: string[] = p.images ?? [];
  const variants: string[] = Array.isArray(p.variants) ? p.variants : [];

  return (
    <section className="mx-auto max-w-6xl px-4 py-10 md:px-6 md:py-14">
      <Link
        href="/shop"
        className="glass-card inline-block rounded-full px-5 py-2 text-[11px] uppercase tracking-widest transition hover:bg-white/70"
      >
        ← Back to shop
      </Link>

      <div className="mt-8 grid gap-8 md:grid-cols-2 md:gap-12">
        <Gallery images={images} name={p.name} />

        <div className="glass-card h-fit rounded-3xl p-6 md:p-8">
          {p.categories && (
            <p className="text-[10px] uppercase tracking-[0.3em] text-gold">
              {p.categories.name}
            </p>
          )}
          <h1 className="mt-3 font-serif text-3xl md:text-4xl">{p.name}</h1>
          <p className="text-gradient mt-3 text-2xl font-semibold">
            {formatPrice(p.price)}
          </p>
          <p className="mt-5 whitespace-pre-line text-sm leading-relaxed text-charcoal">
            {p.description}
          </p>

          <AddToCart
            product={{
              id: p.id,
              name: p.name,
              slug: p.slug,
              price: p.price,
              stock: p.stock,
              image: images[0] ?? null,
            }}
            variants={variants}
          />
        </div>
      </div>
    </section>
  );
}