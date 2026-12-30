import Link from "next/link";
import { supabase } from "@/lib/supabase";
import ProductCard from "@/components/ProductCard";

export const instant = false;

const tileGradients = [
  "from-[#f6b8c8] to-[#f3d9a4]",
  "from-[#f3d9a4] to-[#f0a9bf]",
  "from-[#f0a9bf] to-[#e9c88a]",
  "from-[#eec3a0] to-[#f4b6c6]",
];

export default async function Home() {
  const [{ data: products }, { data: categories }] = await Promise.all([
    supabase
      .from("products")
      .select("id,name,slug,price,stock,images")
      .eq("active", true)
      .order("created_at", { ascending: false })
      .limit(8),
    supabase
      .from("categories")
      .select("id,name,slug,image_url")
      .eq("active", true)
      .order("sort_order")
      .order("name"),
  ]);

  return (
    <>
      {/* Hero */}
      <section className="mx-auto max-w-6xl px-3 pt-4 md:px-6">
        <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#f7bfd0] via-[#fbe3e8] to-[#f2d9a6] px-6 py-20 text-center md:py-28">
          <div className="float-slow pointer-events-none absolute -left-20 -top-20 h-72 w-72 rounded-full bg-white/50 blur-3xl" />
          <div className="float-slower pointer-events-none absolute -bottom-24 -right-16 h-80 w-80 rounded-full bg-[#e6c27a]/50 blur-3xl" />
          <div className="relative mx-auto max-w-2xl">
            <p className="mb-4 text-[10px] uppercase tracking-[0.4em] text-gold">
              Luxury Collection
            </p>
            <h1 className="font-serif text-5xl leading-tight md:text-7xl">
              Crown <span className="text-gradient">Yourself</span>
            </h1>
            <p className="mx-auto mt-5 max-w-md text-sm text-charcoal">
              Bags, shoes, clothes and jewelry for the woman who rules her world.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link
                href="/shop"
                className="btn-gradient rounded-full px-8 py-3 text-[11px] uppercase tracking-[0.25em]"
              >
                Shop the Collection
              </Link>
              <Link
                href="#new"
                className="glass-card rounded-full px-8 py-3 text-[11px] uppercase tracking-[0.25em] transition hover:bg-white/70"
              >
                New Arrivals
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      {categories && categories.length > 0 && (
        <section className="mx-auto max-w-6xl px-4 py-14 md:px-6">
          <h2 className="text-center font-serif text-3xl md:text-4xl">
            Shop by Category
          </h2>
          <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
            {categories.map((c, i) => (
              <Link
                key={c.id}
                href={`/shop?category=${c.slug}`}
                className={`group relative flex aspect-[4/3] items-end justify-center overflow-hidden rounded-2xl bg-gradient-to-br ${
                  tileGradients[i % tileGradients.length]
                } p-3 shadow-[0_8px_24px_rgba(217,112,143,0.15)]`}
              >
                {c.image_url && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={c.image_url}
                    alt={c.name}
                    className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                )}
                <span className="glass-card relative rounded-full px-4 py-1.5 text-[11px] uppercase tracking-[0.2em]">
                  {c.name}
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* New arrivals */}
      <section id="new" className="mx-auto max-w-6xl px-4 pb-14 md:px-6">
        <h2 className="text-center font-serif text-3xl md:text-4xl">
          New Arrivals
        </h2>
        {products && products.length > 0 ? (
          <div className="mt-8 grid grid-cols-2 gap-x-3 gap-y-8 md:grid-cols-4 md:gap-x-5">
            {products.map((p) => (
              <ProductCard key={p.id} p={p} />
            ))}
          </div>
        ) : (
          <p className="mt-8 text-center text-sm text-charcoal">
            New pieces arriving soon.
          </p>
        )}
        <div className="mt-10 text-center">
          <Link
            href="/shop"
            className="glass-card inline-block rounded-full px-8 py-3 text-[11px] uppercase tracking-[0.25em] transition hover:bg-white/70"
          >
            View All
          </Link>
        </div>
      </section>

      {/* Brand story */}
      <section className="mx-auto max-w-6xl px-3 md:px-6">
        <div className="rounded-[2rem] bg-gradient-to-r from-[#eaa6bb] via-[#f4c9bd] to-[#e8c47c] px-6 py-14 text-center">
          <div className="mx-auto max-w-xl">
            <p className="text-[10px] uppercase tracking-[0.4em]">Our Story</p>
            <h2 className="mt-4 font-serif text-3xl md:text-4xl">
              Elegance is a birthright
            </h2>
            <p className="mt-5 text-sm leading-relaxed">
              LyReigns was created for women who understand that how you show up
              is a statement. Every piece is chosen for quality, finish and the
              quiet confidence it gives you.
            </p>
          </div>
        </div>
      </section>

      {/* Why */}
      <section className="mx-auto grid max-w-6xl gap-4 px-4 py-14 md:grid-cols-3 md:px-6">
        {[
          ["Premium Quality", "Carefully selected pieces that last."],
          ["Nationwide Delivery", "Fast delivery to your door."],
          ["Personal Support", "Real people, ready to help."],
        ].map(([t, d]) => (
          <div key={t} className="glass-card rounded-2xl p-6 text-center">
            <h3 className="text-gradient font-serif text-xl font-semibold">{t}</h3>
            <p className="mt-2 text-sm text-charcoal">{d}</p>
          </div>
        ))}
      </section>
    </>
  );
}