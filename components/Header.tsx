"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useCart } from "./CartProvider";
import { useCategories } from "@/lib/useCategories";

// "down" = hide while scrolling down, show when scrolling up (standard).
// Change to "up" to reverse it.
const HIDE_WHEN: "down" | "up" = "down";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);
  const ticking = useRef(false);
  const { count } = useCart();
  const categories = useCategories();

  useEffect(() => {
    lastY.current = window.scrollY;

    const update = () => {
      const y = window.scrollY;
      const diff = y - lastY.current;

      if (y < 20) {
        setHidden(false);
        lastY.current = y;
      } else if (Math.abs(diff) > 8) {
        const goingDown = diff > 0;
        setHidden(HIDE_WHEN === "down" ? goingDown : !goingDown);
        lastY.current = y;
      }
      ticking.current = false;
    };

    const onScroll = () => {
      if (!ticking.current) {
        ticking.current = true;
        requestAnimationFrame(update);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // never hide while the mobile menu is open
  const isHidden = hidden && !open;

  const links = [
    { href: "/shop", label: "Shop" },
    ...categories.map((c) => ({
      href: `/shop?category=${c.slug}`,
      label: c.name,
    })),
  ];

  return (
    <header
      className={`header-wrap sticky top-0 z-50 px-3 pt-3 md:px-6 ${
        isHidden ? "header-hidden" : ""
      }`}
    >
      <div className="glass-pill mx-auto max-w-6xl rounded-full">
        <span className="glass-sheen" aria-hidden />
        <div className="relative z-10 flex items-center justify-between px-3 py-2.5 md:px-7">
          <button
            className="flex h-10 w-10 items-center justify-center rounded-full text-xl md:hidden"
            onClick={() => setOpen(!open)}
            aria-label="Menu"
          >
            {open ? "✕" : "☰"}
          </button>

          <Link
            href="/"
            className="text-gradient font-serif text-xl font-semibold tracking-[0.25em] md:text-2xl"
          >
            LYREIGNS
          </Link>

          <nav className="hidden items-center gap-7 text-[11px] uppercase tracking-[0.2em] md:flex">
            {links.map((l) => (
              <Link key={l.href} href={l.href} className="transition hover:text-rose">
                {l.label}
              </Link>
            ))}
          </nav>

          <Link
            href="/cart"
            aria-label="Cart"
            className="relative flex h-10 w-10 items-center justify-center rounded-full transition hover:text-rose"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M6 7h12l1 13H5L6 7Z" />
              <path d="M9 7V6a3 3 0 0 1 6 0v1" />
            </svg>
            {count > 0 && (
              <span className="btn-gradient absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full px-1 text-[10px] font-semibold">
                {count}
              </span>
            )}
          </Link>
        </div>
      </div>

      {open && (
        <nav className="glass-card mx-auto mt-2 flex max-w-6xl flex-col gap-1 rounded-3xl p-3 md:hidden">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="rounded-full px-5 py-3 text-sm uppercase tracking-widest hover:bg-white/60"
            >
              {l.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}