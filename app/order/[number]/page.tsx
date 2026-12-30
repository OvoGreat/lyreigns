import Link from "next/link";
import { notFound } from "next/navigation";

export default async function OrderConfirmation({
  params,
}: {
  params: Promise<{ number: string }>;
}) {
  const { number } = await params;
  if (!/^LR-\d{6}-\d{4}$/.test(number)) notFound();

  return (
    <section className="mx-auto max-w-xl px-4 py-16 text-center md:px-6">
      <div className="glass-card rounded-3xl p-8 md:p-10">
        <p className="text-[10px] uppercase tracking-[0.4em] text-gold">Thank you</p>
        <h1 className="mt-3 font-serif text-3xl md:text-4xl">Order placed</h1>

        <div className="mt-6 rounded-2xl bg-white/60 px-6 py-5">
          <p className="text-xs uppercase tracking-widest text-charcoal">Order number</p>
          <p className="text-gradient mt-1 font-serif text-3xl font-semibold">{number}</p>
        </div>

        <p className="mt-6 text-sm leading-relaxed text-charcoal">
          Save your order number. We will contact you on the phone number you
          gave us to confirm your order, the delivery fee and payment details.
        </p>

        <Link
          href="/shop"
          className="btn-gradient mt-8 inline-block rounded-full px-10 py-4 text-xs uppercase tracking-[0.3em]"
        >
          Continue Shopping
        </Link>
      </div>
    </section>
  );
}