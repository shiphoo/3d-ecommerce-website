"use client";

import { useRef } from "react";
import { useProductStore } from "@/store/useProductStore";
import type { Product } from "@/db/schema";

interface ProductListProps {
  initialProducts: Product[];
}

export default function ProductList({ initialProducts }: ProductListProps) {
  const { products: storeProducts, setProducts, selectedCategory, setSelectedCategory } =
    useProductStore();

  const initialized = useRef<boolean | null>(null);
  if (initialized.current == null) {
    setProducts(initialProducts);
    initialized.current = true;
  }

  const allProducts = storeProducts.length > 0 ? storeProducts : initialProducts;
  const products = selectedCategory
    ? allProducts.filter((p) => p.category === selectedCategory)
    : allProducts;
  const categories = Array.from(new Set(initialProducts.map((p) => p.category)));

  return (
    <div>
      {/* Category Filter */}
      <div className="mb-8 flex flex-wrap gap-2">
        <button
          onClick={() => setSelectedCategory(null)}
          className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
            selectedCategory === null
              ? "bg-black text-white dark:bg-white dark:text-black"
              : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700"
          }`}
        >
          All
        </button>
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
              selectedCategory === category
                ? "bg-black text-white dark:bg-white dark:text-black"
                : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {products.map((product) => (
          <div
            key={product.id}
            className="group overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm transition-all hover:shadow-lg dark:border-zinc-800 dark:bg-zinc-900"
          >
            {/* Placeholder image area */}
            <div className="flex h-48 items-center justify-center bg-gradient-to-br from-zinc-100 to-zinc-200 dark:from-zinc-800 dark:to-zinc-700">
              <span className="text-4xl">🖨️</span>
            </div>

            <div className="p-4">
              <div className="mb-1 text-xs font-medium uppercase tracking-wider text-zinc-500">
                {product.category}
              </div>
              <h3 className="mb-2 text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                {product.name}
              </h3>
              <p className="mb-3 line-clamp-2 text-sm text-zinc-600 dark:text-zinc-400">
                {product.description}
              </p>
              <div className="flex items-center justify-between">
                <span className="text-xl font-bold text-zinc-900 dark:text-zinc-100">
                  ${product.price.toFixed(2)}
                </span>
                <button className="rounded-full bg-black px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-white dark:text-black dark:hover:bg-zinc-200">
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {products.length === 0 && (
        <div className="py-12 text-center text-zinc-500">
          No products found. Run the seed script to populate the database.
        </div>
      )}
    </div>
  );
}
