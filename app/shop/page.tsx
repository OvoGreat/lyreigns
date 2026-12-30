import Link from "next/link";
import { supabase } from "@/lib/supabase";
import ProductCard from "@/components/ProductCard";

export const instant = false;

export default async function Shop({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; sort?: string; q?: string }>;
}) {
  const { category = "", sort = "newest", q = "" } = await searchParams;

  const { data: dbCats } = await supabase
    .from("categories")
    .select("name,slug")
    .eq("active", true)
    .order("sort_order")
    .order("name");
  const cats = [{ name: "All", slug: "" }, ...(dbCats ?? [])];

  let query = supabase
    .from("products")
    .select(
      category
        ? "id,name,slug,price,stock,images,categories!inner(slug)"
        : "id,name,slug,price,stock,images"
    )
    .eq("active", true);

  if (category) query = query.eq("categories.slug", category);
  if (q) query = query.ilike("name", `%${q}%`);

  if (sort === "price_asc") query = query.order("price", { ascending: true });
  else if (sort === "price_desc") query = query.order("price", { ascending: false });
  else query = query.order("created_at", { ascending: false });

  const { data } = await query;
  const products = (data ?? []) as unknown as {
    id: string;
    name: string;
    slug: string;
    price: number;
    stock: number;
    images: string[] | null;
  }[];

  const title = category
    ? cats.find((c) => c.slug === category)?.name ?? "Shop"
    : "Shop";

  return (
    <section className="mx-auto max-w-6xl px-4 py-12 md:px-6">
      <h1 className="text-center font-serif text-3xl md:text-5xl">{title}</h1>

      <div className="mt-8 flex flex-wrap justify-center gap-2">
        {cats.map((c) => (
          <Link
            key={c.name}
            href={c.slug ? `/shop?category=${c.slug}` : "/shop"}
            className={`rounded-full px-5 py-2 text-[11px] uppercase tracking-widest transition ${
              category === c.slug
                ? "btn-gradient"
                : "glass-card hover:bg-white/70"
            }`}
          >
            {c.name}
          </Link>
        ))}
      </div>

      <form
        action="/shop"
        className="mt-6 flex flex-col gap-3 md:flex-row md:justify-center"
      >
        {category && <input type="hidden" name="category" value={category} />}
        <input
          name="q"
          defaultValue={q}
          placeholder="Search products"
          className="glass-card rounded-full px-5 py-3 text-sm outline-none placeholder:text-charcoal/60 focus:ring-2 focus:ring-rose/40 md:w-72"
        />
        <select
          name="sort"
          defaultValue={sort}
          className="glass-card rounded-full px-5 py-3 text-sm outline-none focus:ring-2 focus:ring-rose/40"
        >
          <option value="newest">Newest</option>
          <option value="price_asc">Price: Low to High</option>
          <option value="price_desc">Price: High to Low</option>
        </select>
        <button className="btn-gradient rounded-full px-8 py-3 text-[11px] uppercase tracking-widest">
          Apply
        </button>
      </form>

      {products.length > 0 ? (
        <div className="mt-10 grid grid-cols-2 gap-x-3 gap-y-8 md:grid-cols-4 md:gap-x-5">
          {products.map((p) => (
            <ProductCard key={p.id} p={p} />
          ))}
        </div>
      ) : (
        <p className="mt-16 text-center text-charcoal">No products found.</p>
      )}
    </section>
  );
}