import Link from "next/link";
import { db } from "@/db";
import { products } from "@/db/schema";
import ProductList from "@/components/ProductList";

export default async function Home() {
  const allProducts = await db.select().from(products);

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black">
      <header className="border-b border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">
            🖨️ 3D Print Shop
          </h1>
          <nav className="flex gap-4 text-sm text-zinc-600 dark:text-zinc-400">
            <Link href="/" className="hover:text-zinc-900 dark:hover:text-zinc-100">
              Home
            </Link>
            <Link href="#" className="hover:text-zinc-900 dark:hover:text-zinc-100">
              About
            </Link>
            <Link href="#" className="hover:text-zinc-900 dark:hover:text-zinc-100">
              Contact
            </Link>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-6 py-12">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-zinc-900 dark:text-zinc-100">
            Featured 3D Prints
          </h2>
          <p className="mt-2 text-zinc-600 dark:text-zinc-400">
            Browse our collection of high-quality 3D printed items
          </p>
        </div>

        <ProductList initialProducts={allProducts} />
      </main>

      <footer className="border-t border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
        <div className="mx-auto max-w-7xl px-6 py-6 text-center text-sm text-zinc-500">
          © 2025 3D Print Shop. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
