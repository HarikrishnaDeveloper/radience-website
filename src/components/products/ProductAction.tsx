import React from "react";
import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import type { ProductItem } from "@/data/products";

const BUTTON =
  "inline-flex items-center gap-2 rounded-xl bg-navy-900 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-electric-600";

/** Links to the product once its URL is configured; until then, offers a launch notice. */
export function ProductAction({ product }: { product: ProductItem }) {
  return (
    <div lang="en">
      {product.externalUrl ? (
        <a href={product.externalUrl} target="_blank" rel="noopener noreferrer" className={BUTTON}>
          Open {product.name}
          <ExternalLink className="h-4 w-4" aria-hidden="true" />
        </a>
      ) : (
        <>
          <Link
            href={`/contact/?product=${encodeURIComponent(product.name)}`}
            className={BUTTON}
          >
            Ask for launch updates
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <p className="mt-3 text-sm text-slate-600">
            {product.name} is coming soon to {product.platform}.
          </p>
        </>
      )}
      {product.disclaimer ? (
        <p className="mt-4 text-xs leading-relaxed text-slate-500">{product.disclaimer}</p>
      ) : null}
    </div>
  );
}
