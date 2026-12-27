"use client";

import React, { useState } from "react";
import type { ProductItem } from "@/data/products";
import { ProductCard } from "./ProductCard";

interface ProductsExplorerProps {
  products: ProductItem[];
}

export function ProductsExplorer({ products }: ProductsExplorerProps) {
  const categories = ["All", ...Array.from(new Set(products.map((p) => p.category)))];
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const filtered =
    selectedCategory === "All"
      ? products
      : products.filter((p) => p.category === selectedCategory);

  const showFilters = categories.length > 2;

  return (
    <div>
      {showFilters ? (
        <div
          className="mb-10 flex flex-wrap items-center gap-2"
          role="group"
          aria-label="Filter products by category"
        >
          {categories.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                aria-pressed={active}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                  active
                    ? "bg-navy-900 text-white"
                    : "border border-slate-200 bg-white text-slate-600 hover:border-navy-900 hover:text-navy-900"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      ) : null}

      <div
        className={`grid grid-cols-1 gap-8 ${
          filtered.length === 1 ? "max-w-2xl" : "md:grid-cols-2 lg:grid-cols-3"
        }`}
      >
        {filtered.map((product) => (
          <ProductCard key={product.slug} product={product} />
        ))}
      </div>
    </div>
  );
}
