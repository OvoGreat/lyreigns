"use client";
import Link from "next/link";
import { useCategories } from "@/lib/useCategories";

export default function Footer() {
  const categories = useCategories();

  return (
    <footer className="mt-10 rounded-t-[2rem] bg-gradient-to-b from-[#f7c5d3] to-[#efd3a0] text-ink">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-12 md:grid-cols-3">
        <div>
          <h3 className="text-gradient font-serif text-2xl font-semibold tracking-[0.25em]">
            LYREIGNS
          </h3>
          <p className="mt-3 text-sm text-charcoal">Crown Yourself.</p>
        </div>
        <div className="text-sm">
          <h4 className="mb-3 text-xs uppercase tracking-widest text-gold">Shop</h4>
          <ul className="space-y-2">
            {categories.map((c) => (
              <li key={c.id}>
                <Link href={`/shop?category=${c.slug}`} className="hover:text-rose">
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="text-sm">
          <h4 className="mb-3 text-xs uppercase tracking-widest text-gold">Contact</h4>
          <ul className="space-y-2">
            <li>hello@lyreigns.com</li>
            <li>Nigeria</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/40 py-5 text-center text-xs text-charcoal">
        © 2026 LyReigns. All rights reserved.
      </div>
    </footer>
  );
}