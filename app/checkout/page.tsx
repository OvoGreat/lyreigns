"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import { useCart } from "@/components/CartProvider";
import { formatPrice } from "@/lib/format";

const states = [
  "Abia","Adamawa","Akwa Ibom","Anambra","Bauchi","Bayelsa","Benue","Borno",
  "Cross River","Delta","Ebonyi","Edo","Ekiti","Enugu","FCT Abuja","Gombe",
  "Imo","Jigawa","Kaduna","Kano","Katsina","Kebbi","Kogi","Kwara","Lagos",
  "Nasarawa","Niger","Ogun","Ondo","Osun","Oyo","Plateau","Rivers","Sokoto",
  "Taraba","Yobe","Zamfara",
];

const field =
  "glass-card w-full rounded-2xl px-5 py-3 text-sm outline-none placeholder:text-charcoal/60 focus:ring-2 focus:ring-rose/40";

export default function CheckoutPage() {
  const { items, total, ready, clear } = useCart();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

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

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");

    const f = new FormData(e.currentTarget);
    const name = String(f.get("name") ?? "").trim();
    const email = String(f.get("email") ?? "").trim();
    const phone = String(f.get("phone") ?? "").trim();
    const state = String(f.get("state") ?? "");
    const city = String(f.get("city") ?? "").trim();
    const street = String(f.get("address") ?? "").trim();
    const delivery = String(f.get("delivery") ?? "");
    const payment = String(f.get("payment") ?? "");
    const notes = String(f.get("notes") ?? "").trim();

    if (name.length < 2) return setError("Please enter your full name.");
    if (!/^\S+@\S+\.\S+$/.test(email)) return setError("Please enter a valid email address.");
    if (phone.replace(/\D/g, "").length < 10) return setError("Please enter a valid phone number.");
    if (!state || city.length < 2 || street.length < 5)
      return setError("Please complete your delivery address.");

    setLoading(true);

    const { data, error: rpcError } = await supabase.rpc("place_order", {
      p_name: name,
      p_email: email,
      p_phone: phone,
      p_address: `${street}, ${city}, ${state}`,
      p_notes: `Delivery: ${delivery}. Payment: ${payment}.${notes ? " Note: " + notes : ""}`,
      p_items: items.map((i) => ({
        product_id: i.product_id,
        quantity: i.quantity,
        variant: i.variant,
      })),
    });

    if (rpcError || !data) {
      setLoading(false);
      setError(
        rpcError?.message?.includes("Item unavailable")
          ? "Sorry, one of the items in your cart is no longer available in that quantity. Please review your cart."
          : "Something went wrong placing your order. Please try again."
      );
      return;
    }

    clear();
    router.push(`/order/${data}`);
  }

  return (
    <section className="mx-auto max-w-6xl px-4 py-12 md:px-6">
      <h1 className="font-serif text-3xl md:text-4xl">Checkout</h1>

      <div className="mt-8 grid gap-6 md:grid-cols-[1.4fr_1fr]">
        <form onSubmit={handleSubmit} className="glass-card space-y-4 rounded-3xl p-6 md:p-8">
          <h2 className="font-serif text-xl">Your details</h2>
          <input name="name" placeholder="Full name" className={field} required />
          <div className="grid gap-4 md:grid-cols-2">
            <input name="email" type="email" placeholder="Email" className={field} required />
            <input name="phone" type="tel" placeholder="Phone number" className={field} required />
          </div>

          <h2 className="pt-2 font-serif text-xl">Delivery address</h2>
          <input name="address" placeholder="Street address" className={field} required />
          <div className="grid gap-4 md:grid-cols-2">
            <select name="state" defaultValue="" className={field} required>
              <option value="" disabled>State</option>
              {states.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
            <input name="city" placeholder="City / Area" className={field} required />
          </div>

          <h2 className="pt-2 font-serif text-xl">Delivery method</h2>
          <select name="delivery" className={field} defaultValue="Home delivery">
            <option>Home delivery</option>
            <option>Pickup</option>
          </select>

          <h2 className="pt-2 font-serif text-xl">Payment method</h2>
          <select name="payment" className={field} defaultValue="Pay on delivery">
            <option>Pay on delivery</option>
            <option>Bank transfer</option>
          </select>

          <textarea
            name="notes"
            placeholder="Order notes (optional)"
            rows={3}
            className={field}
          />

          {error && (
            <p className="rounded-2xl bg-white/70 px-4 py-3 text-sm text-rose" role="alert">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="btn-gradient w-full rounded-full py-4 text-xs uppercase tracking-[0.3em] disabled:opacity-60"
          >
            {loading ? "Placing order…" : "Place Order"}
          </button>
        </form>

        <aside className="glass-card h-fit rounded-3xl p-6 md:sticky md:top-24">
          <h2 className="font-serif text-xl">Order summary</h2>
          <div className="mt-4 space-y-3">
            {items.map((i) => (
              <div key={i.key} className="flex justify-between gap-3 text-sm">
                <div>
                  <p>{i.name}</p>
                  <p className="text-xs text-charcoal">
                    {i.variant ? `${i.variant} · ` : ""}Qty {i.quantity}
                  </p>
                </div>
                <p className="whitespace-nowrap">{formatPrice(i.price * i.quantity)}</p>
              </div>
            ))}
          </div>
          <div className="mt-5 flex justify-between border-t border-white/60 pt-4 font-serif text-xl">
            <span>Total</span>
            <span className="text-gradient">{formatPrice(total)}</span>
          </div>
          <p className="mt-2 text-xs text-charcoal">
            Delivery fee is confirmed with you after you order.
          </p>
        </aside>
      </div>
    </section>
  );
}