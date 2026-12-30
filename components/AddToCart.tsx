"use client";
import { useState } from "react";
import Link from "next/link";
import { useCart } from "./CartProvider";

type Props = {
  product: {
    id: string;
    name: string;
    slug: string;
    price: number;
    stock: number;
    image: string | null;
  };
  variants: string[];
};

export default function AddToCart({ product, variants }: Props) {
  const { add } = useCart();
  const [variant, setVariant] = useState<string | null>(variants[0] ?? null);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  if (product.stock === 0) {
    return (
      <p className="glass-card mt-8 rounded-full py-4 text-center text-xs uppercase tracking-widest">
        Sold out
      </p>
    );
  }

  const handleAdd = () => {
    add(
      {
        product_id: product.id,
        name: product.name,
        slug: product.slug,
        price: product.price,
        image: product.image,
        variant,
        stock: product.stock,
      },
      qty
    );
    setAdded(true);
    setTimeout(() => setAdded(false), 2500);
  };

  return (
    <div className="mt-8">
      {variants.length > 0 && (
        <div className="mb-6">
          <p className="mb-3 text-xs uppercase tracking-widest">Option</p>
          <div className="flex flex-wrap gap-2">
            {variants.map((v) => (
              <button
                key={v}
                onClick={() => setVariant(v)}
                className={`rounded-full px-5 py-2 text-sm transition ${
                  variant === v ? "btn-gradient" : "glass-card hover:bg-white/70"
                }`}
              >
                {v}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="mb-6 flex items-center gap-4">
        <p className="text-xs uppercase tracking-widest">Qty</p>
        <div className="glass-card flex items-center rounded-full">
          <button className="px-4 py-2" onClick={() => setQty(Math.max(1, qty - 1))}>
            −
          </button>
          <span className="w-8 text-center">{qty}</span>
          <button
            className="px-4 py-2"
            onClick={() => setQty(Math.min(product.stock, qty + 1))}
          >
            +
          </button>
        </div>
        {product.stock <= 5 && (
          <span className="text-xs text-rose">Only {product.stock} left</span>
        )}
      </div>

      <button
        onClick={handleAdd}
        className="btn-gradient w-full rounded-full py-4 text-xs uppercase tracking-[0.3em]"
      >
        {added ? "Added ✓" : "Add to Cart"}
      </button>
      {added && (
        <Link
          href="/cart"
          className="mt-4 block text-center text-sm underline hover:text-rose"
        >
          View cart
        </Link>
      )}
    </div>
  );
}