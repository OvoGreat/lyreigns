"use client";
import Link from "next/link";
import { useCart } from "@/components/CartProvider";
import { formatPrice } from "@/lib/format";

export default function CartPage() {
  const { items, total, ready, setQty, remove } = useCart();

  if (!ready) return <div className="min-h-[60vh]" />;

  if (items.length === 0) {
    return (
      <section className="px-5 py-24 text-center">
        <h1 className="font-serif text-3xl md:text-4xl">Your cart is empty</h1>
        <Link
          href="/shop"
          className="btn-gradient mt-8 inline-block rounded-full px-10 py-4 text-xs uppercase tracking-[0.3em]"
        >
          Continue Shopping
        </Link>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-4xl px-4 py-12 md:px-6">
      <h1 className="font-serif text-3xl md:text-4xl">Your Cart</h1>

      <div className="mt-8 space-y-3">
        {items.map((i) => (
          <div key={i.key} className="glass-card flex gap-4 rounded-3xl p-4">
            <Link
              href={`/product/${i.slug}`}
              className="h-28 w-24 shrink-0 overflow-hidden rounded-2xl bg-gradient-to-br from-[#f7c5d3] to-[#f2dcae]"
            >
              {i.image && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={i.image} alt={i.name} className="h-full w-full object-cover" />
              )}
            </Link>

            <div className="flex flex-1 flex-col justify-between">
              <div className="flex justify-between gap-4">
                <div>
                  <h3 className="font-serif text-lg">{i.name}</h3>
                  {i.variant && <p className="text-sm text-charcoal">{i.variant}</p>}
                </div>
                <p className="whitespace-nowrap text-sm text-gold">
                  {formatPrice(i.price * i.quantity)}
                </p>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center rounded-full bg-white/60">
                  <button className="px-3 py-1" onClick={() => setQty(i.key, i.quantity - 1)}>
                    −
                  </button>
                  <span className="w-8 text-center text-sm">{i.quantity}</span>
                  <button className="px-3 py-1" onClick={() => setQty(i.key, i.quantity + 1)}>
                    +
                  </button>
                </div>
                <button
                  onClick={() => remove(i.key)}
                  className="text-xs uppercase tracking-widest underline hover:text-rose"
                >
                  Remove
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="glass-card mt-6 ml-auto max-w-sm rounded-3xl p-6">
        <div className="flex justify-between font-serif text-2xl">
          <span>Total</span>
          <span className="text-gradient">{formatPrice(total)}</span>
        </div>
        <p className="mt-2 text-xs text-charcoal">Delivery is arranged after you order.</p>
        <Link
          href="/checkout"
          className="btn-gradient mt-6 block rounded-full py-4 text-center text-xs uppercase tracking-[0.3em]"
        >
          Checkout
        </Link>
        <Link
          href="/shop"
          className="mt-4 block text-center text-sm underline hover:text-rose"
        >
          Continue shopping
        </Link>
      </div>
    </section>
  );
}