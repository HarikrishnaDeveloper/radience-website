import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ProductItem } from "@/data/products";
import { ProductMockup } from "./ProductMockup";

interface ProductCardProps {
  product: ProductItem;
  showPreview?: boolean;
}

export function ProductCard({ product, showPreview = true }: ProductCardProps) {
  return (
    <article className="group flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-electric-400/70 hover:shadow-md sm:p-7">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center rounded-full bg-electric-50 px-3 py-1 text-xs font-semibold text-electric-600">
            {product.category}
          </span>
          <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-[11px] font-medium text-slate-600">
            {product.ownershipType}
          </span>
        </div>

        {showPreview ? (
          <div className="mt-5">
            <ProductMockup slug={product.slug} compact />
          </div>
        ) : null}

        <h3 className="mt-5 text-xl font-bold text-navy-900 transition-colors group-hover:text-electric-600">
          <Link href={`/products/${product.slug}/`} className="focus:outline-none">
            {product.name}
          </Link>
        </h3>
        <p className="mt-1 text-xs font-medium text-slate-500">{product.domainLabel}</p>
        <p className="mt-3 text-sm leading-relaxed text-slate-600">{product.summary}</p>
      </div>

      <div className="mt-6 border-t border-slate-100 pt-4">
        <Link
          href={`/products/${product.slug}/`}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-900 transition-colors group-hover:text-electric-600"
        >
          Explore {product.name}
          <ArrowRight
            className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </Link>
      </div>
    </article>
  );
}
